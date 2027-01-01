import { describe, expect, it } from "vitest";
import { analyzeText, calculatePercentage as pct, calendarDifference as diff, shiftCalendarDate as shift, parseCalendarDate, convertUnit as convert, generateRandomIntegers as random } from "../everydayTools";
import tools from "../../data/tools";
import { everydaySlugs } from "../../data/toolAvailability";
import { getToolContent } from "../../data/toolContent";
describe("word and character counter",()=>{
 it("counts empty input",()=>expect(analyzeText("")).toMatchObject({words:0,chars:0,nonSpace:0,sentences:0,paragraphs:0}));
 it("counts sentences, words and paragraphs",()=>expect(analyzeText("Hello world.\n\nGood day!")).toMatchObject({words:4,chars:23,nonSpace:19,sentences:2,paragraphs:2}));
 it("counts Unicode code points",()=>expect(analyzeText("café 🌴")).toMatchObject({words:1,chars:6,nonSpace:5}));
 it("segments non-Latin text",()=>expect(analyzeText("こんにちは世界。").words).toBeGreaterThan(0));
 it("uses separate reading and speaking rates",()=>expect(analyzeText("word ".repeat(260))).toMatchObject({words:260,readingMinutes:1.3,speakingMinutes:2}));
});
describe("percentages",()=>{
 it.each([["of",15,80,12,""],["share",25,200,12.5,"%"],["change",80,100,25,"%"],["change",100,80,-20,"%"],["increase",80,25,100,""],["decrease",80,15,68,""],["of",0,100,0,""]])("%s: %s, %s",(mode,a,b,value,unit)=>expect(pct(mode,a,b)).toEqual({value,unit}));
 it("rejects zero denominator and nonpositive baseline",()=>{expect(()=>pct("share",1,0)).toThrow();expect(()=>pct("change",-1,2)).toThrow();});
 it("rejects missing, nonfinite and overflowing values",()=>{expect(()=>pct("of","",1)).toThrow();expect(()=>pct("of",Infinity,1)).toThrow();expect(()=>pct("increase",1e308,1e308)).toThrow();});
});
describe("calendar calculations",()=>{
 it("reports exact calendar age",()=>expect(diff("2000-06-15","2026-12-30")).toMatchObject({years:26,months:6,days:15}));
 it("handles leap birthdays under stated convention",()=>expect(diff("2000-02-29","2023-02-28")).toMatchObject({years:23,months:0,days:0}));
 it("handles equal dates",()=>expect(diff("2026-12-30","2026-12-30")).toMatchObject({years:0,months:0,days:0,totalDays:0}));
 it("uses calendar days across DST",()=>expect(diff("2026-03-07","2026-03-09").totalDays).toBe(2));
 it("counts leap days",()=>expect(diff("2024-02-28","2024-03-01").totalDays).toBe(2));
 it("works for years below 100",()=>expect(diff("0001-01-01","0002-01-01").years).toBe(1));
 it("rejects malformed dates and reversed ranges",()=>{expect(()=>parseCalendarDate("2025-02-29")).toThrow();expect(()=>parseCalendarDate("0000-01-01")).toThrow();expect(()=>diff("2026-01-01","2025-12-31")).toThrow();});
 it.each([["2026-01-31",1,"months","2026-02-28"],["2024-01-31",1,"months","2024-02-29"],["2024-02-29",1,"years","2025-02-28"],["2026-06-01",14,"days","2026-06-15"],["2026-06-01",-1,"weeks","2026-05-25"]])("shifts %s by %s %s",(date,n,unit,result)=>expect(shift(date,n,unit)).toBe(result));
 it("rejects fractional shifts and out-of-range dates",()=>{expect(()=>shift("2026-01-01",1.5,"days")).toThrow();expect(()=>shift("9999-12-31",1,"days")).toThrow();});
});
describe("unit conversions",()=>{
 it.each([["Length","Inches (in)","Centimetres (cm)",1,2.54],["Length","Miles (mi)","Kilometres (km)",1,1.609344],["Mass","Pounds (lb)","Kilograms (kg)",1,0.45359237],["Volume","US gallons","Litres (L)",1,3.785411784],["Volume","Imperial gallons","Litres (L)",1,4.54609],["Area","Acres","Square metres (m²)",1,4046.8564224],["Speed","Miles per hour (mph)","Kilometres per hour (km/h)",1,1.609344],["Temperature","Celsius (°C)","Fahrenheit (°F)",100,212],["Temperature","Fahrenheit (°F)","Celsius (°C)",32,0],["Temperature","Kelvin (K)","Celsius (°C)",0,-273.15],["Digital storage","Mebibytes (MiB)","Bytes (B)",1,1048576],["Digital storage","Megabytes (MB)","Bytes (B)",1,1000000]])("converts %s: %s to %s",(group,from,to,value,expected)=>expect(convert(group,from,to,value)).toBeCloseTo(expected,8));
 it("rejects impossible or incompatible measurements",()=>{expect(()=>convert("Temperature","Kelvin (K)","Celsius (°C)",-1)).toThrow();expect(()=>convert("Volume","Litres (L)","Kilograms (kg)",1)).toThrow();expect(()=>convert("Mass","Grams (g)","Kilograms (kg)",-5)).toThrow();});
});
describe("random integers",()=>{
 it("draws an entire unique range exactly once",()=>expect(random(-3,3,7,true).sort((a,b)=>a-b)).toEqual([-3,-2,-1,0,1,2,3]));
 it("allows duplicates within single-value range",()=>expect(random(4,4,3,false)).toEqual([4,4,4]));
 it("keeps draws within a large inclusive range",()=>{const result=random(-1e9,1e9,1000,true);expect(new Set(result).size).toBe(1000);expect(result.every(n=>Number.isInteger(n)&&n>=-1e9&&n<=1e9)).toBe(true);});
 it("rejects biased tail of random range",()=>{const values=[0xffffffff,0],rng={getRandomValues(a){a[0]=values.shift();}};expect(random(10,12,1,false,rng)).toEqual([10]);expect(values).toHaveLength(0);});
 it("accepts inclusive maximum",()=>expect(random(1,3,1,false,{getRandomValues(a){a[0]=2;}})).toEqual([3]));
 it("rejects invalid ranges, excess unique counts and fractions",()=>{expect(()=>random(10,1,1,true)).toThrow();expect(()=>random(1,2,3,true)).toThrow();expect(()=>random(1,2,1.5,false)).toThrow();});
});
describe("publishing metadata",()=>{
 it("registers seven tools with guides and valid related links",()=>{
  expect(everydaySlugs).toHaveLength(7);
  for(const slug of everydaySlugs){const tool=tools.find(t=>t.slug===slug),content=getToolContent(slug);expect(tool?.category).toBe("Everyday Tools");expect(tool.relatedTools.every(related=>tools.some(t=>t.slug===related))).toBe(true);expect(content.sections.length).toBeGreaterThanOrEqual(3);expect(content.example.paragraphs.length).toBeGreaterThan(0);expect(content.faqs.length).toBeGreaterThanOrEqual(3);}
  expect(new Set(everydaySlugs.map(slug=>getToolContent(slug).intro)).size).toBe(7);
 });
});
