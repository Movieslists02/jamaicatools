import { chromium } from "playwright";
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { resolve, extname } from "node:path";
import assert from "node:assert/strict";
import jsQR from "jsqr";
import { everydaySlugs, everydayHomepageSlugs } from "../src/data/toolAvailability.js";
const root=resolve("dist"),types={".html":"text/html",".js":"text/javascript",".mjs":"text/javascript",".css":"text/css",".svg":"image/svg+xml",".xml":"application/xml",".txt":"text/plain",".png":"image/png"};
const server=createServer(async(req,res)=>{
 try{
  const p=decodeURIComponent(new URL(req.url,"http://localhost").pathname);let file=resolve(root,"."+p);
  if(!file.startsWith(root+"/")&&file!==root)throw new Error("invalid");
  if(p==="/")file=root+"/index.html";else if(!(await stat(file).catch(()=>null))?.isFile())file+=".html";
  const bytes=await readFile(file);res.writeHead(200,{"Content-Type":types[extname(file)]||"application/octet-stream"});res.end(bytes);
 }catch{res.writeHead(404);res.end();}
});
await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
const origin=`http://127.0.0.1:${server.address().port}`;
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,args:["--no-sandbox","--disable-dev-shm-usage","--disable-gpu",...(process.env.CHROMIUM_EXECUTABLE?["--single-process"]:[])]});
try{
 const context=await browser.newContext({viewport:{width:390,height:844},acceptDownloads:true,serviceWorkers:"block"});
 const blocked=[];await context.route("**/*",r=>{const url=r.request().url();if(url.startsWith(origin))return r.continue();blocked.push(url);return r.abort();});
 const page=await context.newPage(),errors=[];page.on("pageerror",e=>errors.push(e.message));page.setDefaultTimeout(12000);
 await page.goto(origin);await page.getByRole("button",{name:"Reject Optional"}).click();
 for(const slug of everydayHomepageSlugs)assert.ok(await page.locator(`a[href="/tools/${slug}"]`).count(),slug);
 await page.goto(origin+"/tools?category=Everyday%20Tools");await page.getByText(new RegExp(everydaySlugs.length+" tools found","i")).waitFor();for(const slug of everydaySlugs)assert.ok(await page.locator(`a[href="/tools/${slug}"]`).count(),slug);console.log("PASS homepage and category discovery");
 const open=async slug=>{const response=await page.goto(origin+"/tools/"+slug);assert.equal(response.status(),200);await page.getByRole("heading",{level:1}).waitFor();await page.waitForTimeout(400);assert.equal(await page.locator("link[rel=canonical]").count(),1);assert.equal(await page.locator("link[rel=canonical]").getAttribute("href"),"https://jamaicatools.com/tools/"+slug);assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1),"overflow: "+slug);};
 const fill=async(label,value)=>page.getByLabel(label,{exact:true}).fill(value);
 const click=async(name)=>page.getByRole("button",{name,exact:true}).click();
 const select=async(label,value)=>page.getByLabel(label,{exact:true}).selectOption(value);
 const result=async(id,value)=>{await page.getByTestId(id).waitFor();assert.equal(await page.getByTestId(id).textContent(),value);};
 await open("word-counter");await fill("Enter or paste your text","Hello world.\n\nGood day!");assert.equal(await page.locator("dt").filter({hasText:/^Words$/}).locator("..").locator("dd").textContent(),"4");assert.equal(await page.locator("dt").filter({hasText:/^Paragraphs$/}).locator("..").locator("dd").textContent(),"2");await click("Clear text");assert.equal(await page.getByLabel("Enter or paste your text").inputValue(),"");console.log("PASS word counter");
 await open("percentage-calculator");await fill("Percentage (%)","15");await fill("Number","80");await click("Calculate percentage");await result("percentage-result","12");await select("Calculation","change");await fill("Original value (positive)","80");await fill("New value","100");await click("Calculate percentage");await result("percentage-result","25%");await select("Calculation","share");await fill("Part","5");await fill("Whole","0");await click("Calculate percentage");await page.getByRole("alert").filter({hasText:"The whole cannot be zero."}).waitFor();console.log("PASS percentage calculations and validation");
 await open("age-calculator");await fill("Date of birth","2000-02-29");await fill("Calculate age on","2023-02-28");await click("Calculate age");await result("date-difference-result","23 years, 0 months, 0 days");await fill("Calculate age on","1999-01-01");await click("Calculate age");await page.getByRole("alert").filter({hasText:"ending date must not precede"}).waitFor();console.log("PASS calendar age and invalid date range");
 await open("date-calculator");await fill("Starting date","2026-06-01");await fill("Ending date","2026-06-15");await click("Calculate date");await result("date-difference-result","0 years, 0 months, 14 days");await page.getByText("Including both the starting and ending dates: 15 days").waitFor();await select("Calculation","shift");await fill("Starting date","2026-01-31");await fill("Amount (negative to subtract)","1");await select("Unit","months");await click("Calculate date");await result("shift-date-result","2026-02-28");console.log("PASS calendar date differences and shifts");
 await open("unit-converter");await fill("Value to convert","1");await select("From","Miles (mi)");await select("To","Kilometres (km)");await click("Convert units");await result("unit-result","1.609344 Kilometres (km)");await select("Measurement type","Temperature");await fill("Value to convert","100");await click("Convert units");await result("unit-result","212 Fahrenheit (°F)");console.log("PASS length and temperature conversion");
 await open("random-number-generator");await fill("Minimum (included)","3");await fill("Maximum (included)","7");await fill("How many numbers?","5");await click("Generate numbers");await page.getByTestId("random-result").waitFor();assert.deepEqual((await page.getByTestId("random-result").textContent()).split(", ").map(Number).sort((a,b)=>a-b),[3,4,5,6,7]);await fill("How many numbers?","6");await click("Generate numbers");await page.getByRole("alert").filter({hasText:"not enough distinct integers"}).waitFor();console.log("PASS random selection and range validation");
 await open("qr-code-generator");
 async function scan(content,size){
  await fill("Link or text",content);await select("PNG image size",String(size));await click("Generate QR code");
  const img=page.getByRole("img",{name:"Generated QR code"});await img.waitFor();
  const decoded=await img.evaluate(async el=>{await el.decode();const canvas=document.createElement("canvas");canvas.width=el.naturalWidth;canvas.height=el.naturalHeight;const ctx=canvas.getContext("2d");ctx.drawImage(el,0,0);return {width:canvas.width,height:canvas.height,pixels:Array.from(ctx.getImageData(0,0,canvas.width,canvas.height).data)};});
  assert.equal(decoded.width,size);assert.equal(decoded.height,size);assert.equal(jsQR(Uint8ClampedArray.from(decoded.pixels),size,size)?.data,content);
  const event=page.waitForEvent("download");await page.getByRole("link",{name:"Download PNG"}).click();assert.equal((await event).suggestedFilename(),"jamaicatools-qr-code.png");
 }
 await scan("https://jamaicatools.com/tools",320);await scan("Café 🌴 — 日本語",512);await fill("Link or text","🌴".repeat(300));await click("Generate QR code");await page.getByRole("alert").filter({hasText:"1,000 UTF-8 bytes"}).waitFor();console.log("PASS QR decoded URL and Unicode text, PNG download, byte-limit validation");
 await page.setViewportSize({width:1280,height:900});await open("qr-code-generator");await scan("https://example.com",320);assert.deepEqual(errors,[]);assert.ok(blocked.every(url=>url.startsWith("https://pagead2.googlesyndication.com/")||url.startsWith("https://www.googletagmanager.com/")),JSON.stringify(blocked));console.log("PASS mobile and desktop, no uncaught errors or third-party processing requests");
}finally{await browser.close().catch(()=>{});server.close();}
