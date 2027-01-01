import { calculateInvoice, convertQuotationDraft, currencies, moneyDigits } from "../utils/businessTools.js";

const fail = message => { throw new Error(message); };
const text = (value, label, max, required = false) => {
  if (typeof value !== "string") fail("Invalid " + label + ".");
  const v = value.trim();
  if ((required && !v) || v.length > max || Array.from(v).some(c=>{const n=c.codePointAt(0);return (n<32&&![9,10,13].includes(n))||n===127||(n>=0x202a&&n<=0x202e)||(n>=0x2066&&n<=0x2069);})) fail("Enter valid " + label + " (up to " + max + " characters).");
  return v;
};
const id = value => {
  if (typeof value !== "string" || !/^[a-f0-9-]{36}$/i.test(value)) fail("Invalid record identifier.");
  return value;
};
const date = value => {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value) || value.startsWith("0000") || !Number.isFinite(Date.parse(value)) || new Date(value).toISOString().slice(0,10)!==value) fail("Enter a valid date.");
  return value;
};
const currency = value => {
  if (!currencies.includes(value)) fail("Select a supported currency.");
  return value;
};
const list = (value,max) => {
  if (!Array.isArray(value) || value.length>max) fail("Invalid or oversized record list.");
  return value;
};
const unique = (items,key) => {
  if(new Set(items.map(key)).size!==items.length) fail("Duplicate record or document number.");
};
const object = value => {
  if (!value || typeof value!=="object" || Array.isArray(value)) fail("Invalid workspace record.");
  return value;
};
export const today = () => {
  const now = new Date();
  return [String(now.getFullYear()).padStart(4,"0"),String(now.getMonth()+1).padStart(2,"0"),String(now.getDate()).padStart(2,"0")].join("-");
};
export const newId = () => crypto.randomUUID();
export const blankProfile = () => ({ name:"",details:"",currency:"USD",terms:"" });
export const emptyWorkspace = () => ({ version:1, profile:blankProfile(), customers:[], documents:[] });
export const blankCustomer=()=>({name:"",details:"",email:"",phone:""});
export const blankItem=()=>({description:"",quantity:"1",price:""});
export function normalizeProfile(value) {
  const p=object(value);
  return {name:text(p.name,"business name",100),details:text(p.details,"business contact details",300),currency:currency(p.currency),terms:text(p.terms,"default payment terms",650)};
}
export function normalizeCustomer(value) {
  const c=object(value);
  const email=text(c.email,"email",100);
  if(email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) fail("Enter a valid email address.");
  return {id:id(c.id),name:text(c.name,"customer name",100,true),details:text(c.details,"customer details",160),email,phone:text(c.phone,"phone",36),archived:c.archived===true};
}
export function customerDetails(customer){
  return [customer.details,customer.email,customer.phone].filter(Boolean).join("\n");
}
export function blankDocument(type,profile,customer) {
  return {documentType:type, seller:profile.name,sellerDetails:profile.details,customer:customer.name,customerDetails:customerDetails(customer),number:"",date:today(),due:"",currency:profile.currency,discount:"",tax:"",paid:"",notes:profile.terms,items:[blankItem()]};
}
export function minorAmount(amount,code) {
  const digits=moneyDigits(code);
  if(typeof amount!=="string" || !/^\d{1,14}(\.\d+)?$/.test(amount.trim())) fail("Enter a valid positive payment amount.");
  const [whole,fraction=""]=amount.trim().split(".");
  if(fraction.length>digits) fail("Payment has too many decimal places.");
  const v=BigInt(whole)*10n**BigInt(digits)+BigInt(fraction.padEnd(digits,"0")||"0");
  if(v<=0n) fail("Payment must be greater than zero.");
  return v;
}
export function decimalAmount(value,code) {
  const d=moneyDigits(code),scale=10n**BigInt(d);
  return (value/scale).toString()+(d?"."+(value%scale).toString().padStart(d,"0"):"");
}
export function normalizedInput(value){
  const input=object(value);
  const fields={documentType:input.documentType,currency:input.currency};
  if(!["quote","invoice"].includes(fields.documentType)) fail("Choose quotation or invoice.");
  for(const [key,max] of Object.entries({seller:100,sellerDetails:300,customer:100,customerDetails:300,number:40,date:10,due:10,discount:8,tax:8,notes:650})) fields[key]=text(input[key],key,max);
  fields.paid="";
  fields.items=list(input.items,30).map(row=>{
    object(row);
    return {description:text(row.description,"item description",240),quantity:text(row.quantity,"quantity",10),price:text(row.price,"price",10)};
  });
  calculateInvoice(fields);
  return fields;
}
export function paymentTotal(doc){
  return doc.payments.reduce((total,p)=>total+minorAmount(p.amount,doc.input.currency),0n);
}
export function documentWithPayments(doc){
  return {...doc.input,paid:decimalAmount(paymentTotal(doc),doc.input.currency)};
}
export function documentResult(doc){return calculateInvoice(documentWithPayments(doc));}
export function documentStatus(doc){
  if(doc.status==="draft")return "Draft";
  if(doc.input.documentType==="quote")return "Finalized";
  const {balance,paid}=documentResult(doc);
  return balance===0n?"Paid":paid>0n?"Part paid":"Unpaid";
}
export function normalizeDocument(value){
  const d=object(value),input=normalizedInput(d.input);
  if(!["draft","finalized"].includes(d.status))fail("Invalid document status.");
  const payments=list(d.payments,200).map(row=>{
    object(row);
    const amount=decimalAmount(minorAmount(row.amount,input.currency),input.currency),paymentDate=date(row.date);
    if(paymentDate<input.date)fail("Payment date cannot be before invoice date.");
    return {id:id(row.id),date:paymentDate,amount,reference:text(row.reference,"payment reference",120)};
  });
  unique(payments,p=>p.id);
  if(payments.length&&(d.status!=="finalized"||input.documentType!=="invoice"))fail("Only finalized invoices can record payments.");
  const result={id:id(d.id),customerId:id(d.customerId),sourceQuoteId:d.sourceQuoteId===null?null:id(d.sourceQuoteId),input,status:d.status,payments};
  documentResult(result);
  return result;
}
export function normalizeWorkspace(value){
  const s=object(value);
  if(s.version!==1)fail("Unsupported workspace backup version.");
  const result={version:1,profile:normalizeProfile(s.profile),customers:list(s.customers,500).map(normalizeCustomer),documents:list(s.documents,1000).map(normalizeDocument)};
  unique(result.customers,c=>c.id);
  unique(result.documents,d=>d.id);
  unique(result.documents,d=>d.input.documentType+":"+d.input.number.toLocaleLowerCase("en-US"));
  const customerIds=new Set(result.customers.map(c=>c.id)),docs=new Map(result.documents.map(d=>[d.id,d]));
  const converted=[];
  for(const d of result.documents){
    if(!customerIds.has(d.customerId))fail("Document references a missing customer.");
    if(d.sourceQuoteId){
      const q=docs.get(d.sourceQuoteId);
      if(!q||q.status!=="finalized"||q.input.documentType!=="quote"||d.input.documentType!=="invoice"||q.customerId!==d.customerId)fail("Invalid quotation reference.");
      converted.push(d.sourceQuoteId);
    }
  }
  unique(converted,x=>x);
  return result;
}
export function saveCustomer(state,fields,recordId=newId()){
  const old=state.customers.find(c=>c.id===recordId);
  const customer=normalizeCustomer({...fields,id:recordId,archived:old?.archived||false});
  return normalizeWorkspace({...state,customers:old?state.customers.map(c=>c.id===recordId?customer:c):[...state.customers,customer]});
}
export function archiveCustomer(state,recordId,archived){
  if(!state.customers.some(c=>c.id===recordId))fail("Customer no longer exists.");
  return normalizeWorkspace({...state,customers:state.customers.map(c=>c.id===recordId?{...c,archived}:c)});
}
export function saveDocument(state,{recordId=newId(),customerId,input,sourceQuoteId=null,finalize=false}){
  const old=state.documents.find(d=>d.id===recordId);
  if(old?.status==="finalized")fail("A finalized document cannot be edited.");
  if(old && (old.customerId!==customerId||old.sourceQuoteId!==sourceQuoteId||old.input.documentType!==input.documentType))fail("Cannot change document identity.");
  const c=state.customers.find(c=>c.id===customerId);
  if(!c||(!old&&c.archived))fail("Choose an active customer.");
  const d=normalizeDocument({id:recordId,customerId,sourceQuoteId,input,status:finalize?"finalized":"draft",payments:[]});
  return normalizeWorkspace({...state,documents:old?state.documents.map(doc=>doc.id===old.id?d:doc):[...state.documents,d]});
}
export function startInvoiceFromQuote(state,quoteId){
  const q=state.documents.find(d=>d.id===quoteId);
  if(!q||q.input.documentType!=="quote"||q.status!=="finalized")fail("Finalize the quotation first.");
  if(state.customers.find(c=>c.id===q.customerId)?.archived)fail("Restore the customer before converting.");
  if(state.documents.some(d=>d.sourceQuoteId===quoteId))fail("This quotation already has an invoice.");
  return {customerId:q.customerId,sourceQuoteId:quoteId,input:{...convertQuotationDraft(q.input),date:today()}};
}
export function discardDraft(state,recordId){
  const old=state.documents.find(d=>d.id===recordId);
  if(!old||old.status!=="draft")fail("Only a draft can be discarded.");
  return normalizeWorkspace({...state,documents:state.documents.filter(d=>d.id!==recordId)});
}
export function addPayment(state,recordId,fields,paymentId=newId()){
  const old=state.documents.find(d=>d.id===recordId);
  if(!old||old.status!=="finalized"||old.input.documentType!=="invoice")fail("Select a finalized invoice.");
  return normalizeWorkspace({...state,documents:state.documents.map(d=>d.id===recordId?{...d,payments:[...d.payments,{...fields,id:paymentId}]}:d)});
}
export function removePayment(state,recordId,paymentId){
  const old=state.documents.find(d=>d.id===recordId);
  if(!old?.payments.some(p=>p.id===paymentId))fail("Payment record no longer exists.");
  return normalizeWorkspace({...state,documents:state.documents.map(d=>d.id===recordId?{...d,payments:d.payments.filter(p=>p.id!==paymentId)}:d)});
}
export function dashboardTotals(state){
  const byCurrency=new Map();
  for(const d of state.documents.filter(d=>d.status==="finalized"&&d.input.documentType==="invoice")){
    const r=documentResult(d),m=byCurrency.get(r.currency)||{currency:r.currency,billed:0n,paid:0n,outstanding:0n};
    m.billed+=r.total;m.paid+=r.paid;m.outstanding+=r.balance;byCurrency.set(r.currency,m);
  }
  return [...byCurrency.values()].sort((a,b)=>a.currency.localeCompare(b.currency));
}
