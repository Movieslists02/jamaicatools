import { useState, useId, useMemo } from "react";
import { analyzeText, calculatePercentage, calendarDifference, shiftCalendarDate, convertUnit, unitGroups, generateRandomIntegers } from "../../../utils/everydayTools";
const fieldClass="mt-2 block w-full min-w-0 rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 focus:border-green-600 focus:outline-none focus:ring-2 focus:ring-green-100";
const buttonClass="rounded-xl bg-green-700 px-5 py-3 font-semibold text-white hover:bg-green-800 disabled:opacity-50";
const secondaryClass="rounded-xl border border-slate-300 px-4 py-2 font-medium text-slate-700 hover:border-green-700 hover:text-green-700";
const grid="grid gap-4 sm:grid-cols-2";
function Input({label,name,...props}){
 const id=useId();return <div className="min-w-0"><label htmlFor={id} className="block text-sm font-semibold text-slate-700">{label}</label><input id={id} name={name} className={fieldClass} {...props}/></div>;
}
function Select({label,name,children,...props}){
 const id=useId();return <div className="min-w-0"><label htmlFor={id} className="block text-sm font-semibold text-slate-700">{label}</label><select id={id} name={name} className={fieldClass} {...props}>{children}</select></div>;
}
function Result({children}){return <div role="status" aria-live="polite" className="mt-5 break-words rounded-2xl border border-green-200 bg-green-50 p-4 text-slate-900">{children}</div>;}
function ErrorMessage({error}){return error?<p role="alert" className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-800">{error}</p>:null;}
function formatNumber(value){
 if(value!==0&&(Math.abs(value)<1e-8||Math.abs(value)>=1e12))return Number(value.toPrecision(10)).toExponential();
 return Number(value.toPrecision(12)).toLocaleString("en-US",{maximumFractionDigits:10});
}
function useResult(){
 const [result,setResult]=useState(null),[error,setError]=useState("");
 function clear(){setResult(null);setError("");}
 function calculate(callback){clear();try{setResult(callback());}catch(err){setError(err.message);}}
 return {result,error,clear,calculate};
}
function localToday(){const now=new Date();return [now.getFullYear(),String(now.getMonth()+1).padStart(2,"0"),String(now.getDate()).padStart(2,"0")].join("-");}
function timeLabel(minutes){return minutes===0?"0 min":minutes<1?"<1 min":formatNumber(Math.round(minutes*10)/10)+" min";}
export function WordCounter(){
 const [value,setValue]=useState(""),c=useMemo(()=>analyzeText(value),[value]);
 const metrics=[["Words",c.words],["Characters (with spaces)",c.chars],["Characters (no whitespace)",c.nonSpace],["Sentences",c.sentences],["Paragraphs",c.paragraphs],["Reading time",timeLabel(c.readingMinutes)],["Speaking time",timeLabel(c.speakingMinutes)]];
 return <>
  <label htmlFor="word-counter-text" className="block text-sm font-semibold text-slate-700">Enter or paste your text</label>
  <textarea id="word-counter-text" className={fieldClass+" min-h-52 resize-y"} rows={8} maxLength={50000} value={value} onChange={e=>setValue(e.target.value)} placeholder="Paste an essay, article or draft…"/>
  <div className="mt-3 flex flex-wrap items-center justify-between gap-3"><p className="text-xs text-slate-500">Up to 50,000 input code units. Processed in this browser; avoid sensitive text.</p><button type="button" className={secondaryClass} onClick={()=>setValue("")}>Clear text</button></div>
  <dl aria-live="polite" className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">{metrics.map(([label,count])=><div key={label} className="rounded-xl border border-slate-200 bg-slate-50 p-3"><dt className="text-xs font-medium text-slate-600">{label}</dt><dd className="mt-1 text-lg font-bold text-green-800">{count}</dd></div>)}</dl>
  <p className="mt-3 text-xs leading-5 text-slate-500">Estimates use 200 words per minute for reading and 130 for speaking. Character totals count Unicode code points; platform-specific counters may differ.</p>
 </>;
}
const modes={
 of:{label:"What is X% of Y?",first:"Percentage (%)",second:"Number"},
 share:{label:"X is what percent of Y?",first:"Part",second:"Whole"},
 change:{label:"Percentage change",first:"Original value (positive)",second:"New value"},
 increase:{label:"Increase a number by X%",first:"Original number",second:"Increase (%)"},
 decrease:{label:"Decrease a number by X%",first:"Original number",second:"Decrease (%)"},
};
export function PercentageCalculator(){
 const [mode,setMode]=useState("of");const {result,error,clear,calculate}=useResult();
 return <form className="space-y-4" onChange={clear} onSubmit={e=>{e.preventDefault();const f=new FormData(e.currentTarget);calculate(()=>calculatePercentage(mode,f.get("first"),f.get("second")));}}>
  <Select name="mode" label="Calculation" value={mode} onChange={e=>setMode(e.target.value)}>{Object.entries(modes).map(([key,item])=><option value={key} key={key}>{item.label}</option>)}</Select>
  <div key={mode} className={grid}><Input label={modes[mode].first} name="first" type="number" step="any" required/><Input label={modes[mode].second} name="second" type="number" step="any" required/></div>
  <button className={buttonClass} type="submit">Calculate percentage</button><ErrorMessage error={error}/>
  {result&&<Result><p className="text-sm font-medium">Result</p><p data-testid="percentage-result" className="text-2xl font-bold text-green-800">{formatNumber(result.value)}{result.unit}</p></Result>}
 </form>;
}
const dateProps={type:"date",min:"0001-01-01",max:"9999-12-31",required:true};
function CalendarDateFields({age,clear}){
 const [end,setEnd]=useState("");
 return <div className={grid}><Input label={age?"Date of birth":"Starting date"} name="start" {...dateProps}/><div className="min-w-0"><Input label={age?"Calculate age on":"Ending date"} name="end" {...dateProps} value={end} onChange={e=>setEnd(e.target.value)}/><button type="button" className={secondaryClass+" mt-2"} onClick={()=>{clear();setEnd(localToday());}}>Use today</button></div></div>;
}
function DifferenceResult({result,age}){
 return <Result><p className="text-sm font-medium">{age?"Age on selected date":"Calendar difference"}</p><p data-testid="date-difference-result" className="text-xl font-bold text-green-800">{result.years} years, {result.months} months, {result.days} days</p><p className="mt-2 text-sm">Total elapsed days: {formatNumber(result.totalDays)} · {result.weeks} full weeks and {result.remainingDays} days</p>{!age&&<p className="mt-1 text-sm">Including both the starting and ending dates: {formatNumber(result.totalDays+1)} days</p>}</Result>;
}
export function AgeCalculator(){
 const {result,error,clear,calculate}=useResult();
 return <form className="space-y-4" onChange={clear} onSubmit={e=>{e.preventDefault();const f=new FormData(e.currentTarget);calculate(()=>calendarDifference(f.get("start"),f.get("end")));}}><CalendarDateFields age clear={clear}/><button type="submit" className={buttonClass}>Calculate age</button><ErrorMessage error={error}/>{result&&<DifferenceResult result={result} age/>}<p className="text-xs text-slate-500">Calendar age only. Leap-day birthdays use the last day of February in non-leap years; verify the legal convention where necessary.</p></form>;
}
export function DateCalculator(){
 const [mode,setMode]=useState("difference");const {result,error,clear,calculate}=useResult();
 return <form className="space-y-4" onChange={clear} onSubmit={e=>{e.preventDefault();const f=new FormData(e.currentTarget);calculate(()=>mode==="difference"?calendarDifference(f.get("start"),f.get("end")):shiftCalendarDate(f.get("start"),f.get("amount"),f.get("unit")));}}>
 <Select label="Calculation" name="mode" value={mode} onChange={e=>setMode(e.target.value)}><option value="difference">Days between two dates</option><option value="shift">Add or subtract time from a date</option></Select>
 {mode==="difference"?<CalendarDateFields clear={clear}/>:<><Input label="Starting date" name="start" {...dateProps}/><div className={grid}><Input label="Amount (negative to subtract)" name="amount" type="number" step="1" min="-1000000" max="1000000" required/><Select label="Unit" name="unit"><option>days</option><option>weeks</option><option>months</option><option>years</option></Select></div></>}
 <button type="submit" className={buttonClass}>Calculate date</button><ErrorMessage error={error}/>{result!==null&&(mode==="difference"?<DifferenceResult result={result}/>:<Result><p className="text-sm">Resulting date (YYYY-MM-DD)</p><p data-testid="shift-date-result" className="text-2xl font-bold text-green-800">{result}</p></Result>)}<p className="text-xs text-slate-500">Calendar days, not business days; public holidays are not excluded.</p>
 </form>;
}
export function UnitConverter(){
 const [group,setGroup]=useState("Length"),units=Object.keys(unitGroups[group]),[from,setFrom]=useState(units[0]),[to,setTo]=useState(units[1]);const {result,error,clear,calculate}=useResult();
 return <form className="space-y-4" onChange={clear} onSubmit={e=>{e.preventDefault();const f=new FormData(e.currentTarget);calculate(()=>convertUnit(group,from,to,f.get("value")));}}>
 <Select name="group" label="Measurement type" value={group} onChange={e=>{const next=e.target.value,choices=Object.keys(unitGroups[next]);setGroup(next);setFrom(choices[0]);setTo(choices[1]);}}>{Object.keys(unitGroups).map(type=><option key={type}>{type}</option>)}</Select>
 <Input label="Value to convert" name="value" type="number" step="any" required/>
 <div className={grid}><Select name="from" label="From" value={from} onChange={e=>setFrom(e.target.value)}>{units.map(unit=><option key={unit}>{unit}</option>)}</Select><Select name="to" label="To" value={to} onChange={e=>setTo(e.target.value)}>{units.map(unit=><option key={unit}>{unit}</option>)}</Select></div>
 <div className="flex flex-wrap gap-3"><button type="submit" className={buttonClass}>Convert units</button><button type="button" className={secondaryClass} onClick={()=>{setFrom(to);setTo(from);clear();}}>Swap units</button></div><ErrorMessage error={error}/>{result!==null&&<Result><p className="text-sm">Converted value</p><p data-testid="unit-result" className="text-xl font-bold text-green-800">{formatNumber(result)} {to}</p></Result>}
 </form>;
}
export function RandomNumberGenerator(){
 const {result,error,clear,calculate}=useResult();
 return <form className="space-y-4" onChange={clear} onSubmit={e=>{e.preventDefault();const f=new FormData(e.currentTarget);calculate(()=>generateRandomIntegers(f.get("min"),f.get("max"),f.get("count"),f.has("unique")));}}>
 <div className={grid}><Input label="Minimum (included)" name="min" type="number" min="-1000000000" max="1000000000" step="1" defaultValue="1" required/><Input label="Maximum (included)" name="max" type="number" min="-1000000000" max="1000000000" step="1" defaultValue="100" required/></div>
 <Input label="How many numbers?" name="count" type="number" min="1" max="1000" step="1" defaultValue="1" required/><label className="flex items-center gap-2 text-sm font-semibold text-slate-700"><input type="checkbox" name="unique" defaultChecked className="h-5 w-5 accent-green-700"/> Do not repeat numbers</label><button type="submit" className={buttonClass}>Generate numbers</button><ErrorMessage error={error}/>{result&&<Result><p className="text-sm">Generated integers</p><p data-testid="random-result" className="mt-2 max-h-64 overflow-auto whitespace-pre-wrap break-words font-mono text-lg font-semibold text-green-800">{result.join(", ")}</p></Result>}
 </form>;
}
export function QRCodeGenerator(){
 const [result,setResult]=useState(""),[error,setError]=useState(""),[busy,setBusy]=useState(false);
 async function generate(e){
  e.preventDefault();const form=new FormData(e.currentTarget),content=String(form.get("content"));setError("");setResult("");
  if(!content.trim()){setError("Enter a link or some text.");return;}
  if(new TextEncoder().encode(content).length>1000){setError("Use up to 1,000 UTF-8 bytes; shorten the text or link.");return;}
  setBusy(true);
  try{const {default:QRCode}=await import("qrcode");setResult(await QRCode.toDataURL(content,{width:Number(form.get("size")),margin:4,errorCorrectionLevel:"M",color:{dark:"#000000ff",light:"#ffffffff"}}));}catch{setError("The QR code could not be generated. Try a shorter message.");}finally{setBusy(false);}
 }
 return <form className="space-y-4" onChange={()=>{setError("");setResult("");}} onSubmit={generate}>
 <fieldset disabled={busy} className="min-w-0 space-y-4"><legend className="sr-only">QR code options</legend><label htmlFor="qr-content" className="block text-sm font-semibold text-slate-700">Link or text</label><textarea id="qr-content" name="content" className={fieldClass+" min-h-28 resize-y"} maxLength={1000} rows={4} required placeholder="https://example.com"/><Select label="PNG image size" name="size"><option value="320">320 × 320 px</option><option value="512">512 × 512 px</option><option value="1024">1024 × 1024 px</option></Select><button type="submit" className={buttonClass} disabled={busy}>{busy?"Generating…":"Generate QR code"}</button></fieldset>
 <ErrorMessage error={error}/>{result&&<Result><img src={result} alt="Generated QR code" className="mx-auto w-full max-w-64 rounded bg-white"/><a className={buttonClass+" mt-4 inline-block"} href={result} download="jamaicatools-qr-code.png">Download PNG</a><p className="mt-3 text-xs text-slate-600">Scan the downloaded code to confirm the destination before sharing or printing.</p></Result>}
 <p className="text-xs text-slate-500">Static QR code, generated locally; no subscription, redirection service or scan tracking. Never encode confidential data.</p>
 </form>;
}
