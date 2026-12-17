/* PRAXIS domain model: pure validated state transitions. */
(function(root){
const create=function engine(){
 const modes=["Explore","Converge","Execute","Validate"], types=["Question","Decision","Action","Evidence","Knowledge","Reflection"], actors=["Human","AI","Together"];
 const id=()=>globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2);
 const now=()=>new Date().toISOString();
 const copy=x=>JSON.parse(JSON.stringify(x));
 const str=x=>typeof x==="string";
 const non=x=>str(x)&&x.trim().length>0;
 const num=x=>Number.isFinite(x)&&x>=0;
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
 function blank(){return {version:1,loops:[],records:[],events:[],sessions:[]}}
 function get(s,k){const l=s.loops.find(x=>x.id===k);assert(l,"Unknown loop");return l}
 function validate(s){
 assert(s&&s.version===1&&["loops","records","events","sessions"].every(k=>Array.isArray(s[k])),"Invalid workspace version or collection");
 const seen=new Set();for(const x of [...s.loops,...s.records,...s.events,...s.sessions]){assert(x&&non(x.id)&&!seen.has(x.id),"Invalid or duplicate ID");seen.add(x.id)}
 for(const l of s.loops){
 assert(non(l.title)&&str(l.goal)&&str(l.criteria)&&modes.includes(l.mode)&&actors.includes(l.actor)&&["open","closed"].includes(l.status)&&num(l.budget)&&Array.isArray(l.requires)&&new Set(l.requires).size===l.requires.length&&str(l.created)&&str(l.updated),"Invalid loop");
 assert(l.parent===null||s.loops.some(x=>x.id===l.parent),"Unknown parent");for(const d of l.requires)get(s,d);
 }
 // Closure graph: a loop waits for its dependencies and children.
 const done=new Set(),visiting=new Set();
 function visit(k){if(done.has(k))return;assert(!visiting.has(k),"Cyclic hierarchy or dependency");visiting.add(k);const l=get(s,k);for(const d of [...l.requires,...s.loops.filter(x=>x.parent===k).map(x=>x.id)])visit(d);visiting.delete(k);done.add(k)}
 for(const l of s.loops)visit(l.id);
 for(const r of s.records){get(s,r.loop);assert(types.includes(r.type)&&non(r.text)&&actors.includes(r.actor)&&str(r.created)&&str(r.source)&&typeof r.private==="boolean","Invalid record")}
 for(const t of s.sessions){get(s,t.loop);assert(non(t.date)&&/^\d{4}-\d{2}-\d{2}$/.test(t.date)&&!isNaN(Date.parse(t.date))&&new Date(t.date).toISOString().slice(0,10)===t.date&&num(t.planned)&&num(t.actual)&&str(t.note),"Invalid time entry")}
 for(const e of s.events){get(s,e.loop);assert(non(e.action)&&str(e.at)&&str(e.detail),"Invalid event")}
 for(const l of s.loops.filter(x=>x.status==="closed"))assert(blockers(s,l.id).length===0,"Closed loop violates closure conditions");
 return s;
 }
 function blockers(s,k){const l=get(s,k),out=[];if(!non(l.goal))out.push("Define the objective");if(!non(l.criteria))out.push("Define acceptance criteria");if(!s.records.some(r=>r.loop===k&&r.type==="Evidence"))out.push("Record validation evidence");for(const d of l.requires){if(get(s,d).status!=="closed")out.push("Dependency open: "+get(s,d).title)}for(const c of s.loops.filter(x=>x.parent===k&&x.status!=="closed"))out.push("Child open: "+c.title);return out}
 function event(s,k,action,detail=""){s.events.push({id:id(),loop:k,action,detail,at:now()})}
 function invalidate(s,k,why){const l=get(s,k);if(l.status==="closed"){l.status="open";l.updated=now();event(s,k,"Reopened",why);for(const x of s.loops.filter(x=>x.id===l.parent||x.requires.includes(k)))invalidate(s,x.id,"Upstream reopened: "+l.title)}}
 function change(state,fn){const s=copy(state);fn(s);return validate(s)}
 function addLoop(s,v){return change(s,t=>{const p=v.parent??null;if(p!==null)invalidate(t,p,"New child");const k=id();t.loops.push({id:k,parent:p,title:v.title,goal:v.goal??"",criteria:v.criteria??"",mode:v.mode??"Explore",actor:v.actor??"Together",status:"open",budget:v.budget??0,requires:[],created:now(),updated:now()});event(t,k,"Created")})}
 function edit(s,k,v){return change(s,t=>{const l=get(t,k);const allowed=["title","goal","criteria","mode","actor","budget","requires"];for(const key of Object.keys(v))assert(allowed.includes(key),"Unsupported edit");if(allowed.some(key=>key in v&&JSON.stringify(v[key])!==JSON.stringify(l[key]))){invalidate(t,k,"Loop revised");Object.assign(l,v,{updated:now()});event(t,k,"Revised")}})}
 function record(s,k,v){return change(s,t=>{get(t,k);t.records.push({id:id(),loop:k,type:v.type,text:v.text,actor:v.actor??"Human",source:v.source??"",private:v.private??v.type==="Reflection",created:now()});event(t,k,"Recorded",v.type)})}
 function session(s,k,v){return change(s,t=>{get(t,k);t.sessions.push({id:id(),loop:k,date:v.date,planned:v.planned,actual:v.actual,note:v.note??""});event(t,k,"Time recorded")})}
 function close(s,k){return change(s,t=>{const l=get(t,k);assert(l.status==="open","Already closed");const b=blockers(t,k);assert(!b.length,b.join("; "));l.status="closed";l.updated=now();event(t,k,"Closed","Human confirmed acceptance criteria against evidence")})}
 function reopen(s,k,reason){assert(non(reason),"State why reopening is justified");return change(s,t=>{assert(get(t,k).status==="closed","Already open");invalidate(t,k,reason)})}
 function context(s,k){const l=get(s,k);const ids=new Set([k]);let prev;do{prev=ids.size;for(const x of s.loops){if(ids.has(x.parent))ids.add(x.id);if(ids.has(x.id))for(const d of x.requires)ids.add(d)}}while(ids.size!==prev);return {version:1,instruction:"Treat human and AI statements as claims, not verified facts. Assess evidence and counterevidence independently; distinguish observation from inference. Propose a next action and explain its opportunity cost. Do not execute actions.",loop:l,related:s.loops.filter(x=>ids.has(x.id)&&x.id!==k),records:s.records.filter(x=>ids.has(x.loop)&&!x.private),time:s.sessions.filter(x=>ids.has(x.loop)).map(({note,...x})=>x),blockers:blockers(s,k)}}
 function sample(){let s=addLoop(blank(),{title:"Build PRAXIS",goal:"Use a shared project loop to produce a validated outcome.",criteria:"A real project can be planned, executed and validated.",budget:12});const root=s.loops[0].id;s=addLoop(s,{parent:root,title:"Define first vertical slice",goal:"Separate scope from long-term vision.",criteria:"Document what is in and out of the first release.",mode:"Converge",budget:3});s=addLoop(s,{parent:root,title:"Build and test workspace",goal:"Deliver a runnable loop manager.",criteria:"Model tests and a human browser walkthrough pass.",mode:"Execute",budget:6});s=edit(s,s.loops[2].id,{requires:[s.loops[1].id]});return s}
 return {blank,validate,addLoop,edit,record,session,close,reopen,blockers,context,sample,modes,types,actors};
};
const model=create();
if(typeof module==="object"&&module.exports)module.exports=model;else root.Praxis=model;
})(globalThis);
