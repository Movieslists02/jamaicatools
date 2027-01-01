import {describe,it,expect} from "vitest";
import {addPayment,archiveCustomer,blankDocument,dashboardTotals,discardDraft,documentResult,documentStatus,emptyWorkspace,normalizeWorkspace,removePayment,saveCustomer,saveDocument,startInvoiceFromQuote} from "./workspaceModel.js";
import {encryptWorkspace,newVaultKey,unlockWorkspace,validateEnvelope} from "./workspaceVault.js";
const customerId="10000000-1000-4000-8000-100000000001",quoteId="10000000-1000-4000-8000-100000000002",invoiceId="10000000-1000-4000-8000-100000000003",paymentId="10000000-1000-4000-8000-100000000004",otherId="10000000-1000-4000-8000-100000000005";
function seed(){
  const state=emptyWorkspace();state.profile={name:"Sample Studio",details:"Kingston",currency:"USD",terms:"Net 30"};
  return saveCustomer(state,{name:"Example Client",details:"Example address",email:"example@example.com",phone:""},customerId);
}
function input(state,type="invoice",number="INV-1",currency="USD"){return {...blankDocument(type,state.profile,state.customers[0]),number,currency,date:"2027-01-01",due:"2027-01-30",items:[{description:"Design",quantity:"2.5",price:"40"}],discount:"10",tax:"5"};}
function invoice(state,finalize=true){return saveDocument(state,{recordId:invoiceId,customerId,input:input(state),finalize});}
describe("business workspace record model",()=>{
 it("validates customers and archives without destroying records",()=>{
   let state=invoice(seed());state=saveCustomer(state,{...state.customers[0],name:"Updated Client"},customerId);
   expect(state.documents[0].input.customer).toBe("Example Client");
   state=archiveCustomer(state,customerId,true);expect(state.customers[0].archived).toBe(true);
   expect(()=>saveDocument(state,{recordId:otherId,customerId,input:input(state,"invoice","INV-2")})).toThrow(/active customer/);
   expect(state.documents).toHaveLength(1);
 });
 it("keeps finalized documents immutable; draft edits/discard allowed",()=>{
   let state=invoice(seed(),false);state=saveDocument(state,{recordId:invoiceId,customerId,input:{...state.documents[0].input,notes:"Updated draft"}});
   expect(discardDraft(state,invoiceId).documents).toHaveLength(0);
   state=saveDocument(state,{recordId:invoiceId,customerId,input:state.documents[0].input,finalize:true});
   expect(()=>discardDraft(state,invoiceId)).toThrow(/draft/);
   expect(()=>saveDocument(state,{recordId:invoiceId,customerId,input:state.documents[0].input})).toThrow(/cannot be edited/);
 });
 it("rejects duplicate numbers case insensitively",()=>{
   const s=invoice(seed());
   expect(()=>saveDocument(s,{recordId:otherId,customerId,input:input(s,"invoice","inv-1")})).toThrow(/Duplicate/);
 });
 it("converts finalized quotes only, clears invoice number/terms and prohibits duplicate invoices",()=>{
   let s=seed();s=saveDocument(s,{recordId:quoteId,customerId,input:input(s,"quote","Q-001"),finalize:true});
   const draft=startInvoiceFromQuote(s,quoteId);expect(draft.input.number).toBe("");expect(draft.input.notes).toBe("");expect(draft.input.customer).toBe("Example Client");
   draft.input.number="INV-2";s=saveDocument(s,{...draft,recordId:invoiceId,finalize:true});
   expect(()=>startInvoiceFromQuote(s,quoteId)).toThrow(/already has an invoice/);
   expect(()=>addPayment(s,quoteId,{date:"2027-01-02",amount:"10",reference:""},paymentId)).toThrow(/finalized invoice/);
 });
 it("records, corrects and validates payments with exact arithmetic",()=>{
   let s=invoice(seed());expect(documentResult(s.documents[0]).total).toBe(9450n);
   s=addPayment(s,invoiceId,{date:"2027-01-02",amount:"40.25",reference:"Transfer"},paymentId);
   expect(documentStatus(s.documents[0])).toBe("Part paid");expect(documentResult(s.documents[0]).balance).toBe(5425n);
   expect(()=>addPayment(s,invoiceId,{date:"2027-01-02",amount:"54.26",reference:""},otherId)).toThrow(/exceed/);
   expect(()=>addPayment(s,invoiceId,{date:"2026-12-31",amount:"1",reference:""},otherId)).toThrow(/before invoice/);
   expect(()=>addPayment(s,invoiceId,{date:"2027-01-02",amount:"0",reference:""},otherId)).toThrow(/greater than zero/);
   s=addPayment(s,invoiceId,{date:"2027-01-03",amount:"54.25",reference:""},otherId);
   expect(documentStatus(s.documents[0])).toBe("Paid");
   s=removePayment(s,invoiceId,paymentId);expect(documentResult(s.documents[0]).balance).toBe(4025n);
 });
 it("separates currencies and excludes drafts from dashboards",()=>{
   let s=invoice(seed());
   s=saveDocument(s,{recordId:otherId,customerId,input:input(s,"invoice","INV-2","JPY"),finalize:true});
   expect(dashboardTotals(s).map(t=>t.currency)).toEqual(["JPY","USD"]);
   expect(dashboardTotals(s)[1].billed).toBe(9450n);
   expect(dashboardTotals(invoice(seed(),false))).toEqual([]);
 });
 it("rejects invalid record references and unsupported schema",()=>{
   const s=invoice(seed());
   expect(()=>normalizeWorkspace({...s,customers:[]})).toThrow(/missing customer/);
   expect(()=>normalizeWorkspace({...s,version:2})).toThrow(/version/);
   expect(()=>normalizeWorkspace({...s,documents:[...s.documents,...s.documents]})).toThrow(/Duplicate/);
 });
});
describe("encrypted vault",()=>{
 it("uses authenticated encryption; round-trips records, rejects wrong password and tampering",async()=>{
   const s=invoice(seed()),pass="long unique workspace passphrase",{key,salt}=await newVaultKey(pass);
   const raw=await encryptWorkspace(s,key,salt),second=await encryptWorkspace(s,key,salt);
   expect(raw).not.toContain("Example Client");expect(raw).not.toContain("Sample Studio");
   expect(JSON.parse(raw).iv).not.toBe(JSON.parse(second).iv);
   expect((await unlockWorkspace(raw,pass)).state).toEqual(s);
   await expect(unlockWorkspace(raw,"different long passphrase")).rejects.toThrow(/Incorrect passphrase/);
   const envelope=JSON.parse(raw);envelope.cipher=(envelope.cipher[0]==="A"?"B":"A")+envelope.cipher.slice(1);
   await expect(unlockWorkspace(JSON.stringify(envelope),pass)).rejects.toThrow(/damaged backup/);
   expect(()=>validateEnvelope('{"version":2}')).toThrow(/invalid|unsupported/i);
   await expect(newVaultKey("short")).rejects.toThrow(/passphrase/);
 },10000);
});
