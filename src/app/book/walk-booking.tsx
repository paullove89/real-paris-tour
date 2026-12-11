"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { rehearse } from "./browser-rehearsal";

type Config = { title:string; min:number; capacity:number; durationMinutes:number; priceCents:number; languages:Record<string,string> };
type Walk = { id:string; startsAt:number; date:string; language:string; deadline:number; min:number; remaining:number; requested:number; priceCents:number;
 state:"forming"|"awaiting-guide"|"guide-assigned"|"cover"|"closed"|"withdrawn" };
type Results = { config:Config; earliest:string; latest:string; walks:Walk[] };
type Review = { walk?:Walk; date?:string; time?:string; quote?:{startsAt:number;deadline:number} };
const labels = { en:"English", es:"Español", zh:"普通话" };
const fmt=(ms:number)=>new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Paris",dateStyle:"medium",timeStyle:"short"}).format(ms)+" Paris time";
const euros=(cents:number)=>new Intl.NumberFormat("en-IE",{style:"currency",currency:"EUR"}).format(cents/100);
const box="rounded-2xl border border-zinc-300 bg-white p-4 sm:p-5";
const btn="inline-flex min-h-11 items-center justify-center rounded-full bg-[var(--brand-primary)] px-4 py-2 text-center font-semibold text-white hover:bg-[var(--brand-primary-hover)] disabled:opacity-50";
const secondary="inline-flex min-h-11 items-center justify-center rounded-full border border-zinc-400 px-4 py-2 text-center font-semibold text-zinc-900 hover:bg-zinc-50 disabled:opacity-50";
const wide=" w-full sm:w-auto";
const actions="flex flex-col gap-2 sm:flex-row sm:flex-wrap";
const input="mt-1 block min-h-11 w-full min-w-0 max-w-full rounded-lg border border-zinc-400 bg-white px-2 py-2 text-base";
const statuses={forming:"Forming", "awaiting-guide":"Waiting for a guide", "guide-assigned":"Guide assigned", cover:"Finding a replacement guide", closed:"Didn’t go ahead", withdrawn:"Withdrawn"};
const generateCode=()=>Array.from(crypto.getRandomValues(new Uint8Array(32)),v=>v.toString(16).padStart(2,"0")).join("");
const call = rehearse;

