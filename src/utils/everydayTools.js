export function parseNumber(value) {
  if (value === null || value === undefined || (typeof value === "string" && !value.trim())) throw new Error("Enter a number in each field.");
  const n = Number(value);
  if (!Number.isFinite(n)) throw new Error("Enter a finite number.");
  return n;
}
export function calculatePercentage(mode, first, second) {
  const a = parseNumber(first), b = parseNumber(second);
  let value, unit = "";
  switch (mode) {
    case "of": value = (a / 100) * b; break;
    case "share":
      if (b === 0) throw new Error("The whole cannot be zero.");
      value = (a / b) * 100; unit = "%"; break;
    case "change":
      if (a <= 0) throw new Error("Percentage change requires a positive original value.");
      value = ((b - a) / a) * 100; unit = "%"; break;
    case "increase": value = a * (1 + b / 100); break;
    case "decrease": value = a * (1 - b / 100); break;
    default: throw new Error("Choose a calculation.");
  }
  if (!Number.isFinite(value)) throw new Error("Result is outside the supported numeric range.");
  return { value, unit };
}
export function analyzeText(text) {
  let words = 0, sentences = 0;
  if (typeof Intl.Segmenter === "function") {
    for (const segment of new Intl.Segmenter(undefined, { granularity: "word" }).segment(text)) if (segment.isWordLike) words++;
    for (const segment of new Intl.Segmenter(undefined, { granularity: "sentence" }).segment(text)) if (segment.segment.trim()) sentences++;
  } else {
    words = (text.match(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu) || []).length;
    sentences = text.split(/[.!?。！？]+/u).filter(part => part.trim()).length;
  }
  return {
    words, chars: Array.from(text).length, nonSpace: Array.from(text.replace(/\s/gu, "")).length, sentences,
    paragraphs: text.trim() ? text.trim().split(/\r?\n[\t ]*\r?\n+/u).filter(part => part.trim()).length : 0,
    readingMinutes: words / 200, speakingMinutes: words / 130,
  };
}
const DAY = 86400000;
function createUTCDate(year, monthIndex, day) {
  const date = new Date(0); date.setUTCHours(0,0,0,0); date.setUTCFullYear(year,monthIndex,day); return date;
}
export function parseCalendarDate(value) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value || "");
  if (!m) throw new Error("Choose a valid date.");
  const [y, month, d] = m.slice(1).map(Number), date = createUTCDate(y,month-1,d);
  if (y < 1 || date.getUTCFullYear() !== y || date.getUTCMonth() !== month-1 || date.getUTCDate() !== d) throw new Error("Choose a valid calendar date.");
  return date;
}
function shiftMonths(date, amount) {
  const target = createUTCDate(date.getUTCFullYear(),date.getUTCMonth()+amount,1);
  const last = createUTCDate(target.getUTCFullYear(),target.getUTCMonth()+1,0);
  target.setUTCDate(Math.min(date.getUTCDate(),last.getUTCDate())); return target;
}
export function calendarDifference(startValue,endValue) {
  const start = parseCalendarDate(startValue), end = parseCalendarDate(endValue);
  if (end < start) throw new Error("The ending date must not precede the starting date.");
  let totalMonths = (end.getUTCFullYear()-start.getUTCFullYear())*12+end.getUTCMonth()-start.getUTCMonth();
  if (shiftMonths(start,totalMonths)>end) totalMonths--;
  const anchor = shiftMonths(start,totalMonths), totalDays = (end-start)/DAY;
  return {years:Math.floor(totalMonths/12), months:totalMonths%12, days:(end-anchor)/DAY, totalDays,weeks:Math.floor(totalDays/7),remainingDays:totalDays%7};
}
export function shiftCalendarDate(value,amountValue,unit) {
  const start=parseCalendarDate(value),amount=parseNumber(amountValue);
  if(!Number.isSafeInteger(amount)||Math.abs(amount)>1000000) throw new Error("Enter a whole number between −1,000,000 and 1,000,000.");
  let end;
  if(unit==="days"||unit==="weeks") end=new Date(start.getTime()+amount*(unit==="weeks"?7:1)*DAY);
  else if(unit==="months"||unit==="years") end=shiftMonths(start,amount*(unit==="years"?12:1));
  else throw new Error("Choose a date unit.");
  if(!Number.isFinite(end.getTime())||end.getUTCFullYear()<1||end.getUTCFullYear()>9999) throw new Error("The resulting date must fall between years 0001 and 9999.");
  return end.toISOString().slice(0,10);
}
export const unitGroups = {
 Length: {"Metres (m)":1,"Kilometres (km)":1000,"Centimetres (cm)":0.01,"Millimetres (mm)":0.001,"Inches (in)":0.0254,"Feet (ft)":0.3048,"Yards (yd)":0.9144,"Miles (mi)":1609.344},
 Mass: {"Kilograms (kg)":1,"Grams (g)":0.001,"Milligrams (mg)":0.000001,"Metric tonnes (t)":1000,"Pounds (lb)":0.45359237,"Ounces (oz)":0.028349523125,"Stone (st)":6.35029318},
 Volume: {"Litres (L)":1,"Millilitres (mL)":0.001,"US gallons":3.785411784,"Imperial gallons":4.54609,"US fluid ounces":0.0295735295625,"Imperial fluid ounces":0.0284130625,"Cubic metres (m³)":1000},
 Area: {"Square metres (m²)":1,"Square kilometres (km²)":1e6,"Square feet (ft²)":0.09290304,"Square yards (yd²)":0.83612736,"Hectares (ha)":10000,"Acres":4046.8564224},
 Speed: {"Metres per second (m/s)":1,"Kilometres per hour (km/h)":1/3.6,"Miles per hour (mph)":0.44704,"Knots":1852/3600},
 Temperature: {"Celsius (°C)":null,"Fahrenheit (°F)":null,"Kelvin (K)":null},
 "Digital storage": {"Bytes (B)":1,"Kilobytes (kB)":1000,"Megabytes (MB)":1e6,"Gigabytes (GB)":1e9,"Kibibytes (KiB)":1024,"Mebibytes (MiB)":1048576,"Gibibytes (GiB)":1073741824},
};
export function convertUnit(group,from,to,input) {
 const value=parseNumber(input),units=unitGroups[group];
 if(!Object.hasOwn(unitGroups,group)||!Object.hasOwn(units,from)||!Object.hasOwn(units,to))throw new Error("Choose valid units.");
 let result;
 if(group==="Temperature"){
   const kelvin=from==="Kelvin (K)"?value:from==="Fahrenheit (°F)"?(value-32)*5/9+273.15:value+273.15;
   if(kelvin < -1e-9)throw new Error("Temperature cannot be below absolute zero.");
   const k=Math.max(0,kelvin);result=to==="Kelvin (K)"?k:to==="Fahrenheit (°F)"?(k-273.15)*9/5+32:k-273.15;
 }else{
   if(value<0&&group!=="Speed"&&group!=="Length")throw new Error("Use a non-negative quantity.");
   result=value*(units[from]/units[to]);
 }
 if(!Number.isFinite(result))throw new Error("Result is outside the supported numeric range.");
 return result;
}
function uniformBelow(size,rng){
 const limit=Math.floor(0x100000000/size)*size,word=new Uint32Array(1);
 do{rng.getRandomValues(word);}while(word[0]>=limit);
 return word[0]%size;
}
export function generateRandomIntegers(minValue,maxValue,countValue,unique,rng=globalThis.crypto){
 const min=parseNumber(minValue),max=parseNumber(maxValue),count=parseNumber(countValue);
 if(![min,max,count].every(Number.isSafeInteger)||min < -1e9||max>1e9||min>max)throw new Error("Enter whole numbers in ascending order between −1,000,000,000 and 1,000,000,000.");
 if(count<1||count>1000)throw new Error("Choose between 1 and 1,000 numbers.");
 const size=max-min+1;
 if(unique&&count>size)throw new Error("There are not enough distinct integers in this range.");
 if(!rng?.getRandomValues)throw new Error("Secure browser randomness is unavailable.");
 const numbers=[],remap=new Map();
 for(let i=0;i<count;i++){
   if(!unique)numbers.push(min+uniformBelow(size,rng));
   else{
     const remaining=size-i,index=uniformBelow(remaining,rng);
     numbers.push(min+(remap.get(index)??index));remap.set(index,remap.get(remaining-1)??remaining-1);remap.delete(remaining-1);
   }
 }
 return numbers;
}
