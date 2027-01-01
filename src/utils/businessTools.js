// Decimal inputs are parsed without binary floating-point rounding.
export const currencies = ["USD", "JMD", "EUR", "GBP", "CAD", "AUD", "NZD", "INR", "ZAR", "NGN", "KES", "JPY", "MXN", "BRL", "SGD", "TTD", "EGP", "PHP", "AED", "CHF"];
export const weekdays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
export function moneyDigits(currency) {
  if (!currencies.includes(currency)) throw new Error("Choose a supported currency.");
  return currency === "JPY" ? 0 : 2;
}
function fixed(value, digits, label, maxWhole = 8, optional = false) {
  const s = String(value ?? "").trim();
  if (!s && optional) return 0n;
  if (!/^\d+(\.\d+)?$/.test(s)) throw new Error(label + " must be a non-negative number.");
  const [whole, fraction = ""] = s.split(".");
  if (whole.length > maxWhole || fraction.length > digits) {
    throw new Error(label + " allows at most " + maxWhole + " whole digits and " + digits + " decimal places.");
  }
  return BigInt(whole) * (10n ** BigInt(digits)) + BigInt(fraction.padEnd(digits, "0") || "0");
}
function percent(value, label) {
  const n = fixed(value, 2, label, 3, true);
  if (n > 10000n) throw new Error(label + " cannot exceed 100%.");
  return n;
}
function rounded(n, d) { return (n + d / 2n) / d; }
export function formatMoney(minor, currency) {
  const digits = moneyDigits(currency), scale = 10n ** BigInt(digits);
  const integer = (minor / scale).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return currency + " " + integer + (digits ? "." + (minor % scale).toString().padStart(digits, "0") : "");
}
function boundedText(value, label, max, mandatory = false) {
  const text = String(value ?? "").trim();
  if (mandatory && !text) throw new Error("Enter " + label + ".");
  if (text.length > max) throw new Error(label + " must be " + max + " characters or fewer.");
  // Prevent control characters from appearing in the PDF or causing misleading layout.
  if (Array.from(text).some(char=>{const code=char.codePointAt(0);return code<32&&![9,10,13].includes(code)||code===127||code>=0x202a&&code<=0x202e||code>=0x2066&&code<=0x2069;})) throw new Error(label + " contains unsupported control characters.");
  return text;
}
function dateValue(value, label, optional=false) {
  if (optional && !value) return "";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value ?? "") || !Number.isFinite(Date.parse(value)) || new Date(value).toISOString().slice(0,10) !== value || value.startsWith("0000")) throw new Error("Enter a valid " + label + ".");
  return value;
}
export function calculateInvoice(input) {
  const { currency } = input, digits = moneyDigits(currency);
  const documentType = input.documentType ?? "invoice";
  if (!["invoice", "quote"].includes(documentType)) throw new Error("Choose invoice or quotation.");
  const isQuote = documentType === "quote";
  const documentLabel = isQuote ? "quotation" : "invoice";
  const seller = boundedText(input.seller, "seller name", 100, true);
  const customer = boundedText(input.customer, "customer name", 100, true);
  const number = boundedText(input.number, documentLabel + " number", 40, true);
  const date = dateValue(input.date, documentLabel + " date");
  const due = dateValue(input.due, isQuote ? "valid-until date" : "due date", true);
  if (due && due < date) throw new Error(isQuote ? "Valid-until date cannot be before the quotation date." : "Due date cannot be before the invoice date.");
  if (!Array.isArray(input.items) || input.items.length < 1 || input.items.length > 30) throw new Error("Enter between 1 and 30 document items.");
  const items = input.items.map((item, i) => {
    const label = "Item " + (i + 1);
    const description = boundedText(item.description, label + " description", 240, true);
    const quantity = fixed(item.quantity, 3, label + " quantity", 5);
    if (quantity === 0n) throw new Error(label + " quantity must be greater than zero.");
    const price = fixed(item.price, digits, label + " unit price", 6);
    return { description, quantity: String(item.quantity).trim(), price, amount: rounded(quantity * price,1000n) };
  });
  const subtotal = items.reduce((sum, row) => sum + row.amount, 0n);
  const discountRate = percent(input.discount,"Discount");
  const taxRate = percent(input.tax,"Tax");
  const discount = rounded(subtotal * discountRate,10000n);
  const tax = rounded((subtotal - discount) * taxRate,10000n);
  const total = subtotal - discount + tax;
  const paid = fixed(input.paid, digits,"Amount already paid",14,true);
  if (isQuote && paid !== 0n) throw new Error("A quotation cannot record payments.");
  if (paid > total) throw new Error("Amount already paid cannot exceed the invoice total.");
  return { documentType, seller, customer, number, date, due, currency, items, subtotal, discount, tax, total, paid, balance: total-paid,
    discountRate: Number(discountRate)/100, taxRate: Number(taxRate)/100,
    sellerDetails: boundedText(input.sellerDetails,"seller contact details",300),
    customerDetails: boundedText(input.customerDetails,"customer contact details",300),
    notes: boundedText(input.notes,isQuote?"quotation terms":"payment notes",650) };
}
// Draft transfer is explicit and stays in the browser. Never carry quote dates,
 // numbers, terms or payments forward as if they were an issued invoice.
