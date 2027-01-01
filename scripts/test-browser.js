import { chromium } from "playwright";
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { resolve, extname } from "node:path";
import assert from "node:assert/strict";
import { PDFDocument, StandardFonts } from "pdf-lib";
import { imageSlugs,pdfSlugs } from "../src/data/toolAvailability.js";

const root=resolve("dist"), types={".html":"text/html",".js":"text/javascript",".mjs":"text/javascript",".css":"text/css",".svg":"image/svg+xml",".xml":"application/xml",".txt":"text/plain",".png":"image/png"};
const server=createServer(async(req,res)=>{
  try{
    const p=decodeURIComponent(new URL(req.url,"http://localhost").pathname);
    let file=resolve(root,"."+p);if(!file.startsWith(root+"/")&&file!==root)throw new Error("invalid");
    let status=200;
    if(p==="/")file=root+"/index.html";
    else if(!(await stat(file).catch(()=>null))?.isFile()) {const candidate=file+".html";if((await stat(candidate).catch(()=>null))?.isFile())file=candidate;else {file=root+"/404.html";status=404;}}
    res.writeHead(status,{"Content-Type":types[extname(file)]||"application/octet-stream"});res.end(await readFile(file));
  }catch{res.writeHead(500);res.end();}
});
await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
const origin=`http://127.0.0.1:${server.address().port}`;
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,args:["--no-sandbox","--disable-dev-shm-usage","--disable-gpu",...(process.env.CHROMIUM_EXECUTABLE?["--single-process"]:[])]});
try {
  const context=await browser.newContext({viewport:{width:390,height:844},acceptDownloads:true});
  await context.route("**/*",route=>route.request().url().startsWith(origin)?route.continue():route.abort());
  const page=await context.newPage();
  const errors=[];page.on("pageerror",e=>errors.push(e.message));
  page.setDefaultTimeout(12000);
  await page.goto(origin);
  await page.getByRole("button",{name:"Reject Optional"}).click();
  const png=Buffer.from(await page.evaluate(()=>{const c=document.createElement("canvas");c.width=800;c.height=600;const ctx=c.getContext("2d");const data=ctx.createImageData(800,600);let seed=123;for(let i=0;i<data.data.length;i+=4){seed=(Math.imul(seed,1664525)+1013904223)>>>0;data.data[i]=seed>>>24;data.data[i+1]=seed>>>16;data.data[i+2]=seed>>>8;data.data[i+3]=255;}ctx.putImageData(data,0,0);return c.toDataURL("image/png").split(",")[1];}),"base64");
  const doc=await PDFDocument.create(),font=await doc.embedFont(StandardFonts.Helvetica);
  for(let i=1;i<=3;i++){const p=doc.addPage([300+i*20,250]);p.drawText("Sample page "+i,{x:20,y:150,font,size:18});}
  const pdf=Buffer.from(await doc.save());
  const large=await PDFDocument.create();
  const embedded=await large.embedPng(png);const big=large.addPage([400,300]);big.drawImage(embedded,{x:0,y:0,width:400,height:300});
  const bigPDF=Buffer.from(await large.save({useObjectStreams:false}));
  const image={name:"sample.png",mimeType:"image/png",buffer:png}, inputPDF={name:"sample.pdf",mimeType:"application/pdf",buffer:pdf};
  async function open(slug) {const res=await page.goto(origin+"/tools/"+slug);assert.equal(res.status(),200);await page.getByRole("heading",{level:1}).waitFor();await page.locator('#utility-files').waitFor();await page.waitForTimeout(250);const cookie=page.getByRole("button",{name:/reject|necessary only/i}).first();if(await cookie.isVisible())await cookie.click();}
  for(const slug of process.env.ONLY_CALCULATORS ? [] : process.env.ONLY_TOOL?[process.env.ONLY_TOOL]:[...imageSlugs,...pdfSlugs]) {
    await open(slug);
    const isImage=imageSlugs.includes(slug), files=slug==="merge-pdf"?[inputPDF,{...inputPDF,name:"second.pdf"}]:slug==="images-to-pdf"?[image,{...image,name:"second.png"}]:slug==="compress-pdf"?[{...inputPDF,buffer:bigPDF}]:[isImage?image:inputPDF];
    await page.locator("#utility-files").setInputFiles(files);
    if(slug==="image-resizer")await page.getByLabel("Width (pixels)",{exact:true}).fill("400");
    if(slug==="crop-image"){await page.getByLabel("Width (pixels)",{exact:true}).fill("200");await page.getByLabel("Height (pixels)",{exact:true}).fill("150");}
    if(slug.includes("watermark")||slug==="sign-pdf")await page.getByLabel("Text",{exact:true}).fill("JamaicaTools example");
    if(slug==="extract-pdf-pages")await page.getByLabel("Pages",{exact:true}).fill("3,1");
    await page.getByRole("button",{name:/^Process file/}).click();
    const download=page.locator("a[download]").first();try { await download.waitFor({timeout:15000}); } catch(e) {console.error(slug, await page.getByRole("alert").allTextContents(), errors);throw e;}
    const bytes=Buffer.from(await download.evaluate(async el=>Array.from(new Uint8Array(await (await fetch(el.href)).arrayBuffer()))));
    assert.ok(bytes.length>0);
    if(slug==="pdf-to-text")assert.match(bytes.toString(),/Sample page 1/);
    else if(!isImage&&slug!=="pdf-to-images"){
      const output=await PDFDocument.load(bytes);const counts={"merge-pdf":6,"split-pdf":1,"images-to-pdf":2,"extract-pdf-pages":2,"delete-pdf-pages":2,"compress-pdf":1};assert.equal(output.getPageCount(),counts[slug]??3,slug);
      if(slug==="rotate-pdf")assert.equal(output.getPage(0).getRotation().angle,90);
      if(slug==="organize-pdf"||slug==="extract-pdf-pages")assert.equal(output.getPage(0).getWidth(),360);
      if(slug==="compress-pdf")assert.ok(bytes.length<bigPDF.length);
    }else {
      const dimensions=await download.evaluate(async el=>{const img=await createImageBitmap(await(await fetch(el.href)).blob());return [img.width,img.height];});
      if(slug==="image-resizer")assert.deepEqual(dimensions,[400,300]);
      if(slug==="crop-image")assert.deepEqual(dimensions,[200,150]);
      if(slug==="rotate-flip-image")assert.deepEqual(dimensions,[600,800]);
      if(slug==="image-compressor")assert.ok(bytes.length<png.length);
    }
    if(slug==="merge-pdf") {const event=page.waitForEvent("download");await download.click();assert.equal((await event).suggestedFilename(),"merged.pdf");}
    assert.equal(await page.locator('h1').count(),1);
    assert.equal(await page.locator('link[rel=canonical]').count(),1,slug);
    console.log("PASS browser output:",slug);
  }
  if (!process.env.ONLY_TOOL) {
  await page.setViewportSize({width:1280,height:1000});
  await page.goto(origin+"/tools/salary-calculator");await page.waitForTimeout(800);await page.locator("#gross-salary").fill("300000");await page.getByRole("button",{name:"Calculate Take-Home Pay"}).click();await page.getByText(/244,798.63/).first().waitFor();
  await page.goto(origin+"/tools/currency-converter");await page.waitForTimeout(800);await page.locator("#currency-amount").fill("100");await page.locator("#manual-rate").fill("158");await page.getByRole("button",{name:"Convert Currency"}).click();await page.getByText(/15,800.00/).first().waitFor();
  await page.goto(origin+"/tools/income-tax-calculator");await page.waitForTimeout(800);await page.locator("#income").fill("3492000");await page.getByRole("button",{name:"Calculate Income Tax"}).click();await page.getByText(/403,846.50/).first().waitFor();
  await page.goto(origin+"/tools/nis-calculator");await page.waitForTimeout(800);await page.locator("#nis-income").fill("150000");await page.getByRole("button",{name:"Calculate NIS"}).click();await page.getByText(/54,000.00/).first().waitFor();
  await page.goto(origin+"/tools/loan-calculator");await page.waitForTimeout(800);await page.getByPlaceholder("500000",{exact:true}).fill("500000");await page.getByPlaceholder("8",{exact:true}).fill("0");await page.getByPlaceholder("5",{exact:true}).fill("5");await page.getByRole("button",{name:"Calculate Loan Payment"}).click();await page.getByText(/8,333.33/).first().waitFor();
  await page.goto(origin+"/tools/bmi-calculator");await page.waitForTimeout(800);await page.locator("#bmi-height-cm").fill("175");await page.locator("#bmi-weight-kg").fill("75");await page.getByRole("button",{name:"Calculate BMI"}).click();await page.getByText("24.5",{exact:true}).first().waitFor();
  console.log("PASS all six calculators (currency uses a manual reference rate)");
  await page.goto(origin+"/tools?category=PDF%20Tools");await page.getByText(/13 tools found/i).waitFor();console.log("PASS category filtering");
  const missing=await page.goto(origin+"/tools/background-remover");assert.equal(missing.status(),404);
  const sitemap=await readFile("dist/sitemap.xml","utf8");for(const [,url] of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)){const response=await fetch(origin+new URL(url).pathname);assert.equal(response.status,200);const html=await response.text();assert.match(html,/<h1[\s>]/);}
  assert.deepEqual(errors,[]);console.log(`PASS HTTP status, all ${[...sitemap.matchAll(/<loc>/g)].length} HTML pages and no uncaught page errors.`);
  }
} catch(error) {console.error("Browser test failure:",error.message);throw error;} finally {await browser.close().catch(()=>{});server.close();}
