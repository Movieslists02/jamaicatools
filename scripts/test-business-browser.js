import { chromium } from "playwright";
import { createServer } from "node:http";
import { readFile,stat } from "node:fs/promises";
import { resolve,extname } from "node:path";
import assert from "node:assert/strict";
import { PDFDocument } from "pdf-lib";
const root=resolve("dist"),types={".html":"text/html",".js":"text/javascript",".mjs":"text/javascript",".css":"text/css",".svg":"image/svg+xml",".png":"image/png"};
const server=createServer(async(req,res)=>{
 try{
  const p=decodeURIComponent(new URL(req.url,"http://localhost").pathname);let file=resolve(root,"."+p);
  if(!file.startsWith(root+"/")&&file!==root)throw new Error("invalid");
  if(p==="/")file=root+"/index.html";else if(!(await stat(file).catch(()=>null))?.isFile())file+=".html";
  res.writeHead(200,{"Content-Type":types[extname(file)]||"application/octet-stream"});res.end(await readFile(file));
 }catch{res.writeHead(404);res.end();}
});
await new Promise(r=>server.listen(0,"127.0.0.1",r));
const origin="http://127.0.0.1:"+server.address().port;
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,args:["--no-sandbox","--disable-dev-shm-usage","--disable-gpu",...(process.env.CHROMIUM_EXECUTABLE?["--single-process"]:[])]});
try {
 const context=await browser.newContext({viewport:{width:390,height:844},acceptDownloads:true,serviceWorkers:"block"});
 const blocked=[];await context.route("**/*",route=>{const url=route.request().url();if(url.startsWith(origin))return route.continue();blocked.push(url);return route.abort();});
 const page=await context.newPage(),errors=[];page.on("pageerror",err=>errors.push(err.message));page.setDefaultTimeout(15000);
 await page.goto(origin);await page.getByRole("button",{name:"Reject Optional"}).click();
 const fill=(label,value)=>page.getByLabel(label,{exact:true}).fill(value);
 const click=name=>page.getByRole("button",{name,exact:true}).click();
 async function result(id,text){const el=page.getByTestId(id);await el.waitFor();assert.equal(await el.textContent(),text);}
 async function noOverflow(){assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1),"horizontal overflow");}
 async function open(slug){const res=await page.goto(origin+"/tools/"+slug);assert.equal(res.status(),200);await page.getByRole("heading",{level:1}).waitFor();await page.waitForTimeout(400);assert.equal(await page.locator("link[rel=canonical]").getAttribute("href"),"https://jamaicatools.com/tools/"+slug);await noOverflow();}
 async function download(button,filename){const pending=page.waitForEvent("download");await click(button);const file=await pending;assert.equal(file.suggestedFilename(),filename);return readFile(await file.path());}
 await open("invoice-generator");
 await fill("Invoice number","INV-001");await fill("Invoice date","2027-01-01");await fill("Due date (optional)","2027-01-15");await fill("Your business / seller name","Sample Studio");await fill("Customer / bill to","Example Client");await fill("Item 1 description","Design");await fill("Item 1 quantity","8.5");await fill("Item 1 unit price","40");
 await click("+ Add item");await fill("Item 2 description","Illustration");await fill("Item 2 unit price","60");await fill("Tax (%) (optional)","5");await fill("Discount (%) (optional)","10");await fill("Amount already paid (optional)","100");await fill("Payment instructions / notes (optional)","Please pay by the agreed due date.");
 await click("Calculate invoice");await result("invoice-balance","USD 278.00");await result("invoice-total","USD 378.00");await noOverflow();
 const bytes=await download("Download invoice PDF","invoice-INV-001.pdf");assert.equal(bytes.subarray(0,5).toString(),"%PDF-");assert.equal((await PDFDocument.load(bytes)).getPageCount(),1);
 await fill("Customer / bill to","Café — 東京 🌴");assert.equal(await page.getByTestId("invoice-total").count(),0);await click("Calculate invoice");const unicode=await download("Download invoice PDF","invoice-INV-001.pdf");assert.equal((await PDFDocument.load(unicode)).getPageCount(),1);
 await fill("Item 1 unit price","0.001");await click("Calculate invoice");await page.getByRole("alert").filter({hasText:"decimal places"}).waitFor();assert.equal(await page.getByTestId("invoice-total").count(),0);
 await click("Remove item 2");assert.equal(await page.getByLabel("Item 2 description").count(),0);
 await click("Clear invoice");assert.equal(await page.getByLabel("Invoice number").inputValue(),"");console.log("PASS invoice exact totals, PDF bytes, Unicode rendering path, invalid inputs and reset");
 await open("work-hours-calculator");
 await fill("Monday start","09:00");await fill("Monday end","17:00");await fill("Monday unpaid break (minutes)","30");
 await fill("Tuesday start","09:00");await fill("Tuesday end","17:15");await fill("Tuesday unpaid break (minutes)","45");
 await fill("Friday start","22:00");await fill("Friday end","06:00");await fill("Friday unpaid break (minutes)","30");
 await click("Calculate work hours");await page.getByRole("alert").filter({hasText:"Overnight"}).waitFor();await page.getByLabel("Friday overnight",{exact:true}).check();
 await click("Calculate work hours");await result("hours-total","22 h 30 min");await result("hours-decimal","22.50");await noOverflow();
 const csv=(await download("Download timesheet CSV","jamaicatools-timesheet.csv")).toString();assert.ok(csv.includes("Friday,22:00,06:00,Yes,30,450,7.50"));assert.ok(csv.includes("Total,,,,,1350,22.50"));
 await click("Clear week");assert.equal(await page.getByTestId("hours-total").count(),0);console.log("PASS timesheet overnight validation, exact hours and CSV export");
 await open("tip-calculator");await fill("Bill amount","100.06");await fill("Tip base (optional, before tax)","90");await fill("Number of people","3");await click("15%");await click("Calculate tip and split");await result("tip-amount","USD 13.50");await result("tip-total","USD 113.56");await result("tip-split","1 × USD 37.86 + 2 × USD 37.85");await noOverflow();
 await page.getByLabel("Currency",{exact:true}).selectOption("JPY");await fill("Bill amount","101");await fill("Tip base (optional, before tax)","");await click("10%");await click("Calculate tip and split");await result("tip-total","JPY 111");await result("tip-split","3 × JPY 37");console.log("PASS tip base, exact allocation and zero-decimal currency");
 await page.setViewportSize({width:1280,height:900});for(const slug of ["invoice-generator","work-hours-calculator","tip-calculator"])await open(slug);
 assert.deepEqual(errors,[]);assert.ok(blocked.every(url=>url.startsWith("https://pagead2.googlesyndication.com/")||url.startsWith("https://www.googletagmanager.com/")),JSON.stringify(blocked));
 console.log("PASS responsive pages, no uncaught errors or external tool processing requests");
}finally{await browser.close().catch(()=>{});server.close();}