export function convertQuotationDraft(input) {
  if (input.documentType !== "quote") throw new Error("Start with a quotation.");
  calculateInvoice(input);
  return { ...input, documentType: "invoice", number: "", date: "", due: "", notes: "", paid: "", items: input.items.map(item=>({...item})) };
}
export function billableHoursQuantity(minutes) {
  if (!Number.isInteger(minutes) || minutes <= 0 || minutes > 7*1440) throw new Error("Enter a positive, valid weekly time total.");
  return (minutes/60).toFixed(3);
}
export function calculateTip(input) {
  const digits = moneyDigits(input.currency);
  const bill = fixed(input.bill,digits,"Bill amount");
  const base = String(input.base ?? "").trim() ? fixed(input.base,digits,"Tip base") : bill;
  if (base > bill) throw new Error("Tip base cannot exceed the bill amount.");
  const rate = percent(input.rate,"Tip percentage");
  if (!/^\d{1,3}$/.test(String(input.people)) || Number(input.people)<1 || Number(input.people)>100) throw new Error("Enter between 1 and 100 people.");
  const count = BigInt(input.people), tip = rounded(base*rate,10000n), total = bill+tip;
  return {currency:input.currency,bill,base,tip,total,lower:total/count,higher:total/count+1n,higherCount:Number(total%count),people:Number(count)};
}
function timeMinutes(value, label) {
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(value ?? "")) throw new Error("Enter a valid " + label + ".");
  const [h,m] = value.split(":").map(Number); return 60*h+m;
}
export function calculateHours(rows) {
  if (!Array.isArray(rows) || rows.length !== 7) throw new Error("Enter one week of work hours.");
  const shifts = rows.map((row,i) => {
    const day=weekdays[i];
    if (!row.start && !row.end && !row.overnight && (!row.breakMinutes || /^0+$/.test(row.breakMinutes))) return {day,start:"",end:"",overnight:false,breakMinutes:0,minutes:0,entered:false};
    const start = timeMinutes(row.start,day+" start time"), end = timeMinutes(row.end,day+" end time");
    if (row.overnight ? end > start : end < start) throw new Error(day + ": check Overnight only if the shift ends the next day (maximum 24 hours).");
    const gross = end-start+(row.overnight?1440:0);
    const raw=String(row.breakMinutes ?? "").trim();
    if (raw && !/^\d{1,4}$/.test(raw)) throw new Error(day + ": break must be a whole number of minutes.");
    const breaks=Number(raw || 0);
    if (breaks>gross) throw new Error(day + ": break cannot be longer than the shift.");
    return {day,start:row.start,end:row.end,overnight:!!row.overnight,breakMinutes:breaks,minutes:gross-breaks,entered:true};
  });
  if (!shifts.some(row=>row.entered)) throw new Error("Enter at least one shift.");
  return {shifts,total:shifts.reduce((sum,row)=>sum+row.minutes,0)};
}
export const hoursLabel = minutes => Math.floor(minutes/60) + " h " + String(minutes%60).padStart(2,"0") + " min";
export const decimalHours = minutes => (minutes/60).toFixed(2);
export function timesheetCSV(result) {
  return ["Day,Start,End,Overnight,Break minutes,Worked minutes,Decimal hours",
    ...result.shifts.filter(r=>r.entered).map(r=>[r.day,r.start,r.end,r.overnight?"Yes":"No",r.breakMinutes,r.minutes,decimalHours(r.minutes)].join(",")),
    ["Total","","","","",result.total,decimalHours(result.total)].join(",")].join("\r\n")+"\r\n";
}
