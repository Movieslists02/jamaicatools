import { describe, expect, it } from "vitest";
import { calculateInvoice, calculateTip, calculateHours, formatMoney, timesheetCSV, decimalHours, convertQuotationDraft, billableHoursQuantity } from "../businessTools";
import { createInvoicePDF } from "../invoicePdf";
import { PDFDocument } from "pdf-lib";

const invoice={currency:"USD",seller:"Sample Studio",customer:"Example Client",number:"INV-001",date:"2027-01-01",due:"2027-01-15",items:[{description:"Design",quantity:"8.5",price:"40"},{description:"Illustration",quantity:"1",price:"60"}],discount:"10",tax:"5",paid:"100"};
const tip={currency:"USD",bill:"100.06",base:"90",rate:"15",people:"3"};
const week=()=>Array.from({length:7},()=>({start:"",end:"",breakMinutes:"",overnight:false}));
describe("invoice",()=>{
  it("rounds items, applies discount before tax, subtracts payments",()=>{
    const r=calculateInvoice(invoice);
    expect([r.subtotal,r.discount,r.tax,r.total,r.paid,r.balance]).toEqual([40000n,4000n,1800n,37800n,10000n,27800n]);
  });
  it("uses exact half-up minor-unit rounding",()=>{
    const r=calculateInvoice({...invoice,items:[{description:"Test",quantity:"0.5",price:"0.01"}],discount:"",tax:"",paid:""});
    expect(r.total).toBe(1n);
  });
  it("validates required invoice details, actual calendar dates, and due dates",()=>{
    for(const override of [{seller:" "},{customer:""},{number:""},{date:"2027-02-29"},{due:"2026-12-31"},{items:[]},{items:Array(31).fill(invoice.items[0])},{tax:"101"},{discount:"-1"},{paid:"10000"}]) expect(()=>calculateInvoice({...invoice,...override})).toThrow();
  });
  it("rejects excess currency precision, malformed amounts, or zero quantities",()=>{
    for(const row of [{price:"1.009"},{price:"1e2"},{price:"-1"},{quantity:"0"},{quantity:"0.1234"},{description:" "}]) expect(()=>calculateInvoice({...invoice,items:[{...invoice.items[0],...row}]})).toThrow();
  });
  it("supports zero-decimal JPY",()=>{
    const r=calculateInvoice({...invoice,currency:"JPY"});
    expect(formatMoney(r.total,"JPY")).toBe("JPY 378");
    expect(()=>calculateInvoice({...invoice,currency:"JPY",paid:"0.50"})).toThrow();
  });
  it("generates a genuine PDF with multiple pages when necessary",async()=>{
    const short=await PDFDocument.load(await createInvoicePDF(invoice));
    expect(short.getPageCount()).toBe(1);
    const long=await PDFDocument.load(await createInvoicePDF({...invoice,items:Array.from({length:30},(_,i)=>({description:"Service "+i+" "+("detailed description ".repeat(9)),quantity:"1",price:"1"})),discount:"",tax:"",paid:""}));
    expect(long.getPageCount()).toBeGreaterThan(1);
  });
});
describe("tip",()=>{
  it("allocates the rounding remainder exactly",()=>{
    const r=calculateTip(tip);
    expect([r.tip,r.total,r.higher,r.lower,r.higherCount]).toEqual([1350n,11356n,3786n,3785n,1]);
    expect(BigInt(r.higherCount)*r.higher+BigInt(r.people-r.higherCount)*r.lower).toBe(r.total);
  });
  it("handles zero tip, single diner, large group and JPY",()=>{
    expect(calculateTip({...tip,base:"",rate:"0",people:"1"}).lower).toBe(10006n);
    expect(calculateTip({...tip,base:"",rate:"0",people:"100"}).higherCount).toBe(6);
    expect(calculateTip({...tip,currency:"JPY",bill:"101",base:"",rate:"10"}).total).toBe(111n);
  });
  it("rejects invalid base, rate, currency, people and precision",()=>{
    for(const override of [{bill:""},{base:"101"},{rate:"101"},{people:"0"},{people:"1.5"},{people:"101"},{currency:"INVALID"},{bill:"0.001"}]) expect(()=>calculateTip({...tip,...override})).toThrow();
  });
});
describe("timesheet",()=>{
  it("subtracts breaks, handles overnight shifts and totals exact minutes",()=>{
    const rows=week();rows[0]={start:"09:00",end:"17:00",breakMinutes:"30"};rows[1]={start:"09:00",end:"17:15",breakMinutes:"45"};rows[4]={start:"22:00",end:"06:00",overnight:true,breakMinutes:"30"};
    const r=calculateHours(rows);expect(r.total).toBe(1350);expect(decimalHours(r.total)).toBe("22.50");
    expect(timesheetCSV(r)).toContain("Friday,22:00,06:00,Yes,30,450,7.50\r\n");expect(timesheetCSV(r)).toContain("Total,,,,,1350,22.50");
  });
  it("rejects partial shifts, invalid clock times, incorrect overnight and excess breaks",()=>{
    expect(()=>calculateHours(week())).toThrow();
    for(const row of [{start:"09:00",end:""},{start:"25:00",end:"01:00"},{start:"22:00",end:"06:00"},{start:"09:00",end:"17:00",overnight:true},{start:"09:00",end:"09:15",breakMinutes:"16"},{start:"09:00",end:"10:00",breakMinutes:"0.5"}]){
      const rows=week();rows[0]=row;expect(()=>calculateHours(rows)).toThrow();
    }
  });
  it("treats equal endpoints as zero or a full overnight day",()=>{
    const rows=week();rows[0]={start:"09:00",end:"09:00"};expect(calculateHours(rows).total).toBe(0);
    rows[0].overnight=true;expect(calculateHours(rows).total).toBe(1440);
  });
});

