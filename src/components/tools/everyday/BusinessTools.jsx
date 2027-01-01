import { useEffect, useId, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { trackBusinessAction } from "../../../utils/businessAnalytics";
import { currencies, weekdays, moneyDigits, formatMoney, calculateInvoice, calculateTip, calculateHours, hoursLabel, decimalHours, timesheetCSV, convertQuotationDraft, billableHoursQuantity } from "../../../utils/businessTools";

const field="mt-2 block w-full min-w-0 rounded-xl border border-slate-300 bg-white px-3 py-3 text-slate-900 focus:border-green-600 focus:outline-none focus:ring-2 focus:ring-green-100";
const primary="rounded-xl bg-green-700 px-5 py-3 font-semibold text-white hover:bg-green-800 disabled:opacity-50";
const secondary="rounded-xl border border-slate-300 px-4 py-2 font-medium text-slate-700 hover:border-green-700 hover:text-green-700 disabled:opacity-50";
const grid="grid min-w-0 gap-4 sm:grid-cols-2";
function Field({label,area=false,children,...props}) {
  const id=useId();
  return <div className="min-w-0"><label htmlFor={id} className="block text-sm font-semibold text-slate-700">{label}</label>{children?<select className={field} id={id} {...props}>{children}</select>:area?<textarea className={field+" resize-y"} id={id} {...props}/>:<input className={field} id={id} {...props}/>}</div>;
}
function Currency({value,onChange}) {
  return <Field label="Currency" value={value} onChange={onChange}>{currencies.map(code=><option key={code}>{code}</option>)}</Field>;
}
function ErrorNotice({error}) {return error?<p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-800">{error}</p>:null;}
function Results({children}) {return <div role="status" aria-live="polite" className="break-words rounded-2xl border border-green-200 bg-green-50 p-4">{children}</div>;}
function Metric({label,value,id}) {return <div className="min-w-0"><dt className="text-sm font-medium text-slate-700">{label}</dt><dd data-testid={id} className="mt-1 break-words text-lg font-bold text-green-800">{value}</dd></div>;}
const amountProps={type:"text",inputMode:"decimal",autoComplete:"off"};
function download(data,type,filename) {
  const url=URL.createObjectURL(new Blob([data],{type})),a=document.createElement("a");
  a.href=url;a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);
}
const blankItem=()=>({description:"",quantity:"1",price:""});
const blankInvoice=()=>({documentType:"invoice",seller:"",sellerDetails:"",customer:"",customerDetails:"",number:"",date:"",due:"",currency:"USD",discount:"",tax:"",paid:"",notes:"",items:[{id:1,...blankItem()}]});
export function InvoiceGenerator() {
  const [data,setData]=useState(blankInvoice),[nextId,setNextId]=useState(2),[result,setResult]=useState(null),[error,setError]=useState(""),[busy,setBusy]=useState(false);
  const navigate=useNavigate(), location=useLocation();
  const [transferredMinutes,setTransferredMinutes]=useState(null);
  const isQuote=data.documentType==="quote", label=isQuote?"quotation":"invoice", title=isQuote?"Quotation":"Invoice";
  useEffect(()=>{
    if(!location.state?.invoiceMinutes) return;
    const minutes=location.state.invoiceMinutes;
    try {
      const quantity=billableHoursQuantity(minutes);
      setData({...blankInvoice(),items:[{id:1,description:"Hourly work",quantity,price:""}]});
      setTransferredMinutes(minutes);
      setResult(null);
      setError("");
    } catch {
      // Discard invalid navigation state without using it.
    }
    navigate(location.pathname,{replace:true,state:null});
  },[location.state,location.pathname,navigate]);
  const change=patch=>{setData(old=>({...old,...patch}));setResult(null);setError("");};
  const switchDocument=type=>{change({documentType:type,number:"",date:"",due:"",paid:"",notes:""});};
  const convert=()=>{
    try{setData(convertQuotationDraft(data));setResult(null);setError("");trackBusinessAction("quotation_to_invoice");}
    catch(err){setError(err.message);}
  };
  const bind=key=>({value:data[key],onChange:e=>change({[key]:e.target.value})});
  const updateRow=(id,key,value)=>change({items:data.items.map(row=>row.id===id?{...row,[key]:value}:row)});
  const add=()=>{change({items:[...data.items,{id:nextId,...blankItem()}]});setNextId(n=>n+1);};
  const amountHint=moneyDigits(data.currency)===0?"Whole amounts only for JPY.":"Enter amounts with up to 2 decimal places.";
  const validate=e=>{e.preventDefault();setResult(null);setError("");try{setResult(calculateInvoice(data));trackBusinessAction(isQuote?"quotation_calculated":"invoice_calculated");}catch(err){setError(err.message);}};
  const save=async()=>{setBusy(true);setError("");try {
    const {createInvoicePDF}=await import("../../../utils/invoicePdf");
    const bytes=await createInvoicePDF(data);
    const filename=label+"-"+(data.number.replace(/[^a-zA-Z0-9_-]/g,"-").slice(0,40)||"document")+".pdf";
    download(bytes,"application/pdf",filename);
    trackBusinessAction(isQuote?"quotation_pdf_prepared":"invoice_pdf_prepared");
  }catch(err){setError("Could not create the PDF. "+err.message);}finally{setBusy(false);}};
  return <form onSubmit={validate} className="space-y-5">
    <p className="text-sm leading-6 text-slate-600">Create a downloadable invoice or quotation for goods and services. No account, upload or automatic tax calculation. Save the PDF before leaving this page.</p>
    <fieldset disabled={busy} className="min-w-0 space-y-5">
      <legend className="text-lg font-bold text-slate-900">Document details</legend>
      <Field label="Document type" value={data.documentType} onChange={e=>switchDocument(e.target.value)}><option value="invoice">Invoice</option><option value="quote">Quotation / estimate</option></Field>
      {transferredMinutes !== null && <p role="status" className="rounded-xl border border-green-200 bg-green-50 p-3 text-sm text-green-900">Imported {hoursLabel(transferredMinutes)} from your timesheet as {billableHoursQuantity(transferredMinutes)} decimal hours. The quantity is rounded to three decimal places; review it and enter your agreed hourly rate before billing.</p>}
      {isQuote && <p className="text-sm text-slate-600">A quotation offers a price before work is approved. It does not record a payment or amount due.</p>}
      <div className={grid}><Field label={title+" number"} maxLength={40} required {...bind("number")}/><Currency {...bind("currency")}/><Field label={title+" date"} type="date" required min="0001-01-01" max="9999-12-31" {...bind("date")}/><Field label={isQuote?"Valid until (optional)":"Due date (optional)"} type="date" min={data.date||"0001-01-01"} max="9999-12-31" {...bind("due")}/></div>
      <div className={grid}>
        <div className="min-w-0 space-y-3"><Field label="Your business / seller name" maxLength={100} required {...bind("seller")}/><Field label="Seller contact details (optional)" area rows={3} maxLength={300} {...bind("sellerDetails")}/></div>
        <div className="min-w-0 space-y-3"><Field label={isQuote?"Customer / quote to":"Customer / bill to"} maxLength={100} required {...bind("customer")}/><Field label="Customer contact details (optional)" area rows={3} maxLength={300} {...bind("customerDetails")}/></div>
      </div>
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2"><h2 className="text-lg font-bold">Items and services</h2><button type="button" className={secondary} onClick={add} disabled={data.items.length>=30}>+ Add item</button></div>
        {data.items.map((row,i)=><fieldset key={row.id} className="min-w-0 space-y-3 rounded-xl border border-slate-200 p-3">
          <legend className="px-1 text-sm font-semibold text-slate-600">Item {i+1}</legend>
          <Field label={"Item "+(i+1)+" description"} required maxLength={240} value={row.description} onChange={e=>updateRow(row.id,"description",e.target.value)}/>
          <div className={grid}><Field label={"Item "+(i+1)+" quantity"} {...amountProps} required value={row.quantity} onChange={e=>updateRow(row.id,"quantity",e.target.value)}/><Field label={"Item "+(i+1)+" unit price"} {...amountProps} required value={row.price} onChange={e=>updateRow(row.id,"price",e.target.value)}/></div>
          <button type="button" aria-label={"Remove item "+(i+1)} disabled={data.items.length===1} className="text-sm font-semibold text-red-700 disabled:opacity-40" onClick={()=>change({items:data.items.filter(r=>r.id!==row.id)})}>Remove item</button>
        </fieldset>)}
        <p className="text-xs leading-5 text-slate-500">{amountHint} Quantity supports up to three decimal places; up to 30 items.</p>
      </section>
      <div className={grid}><Field label="Discount (%) (optional)" {...amountProps} {...bind("discount")}/><Field label="Tax (%) (optional)" {...amountProps} {...bind("tax")}/>{!isQuote&&<Field label="Amount already paid (optional)" {...amountProps} {...bind("paid")}/>}</div>
      <Field label={isQuote?"Quotation terms / notes (optional)":"Payment instructions / notes (optional)"} area rows={4} maxLength={650} {...bind("notes")}/>
      <div className="flex flex-wrap gap-3"><button type="submit" className={primary}>Calculate {label}</button><button type="button" className={secondary} onClick={()=>{change({...blankInvoice(),documentType:data.documentType});setTransferredMinutes(null);}}>Clear {label}</button></div>
    </fieldset>
    <ErrorNotice error={error}/>
    {result&&<><Results><dl className="grid grid-cols-2 gap-4">
      <Metric label="Subtotal" value={formatMoney(result.subtotal,result.currency)}/>
      <Metric label="Discount" value={formatMoney(result.discount,result.currency)}/>
      <Metric label="Tax" value={formatMoney(result.tax,result.currency)}/>
      <Metric label={title+" total"} value={formatMoney(result.total,result.currency)} id="invoice-total"/>
      {!isQuote&&<><Metric label="Amount paid" value={formatMoney(result.paid,result.currency)}/>
      <Metric label="Balance due" value={formatMoney(result.balance,result.currency)} id="invoice-balance"/></>}
    </dl></Results><div className="flex flex-wrap gap-3"><button type="button" className={primary} disabled={busy} onClick={save}>{busy?"Preparing PDF…":"Download "+label+" PDF"}</button>
      {isQuote&&<button type="button" className={secondary} disabled={busy} onClick={convert}>Use quotation for invoice</button>}</div>
      {isQuote&&<p className="text-xs leading-5 text-slate-600">Save your quotation first. Conversion preserves your customer, items and rates, but requires a new invoice number, dates and payment terms.</p>}</>}
    <p className="text-xs leading-5 text-slate-500">Review your document and local tax requirements before sending. The tool does not issue certified tax invoices or collect payments. PDF characters outside the standard font are rendered using installed browser fonts and may not be selectable; check the downloaded document.</p>
  </form>;
}
const week=()=>weekdays.map(()=>({start:"",end:"",breakMinutes:"",overnight:false}));
export function WorkHoursCalculator() {
  const navigate=useNavigate();
  const [rows,setRows]=useState(week),[result,setResult]=useState(null),[error,setError]=useState("");
  const change=(i,key,value)=>{setRows(old=>old.map((r,j)=>j===i?{...r,[key]:value}:r));setResult(null);setError("");};
  const clear=()=>{setRows(week());setResult(null);setError("");};
  return <form className="space-y-4" onSubmit={e=>{e.preventDefault();setResult(null);setError("");try{setResult(calculateHours(rows));trackBusinessAction("timesheet_calculated");}catch(err){setError(err.message);}}}>
    <p className="text-sm leading-6 text-slate-600">Enter a shift for any day. Leave days off blank. Enter unpaid break minutes and select Overnight if the shift finishes the following day.</p>
    {rows.map((row,i)=><fieldset key={weekdays[i]} className="min-w-0 space-y-3 rounded-xl border border-slate-200 p-3">
      <legend className="px-1 font-semibold text-slate-900">{weekdays[i]}</legend>
      <div className={grid}><Field label={weekdays[i]+" start"} type="time" value={row.start} onChange={e=>change(i,"start",e.target.value)}/><Field label={weekdays[i]+" end"} type="time" value={row.end} onChange={e=>change(i,"end",e.target.value)}/></div>
      <div className="grid gap-3 sm:grid-cols-2 sm:items-end"><Field label={weekdays[i]+" unpaid break (minutes)"} type="number" min="0" max="1440" step="1" value={row.breakMinutes} onChange={e=>change(i,"breakMinutes",e.target.value)}/><label className="flex items-center gap-2 py-3 text-sm font-medium text-slate-700"><input type="checkbox" aria-label={weekdays[i]+" overnight"} checked={row.overnight} onChange={e=>change(i,"overnight",e.target.checked)} className="h-4 w-4 accent-green-700"/> Overnight shift</label></div>
    </fieldset>)}
    <div className="flex flex-wrap gap-3"><button type="submit" className={primary}>Calculate work hours</button><button type="button" className={secondary} onClick={clear}>Clear week</button></div>
    <ErrorNotice error={error}/>
    {result&&<><Results><dl className={grid}><Metric label="Total worked" value={hoursLabel(result.total)} id="hours-total"/><Metric label="Decimal hours" value={decimalHours(result.total)} id="hours-decimal"/></dl><ul className="mt-4 space-y-1 border-t border-green-200 pt-3 text-sm">{result.shifts.filter(r=>r.entered).map(r=><li key={r.day} className="flex justify-between gap-2"><span>{r.day}</span><span>{hoursLabel(r.minutes)}</span></li>)}</ul></Results><button type="button" className={primary} onClick={()=>{download(timesheetCSV(result),"text/csv;charset=utf-8","jamaicatools-timesheet.csv");trackBusinessAction("timesheet_csv_prepared");}}>Download timesheet CSV</button>{result.total>0&&<button type="button" className={secondary+" ml-2"} onClick={()=>{trackBusinessAction("timesheet_to_invoice");navigate("/tools/invoice-generator",{state:{invoiceMinutes:result.total}});}}>Create invoice from hours</button>}</>}
    <p className="text-xs leading-5 text-slate-500">Uses clock-time differences, not timezone or daylight-saving adjustments. A single shift per day; overnight shifts are attributed to their starting day. This is not a payroll or overtime-law calculation.</p>
  </form>;
}
export function TipCalculator() {
  const [data,setData]=useState({currency:"USD",bill:"",base:"",rate:"15",people:"1"}),[result,setResult]=useState(null),[error,setError]=useState("");
  const change=(key,value)=>{setData(old=>({...old,[key]:value}));setResult(null);setError("");};
  const bind=key=>({value:data[key],onChange:e=>change(key,e.target.value)});
  return <form className="space-y-4" onSubmit={e=>{e.preventDefault();setError("");setResult(null);try{setResult(calculateTip(data));trackBusinessAction("bill_split_calculated");}catch(err){setError(err.message);}}}>
    <div className={grid}><Currency {...bind("currency")}/><Field label="Bill amount" {...amountProps} required {...bind("bill")}/><Field label="Tip base (optional, before tax)" {...amountProps} {...bind("base")}/><Field label="Tip percentage (%)" {...amountProps} required {...bind("rate")}/></div>
    <div className="flex flex-wrap gap-2" aria-label="Tip percentage shortcuts">{[0,10,15,18,20,25].map(p=><button type="button" key={p} aria-pressed={data.rate===String(p)} className={secondary+(data.rate===String(p)?" border-green-700 bg-green-50 text-green-800":"")} onClick={()=>change("rate",String(p))}>{p}%</button>)}</div>
    <Field label="Number of people" type="number" min="1" max="100" step="1" required {...bind("people")}/>
    <button type="submit" className={primary}>Calculate tip and split</button><ErrorNotice error={error}/>
    {result&&<Results><dl className="grid grid-cols-2 gap-4"><Metric label="Tip" value={formatMoney(result.tip,result.currency)} id="tip-amount"/><Metric label="Total including tip" value={formatMoney(result.total,result.currency)} id="tip-total"/></dl><div className="mt-3 border-t border-green-200 pt-3"><p className="text-sm font-semibold">Equal bill split</p><p className="mt-2 break-words text-lg font-bold text-green-800" data-testid="tip-split">{result.higherCount?result.higherCount+" × "+formatMoney(result.higher,result.currency)+" + "+(result.people-result.higherCount)+" × "+formatMoney(result.lower,result.currency):result.people+" × "+formatMoney(result.lower,result.currency)}</p>{result.higherCount>0&&<p className="mt-1 text-sm">The smallest currency units are distributed so the shares add up exactly to the total.</p>}</div><p className="mt-3 text-xs">Tip calculated on {formatMoney(result.base,result.currency)}.</p></Results>}
    <p className="text-xs leading-5 text-slate-500">Enter the full bill before the new tip. Leave the tip base blank to use the full bill; otherwise enter the amount you wish to tip on. Tips and service charges vary by country and establishment. Percentages are shortcuts, not recommended rates.</p>
  </form>;
}