export function WalkBooking(){
  const [language,setLanguage]=useState("en"),[party,setParty]=useState(2);
  const [arrive,setArrive]=useState(""),[leave,setLeave]=useState("");
  const [stay,setStay]=useState<{from:string;to:string}|null>(null),[editing,setEditing]=useState(true),[browse,setBrowse]=useState(false);
  const [data,setData]=useState<Results|null>(null),[loading,setLoading]=useState(true),[reloadCount,bumpReload]=useState(0);
  const [step,setStep]=useState<"search"|"time"|"review"|"status">("search"),[review,setReview]=useState<Review|null>(null);
  const [pickedDate,setPickedDate]=useState(""),[pickedTime,setPickedTime]=useState("10:00");
  const [code,setCode]=useState(""),[savedCode,setSavedCode]=useState(""),[status,setStatus]=useState<(Walk&{party?:number})|null>(null);
  const [error,setError]=useState(""),[busy,setBusy]=useState(false);
  const requestDraft=useRef<{signature:string;code:string}|null>(null);
  useEffect(()=>{
    let mounted=true;
    async function readLast(){
      await Promise.resolve();
      if(mounted){try{setSavedCode(localStorage.getItem("rpt-public-rehearsal-code")||"");}catch{}}
    }
    void readLast();
    return()=>{mounted=false;};
  },[]);
  useEffect(()=>{
    let current=true;
    async function refresh(){
      setLoading(true);setError("");setData(null);
      try{const r=await call<Results>("walks?language="+language);if(current)setData(r);}
      catch(e){if(current)setError((e as Error).message);}
      finally{if(current)setLoading(false);}
    }
    void refresh();
    return()=>{current=false;};
  },[language,reloadCount]);
  const cfg=data?.config, label=labels[language as keyof typeof labels];
  const possible=data?.walks.filter(w=>w.remaining>=party)||[];
  const eligible=stay?possible.filter(w=>w.date>=stay.from&&w.date<=stay.to):[];
  const direct=!!cfg&&(party>=cfg.min||!possible.length||Boolean(stay&&!eligible.length));
  const canSearch=!!cfg&&possible.length>0&&(party<cfg.min||browse);
  const firstDay=stay&&data&&stay.from>data.earliest?stay.from:data?.earliest||"";
  const lastDay=stay&&data&&stay.to<data.latest?stay.to:data?.latest||"";
  const canPick=!!data&&firstDay<=lastDay;
  const startPicking=()=>{
    if(!canPick)return;
    if(!pickedDate||pickedDate<firstDay||pickedDate>lastDay)setPickedDate(firstDay);
    setError("");setStep("time");
  };
  async function checkStay(e:FormEvent<HTMLFormElement>){
    e.preventDefault();
    const form=new FormData(e.currentTarget);
    const from=String(form.get("arrive")||""), to=String(form.get("leave")||"");
    if(!from||!to||from>to){setError("Choose both dates. Your end date must be on or after your arrival.");return;}
    setArrive(from);setLeave(to);
    setError("");setBusy(true);
    try{
      const latest=await call<Results>("walks?language="+language);
      setData(latest);setStay({from,to});setEditing(false);
    }catch(e){setError((e as Error).message);}
    finally{setBusy(false);}
  }
  async function reviewTime(e:FormEvent<HTMLFormElement>){
    e.preventDefault();setError("");setBusy(true);
    const form=new FormData(e.currentTarget);
    const date=String(form.get("date")||""), time=String(form.get("time")||"");
    setPickedDate(date);setPickedTime(time);
    try{
      const quote=await call<{startsAt:number;deadline:number}>("quote",{date,time});
      setReview({date,time,quote});setStep("review");
    }catch(e){setError((e as Error).message);}
    finally{setBusy(false);}
  }
  async function checkStatus(value:string){
    setBusy(true);setError("");
    try{const r=await call<Walk&{party?:number}>("status",{code:value.trim()});setCode(value.trim());setStatus(r);setStep("status");}
    catch(e){setError((e as Error).message);}
    finally{setBusy(false);}
  }
  async function requestWalk(e:FormEvent<HTMLFormElement>){
    e.preventDefault();if(!review||busy)return;
    setBusy(true);setError("");
    const details={language,party,walkId:review.walk?.id,date:review.date,time:review.time};
    const signature=JSON.stringify(details);
    if(requestDraft.current?.signature!==signature)requestDraft.current={signature,code:generateCode()};
    const requestCode=requestDraft.current.code;
    try{
      const r=await call<Walk&{party?:number}>("request",{...details,code:requestCode});
      setCode(requestCode);setSavedCode(requestCode);setStatus(r);setStep("status");requestDraft.current=null;
      try{localStorage.setItem("rpt-public-rehearsal-code",requestCode);}catch{}
    }catch(e){setError((e as Error).message);}
    finally{setBusy(false);}
  }
  async function withdraw(){
    if(!code||busy)return;setBusy(true);setError("");
    try{const r=await call<Walk>("withdraw",{code});setStatus(r);}
    catch(e){setError((e as Error).message);}finally{setBusy(false);}
  }
  async function simulate(event:string){
    setError("");
    try{setStatus(await call<Walk&{party?:number}>("simulate",{code,event}));}
    catch(e){setError((e as Error).message);}
  }
  async function reset(){
    await call("reset");
    try{localStorage.removeItem("rpt-public-rehearsal-code");}catch{}
    setSavedCode("");setCode("");setStay(null);setArrive("");setLeave("");
    setEditing(true);setBrowse(false);setParty(2);setLanguage("en");
    setReview(null);setStatus(null);setStep("search");setError("");bumpReload(n=>n+1);
  }
  const goBack=()=>{setError("");setStep(review?.walk?"search":"time");};

  return (
    <div className="mt-4 grid grid-cols-[minmax(0,1fr)] gap-6 lg:mt-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
      <div className="min-w-0 space-y-4">
        <p className="border-l-4 border-amber-300 pl-3 text-sm text-zinc-700"><strong>Booking demo.</strong> No real reservations, payments or emails. Test requests stay in this browser.</p>
        {error&&<p role="alert" className="rounded-lg bg-red-50 p-3 text-red-950">{error}</p>}
        {step==="search"&&<>
          <section className={box}>
            <h2 className="text-2xl">Choose your walk</h2>
            <div className="mt-3 grid grid-cols-[minmax(0,3fr)_minmax(0,2fr)] gap-3 sm:grid-cols-2">
              <label>Tour language<select className={input} value={language} disabled={busy} onChange={(e)=>{setData(null);setLoading(true);setLanguage(e.target.value);}}>
                {Object.entries(labels).map(([v,l])=><option key={v} value={v}>{l}</option>)}
              </select></label>
              <label>Guests<select className={input} value={party} disabled={busy} onChange={(e)=>setParty(Number(e.target.value))}>
                {Array.from({length:cfg?.capacity??Math.max(1,party)},(_,i)=><option key={i+1}>{i+1}</option>)}
              </select></label>
            </div>
            {loading&&<p className="mt-3" role="status">Checking walks…</p>}
            {data&&cfg&&<div className="mt-4 space-y-4">
              {canSearch&&editing?<form onSubmit={checkStay} className="space-y-3 border-t border-zinc-200 pt-4">
                <h3 className="text-lg">When are you in Paris?</h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="min-w-0">Arrival<input type="date" name="arrive" className={input} value={arrive} onInput={(e)=>setArrive(e.currentTarget.value)} required /></label>
                  <label className="min-w-0">Departure<input type="date" name="leave" className={input} value={leave} onInput={(e)=>setLeave(e.currentTarget.value)} required /></label>
                </div>
                <button className={(direct?secondary:btn)+wide} disabled={busy}>See walks during my stay</button>
              </form>:stay&&<div className="space-y-2"><p>Your stay: {stay.from} to {stay.to}</p>
                <button type="button" className={secondary+wide} onClick={()=>{setBrowse(true);setEditing(true);if(!possible.length)setStay(null);}}>Change stay dates</button>
              </div>}
              {direct&&canPick&&<div className="space-y-2">
                <p>{party>=cfg.min?"Your party already meets the guest minimum.":stay?"No existing walk fits those dates and party size.":"No existing walk fits your choices yet."}</p>
                <button className={btn+wide} type="button" onClick={startPicking}>Choose a date and time</button>
              </div>}
              {!stay&&possible.length>0&&!canSearch&&<button type="button" className={secondary+wide} onClick={()=>{setBrowse(true);setEditing(true);}}>Look for existing walks</button>}
              {stay&&eligible.length>0&&<div className="space-y-3 border-t border-zinc-200 pt-4">
                <h3 className="text-xl">Walks during your stay</h3>
                {eligible.map(w=><article key={w.id} className="border-b border-zinc-200 pb-3 last:border-b-0 last:pb-0">
                  <p><strong>{fmt(w.startsAt)}</strong></p><p>{statuses[w.state]} · {w.remaining} places left</p>
                  {w.state==="forming"&&<p>{Math.max(0,w.min-w.requested)} more guests needed.</p>}
                  <button className={secondary+wide+" mt-2"} type="button" onClick={()=>{setReview({walk:w});setStep("review");setError("");}}>Review this walk</button>
                </article>)}
              </div>}
              {!direct&&canPick&&<button type="button" className={secondary+wide} onClick={startPicking}>I want a different time</button>}
              {!canPick&&<p>New walks need at least three days’ notice and can be requested up to 120 days ahead.</p>}
              <p className="sr-only" role="status">{stay?`${eligible.length} existing walks match your dates.`:""}</p>
            </div>}
          </section>
          <details className="border-t border-zinc-200">
            <summary className="min-h-11 cursor-pointer py-3 font-semibold">Check an existing request</summary>
            {savedCode&&<button type="button" disabled={busy} className={secondary+" mt-2"} onClick={()=>void checkStatus(savedCode)}>Check my last request</button>}
            <form className="mt-2 space-y-2" onSubmit={(e)=>{e.preventDefault();void checkStatus(code);}}>
              <label>Request code<input className={input} value={code} onChange={(e)=>setCode(e.target.value)} required autoComplete="off" /></label>
              <button className={secondary} disabled={busy}>Check status</button>
            </form>
          </details>
        </>}
        {step==="time"&&<form className={box+" space-y-3"} onSubmit={reviewTime}>
          <h2 className="text-2xl">Pick your date and time</h2>
          <p>{label} · {party} guests{stay?` · Stay: ${stay.from} to ${stay.to}`:""}</p>
          <div className="grid gap-3 sm:grid-cols-2">
            <label>Date<input type="date" name="date" className={input} value={pickedDate} onInput={(e)=>setPickedDate(e.currentTarget.value)} min={firstDay} max={lastDay} required /></label>
            <label>Time in Paris<input type="time" name="time" className={input} value={pickedTime} onInput={(e)=>setPickedTime(e.currentTarget.value)} required /></label>
          </div>
          <div className={actions}><button className={btn} disabled={busy}>Review my request</button><button type="button" className={secondary} onClick={()=>setStep("search")}>Back</button></div>
        </form>}
        {step==="review"&&review&&cfg&&<form className={box+" space-y-3"} onSubmit={requestWalk}>
          <h2 className="text-2xl">Review your walk request</h2>
          <p>{review.walk?fmt(review.walk.startsAt):`${review.date} at ${review.time} Paris time`}</p>
          <p>{label} · {party} guests · {euros((review.walk?.priceCents??cfg.priceCents)*party)} illustrative total</p>
          <p>{review.walk?.state==="guide-assigned"?"A guide is already assigned in this rehearsal.":`The walk needs ${review.walk?.min??cfg.min} guests and an available guide. This is not a confirmed booking.`}</p>
          {(review.walk||review.quote)&&<p>Decision deadline: {fmt((review.walk||review.quote)!.deadline)}.</p>}
          <div className={actions}><button className={btn} disabled={busy}>{review.walk?"Request places in the demo":"Start this walk in the demo"}</button><button type="button" className={secondary} disabled={busy} onClick={goBack}>Back</button></div>
        </form>}
        {step==="status"&&status&&<section className={box+" space-y-3"}>
          <h2 className="text-2xl">{statuses[status.state]}</h2>
          <p>{fmt(status.startsAt)} · {labels[status.language as keyof typeof labels]}</p>
          <p>{status.party?`${status.party} requested places. `:""}No money has been taken.</p>
          {status.state==="forming"&&<p>{Math.max(0,status.min-status.requested)} more guests needed.</p>}
          {["forming","awaiting-guide"].includes(status.state)&&<p>Decision by {fmt(status.deadline)}. Don’t plan around this walk.</p>}
          {status.state==="guide-assigned"&&<p>The guide accepted in the rehearsal. This is not a confirmed booking.</p>}
          {status.state==="closed"&&<p>Nothing was charged. You can try another time; we won’t move you automatically.</p>}
          <label>Demo request code (this browser only)<input className={input} value={code} readOnly onFocus={(e)=>e.currentTarget.select()}/></label>
          <div className={actions}>
            <button type="button" className={secondary} disabled={busy} onClick={()=>void checkStatus(code)}>Refresh status</button>
            {["forming","awaiting-guide"].includes(status.state)&&<button type="button" className={secondary} disabled={busy} onClick={()=>void withdraw()}>Withdraw request</button>}
            <button type="button" className={secondary} onClick={()=>{setStep("search");setError("");bumpReload(n=>n+1);}}>See other times</button>
          </div>
        </section>}
        {step==="status"&&status&&!["closed","withdrawn"].includes(status.state)&&
          <section className={box+" space-y-3"} aria-label="Demo controls">
            <h2 className="text-xl">Try the guide side</h2>
            <p>Add another guest until the walk reaches its minimum. Then accept it as a guide to see the guest’s status change.</p>
            <div className={actions}>
              <button type="button" className={secondary} disabled={status.remaining===0} onClick={()=>void simulate("add")}>Add a demo guest</button>
              {status.state==="awaiting-guide"&&<button type="button" className={btn} onClick={()=>void simulate("accept")}>Accept as a guide</button>}
              {status.state!=="guide-assigned"&&<button type="button" className={secondary} onClick={()=>void simulate("expire")}>Simulate the deadline</button>}
            </div>
          </section>}
        <button type="button" className={secondary} onClick={()=>void reset()}>Reset this demo</button>
      </div>
      <aside className="space-y-4 border-t border-zinc-200 pt-4 lg:mt-9 lg:border-t-0 lg:pl-2 lg:pt-0">
        <div>
          <h2 className="text-xl">The Real Paris Tour</h2>
          <p className="mt-2">Around three hours on foot. Join a walk during your stay or start one at a time that suits you.</p>
          {cfg&&<p className="mt-2">{cfg.min}–{cfg.capacity} guests.</p>}
        </div>
        <div className="border-t border-zinc-200 pt-4">
          <h2 className="text-xl">Looking for a bike tour?</h2>
          <p className="my-2">For now, bike tours are in English at 9am Paris time.</p>
          <Link className="underline" href="/tours/bike-highlights-paris/">See the bike tour</Link>
        </div>
      </aside>
    </div>
  );
}
