const DAY=86400000,HOUR=3600000;
const config={title:"The Real Paris Tour: Canals & Neighbourhoods",min:4,capacity:10,durationMinutes:180,priceCents:3500,languages:{en:"English",es:"Español",zh:"普通话"}};
type Run={id:string;startsAt:number;language:string;samples:number;assigned:boolean;closed:boolean};
type Request={id:string;party:number;withdrawn?:boolean};
type State={runs:Run[];requests:Record<string,Request>};
type Body={language?:string;party?:number;walkId?:string;date?:string;time?:string;code?:string;event?:string};
const locale=new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/Paris",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"});
const parts=(ms:number)=>Object.fromEntries(locale.formatToParts(ms).map(p=>[p.type,p.value]));
const day=(ms:number)=>{const p=parts(ms);return p.year+"-"+p.month+"-"+p.day;};
function parisTime(date:string,time:string){
 const naive=Date.parse(date+"T"+time+":00Z");
 const matches=[naive-HOUR,naive-2*HOUR].filter(t=>{if(!Number.isFinite(t))return false;const p=parts(t);return day(t)===date&&p.hour+":"+p.minute===time;});
 if(matches.length!==1)throw Error("Choose a valid Paris date and time.");
 return matches[0];
}
function seed(now:number):State {
 const run=(id:string,d:number,time:string,language:string,samples:number)=>({id,startsAt:parisTime(day(now+d*DAY),time),language,samples,assigned:false,closed:false});
 return {runs:[run("sample-en-1",7,"10:00","en",2),run("sample-en-2",9,"14:00","en",1),run("sample-es",8,"10:00","es",3)],requests:{}};
}
const key="rpt-public-walk-rehearsal-v1";
let backup:State|null=null;
function load(now:number):State{
 try{return JSON.parse(localStorage.getItem(key)||"null")||backup||seed(now);}catch{return backup||seed(now);}
}
function save(state:State){backup=state;try{localStorage.setItem(key,JSON.stringify(state));}catch{}}
export async function rehearse<T>(endpoint:string,data?:unknown):Promise<T>{
 const now=Date.now(),state=load(now),b=(data||{}) as Body;
 const earliest=day(now+3*DAY),latest=day(now+120*DAY);
 const guests=(r:Run)=>r.samples+Object.values(state.requests).filter(x=>x.id===r.id&&!x.withdrawn).reduce((sum,x)=>sum+x.party,0);
 const deadline=(r:Run)=>r.startsAt-48*HOUR;
 const closed=(r:Run)=>r.closed||(!r.assigned&&deadline(r)<=now);
 const pack=(r:Run,request?:Request)=>({id:r.id,startsAt:r.startsAt,date:day(r.startsAt),language:r.language,deadline:deadline(r),min:config.min,remaining:Math.max(0,config.capacity-guests(r)),requested:guests(r),priceCents:config.priceCents,state:request?.withdrawn?"withdrawn":closed(r)?"closed":r.assigned?"guide-assigned":guests(r)>=config.min?"awaiting-guide":"forming",party:request?.party}) as T;
 const result=()=>{
  const entry=b.code?state.requests[b.code]:null;
  const r=entry&&state.runs.find(x=>x.id===entry.id);
  if(!entry||!r)throw Error("Demo request not found on this browser.");
  return {entry,r};
 };
 const quote=()=>{
  const startsAt=parisTime(b.date||"",b.time||"");
  if(!b.date||b.date<earliest||b.date>latest)throw Error("Choose a day between three and 120 days ahead.");
  return {startsAt,deadline:startsAt-48*HOUR};
 };
 if(endpoint.startsWith("walks?")){
  const language=new URLSearchParams(endpoint.split("?")[1]).get("language");
  return {config,earliest,latest,walks:state.runs.filter(r=>r.language===language&&r.startsAt>now&&!closed(r)&&guests(r)>0&&guests(r)<config.capacity).sort((a,b)=>a.startsAt-b.startsAt).map(r=>pack(r))} as T;
 }
 if(endpoint==="quote")return quote() as T;
 if(endpoint==="reset"){save(seed(now));return {} as T;}
 if(endpoint==="status"){const {entry,r}=result();return pack(r,entry);}
 if(endpoint==="withdraw"){
  const {entry,r}=result();
  if(closed(r)||r.assigned||entry.withdrawn)throw Error("This demo request can no longer be withdrawn.");
  entry.withdrawn=true;save(state);return pack(r,entry);
 }
 if(endpoint==="simulate"){
  const {entry,r}=result();
  if(entry.withdrawn||closed(r))throw Error("This rehearsal is closed.");
  if(b.event==="add"&&guests(r)<config.capacity)r.samples++;
  if(b.event==="accept"&&guests(r)>=config.min)r.assigned=true;
  if(b.event==="expire"&&!r.assigned)r.closed=true;
  save(state);return pack(r,entry);
 }
 if(endpoint!=="request"||!b.code||!/^[a-f0-9]{64}$/.test(b.code))throw Error("Invalid demo request.");
 if(state.requests[b.code]){const {entry,r}=result();return pack(r,entry);}
 const party=b.party||0;
 if(!Number.isInteger(party)||party<1||party>config.capacity||!b.language||!Object.hasOwn(config.languages,b.language))throw Error("Check the party size and language.");
 let r=b.walkId?state.runs.find(x=>x.id===b.walkId):undefined;
 if(!b.walkId){
  const startsAt=quote().startsAt;
  r=state.runs.find(x=>x.startsAt===startsAt&&x.language===b.language&&!closed(x));
  if(!r){r={id:crypto.randomUUID(),startsAt,language:b.language,samples:0,assigned:false,closed:false};state.runs.push(r);}
 }
 if(!r||r.language!==b.language||closed(r)||guests(r)+party>config.capacity)throw Error("That walk is no longer available for your party.");
 const entry={id:r.id,party};state.requests[b.code]=entry;save(state);return pack(r,entry);
}