describe("quotation and timesheet workflows",()=>{
  const quote={...invoice,documentType:"quote",number:"Q-001",paid:"",notes:"Valid for 14 days."};
  it("calculates and exports a quotation rather than a payment demand",async()=>{
    const result=calculateInvoice(quote);
    expect(result.documentType).toBe("quote");
    expect(result.total).toBe(37800n);
    const pdf=await PDFDocument.load(await createInvoicePDF(quote));
    expect(pdf.getTitle()).toBe("Quotation");
    expect(pdf.getPageCount()).toBe(1);
  });
  it("rejects payments, bad document types and invalid validity dates",()=>{
    for(const override of [{paid:"1"},{documentType:"receipt"},{due:"2026-01-01"}])expect(()=>calculateInvoice({...quote,...override})).toThrow();
  });
  it("creates a fresh invoice draft without quote-only information and leaves source intact",()=>{
    const draft=convertQuotationDraft(quote);
    expect(draft).toMatchObject({documentType:"invoice",number:"",date:"",due:"",notes:"",paid:"",seller:quote.seller,customer:quote.customer,items:quote.items,currency:quote.currency});
    expect(draft.items).not.toBe(quote.items);
    expect(draft.items[0]).not.toBe(quote.items[0]);
    expect(quote.number).toBe("Q-001");
    expect(()=>convertQuotationDraft(invoice)).toThrow();
    expect(()=>calculateInvoice(draft)).toThrow();
    expect(calculateInvoice({...draft,number:"INV-002",date:"2027-01-02"}).total).toBe(37800n);
  });
  it("transfers positive worked minutes with explicit three-decimal rounding",()=>{
    expect(billableHoursQuantity(1350)).toBe("22.500");
    expect(billableHoursQuantity(1)).toBe("0.017");
    expect(billableHoursQuantity(10080)).toBe("168.000");
    for(const value of [0,-1,10081,1.5,Infinity,"60",undefined])expect(()=>billableHoursQuantity(value)).toThrow();
  });
});
