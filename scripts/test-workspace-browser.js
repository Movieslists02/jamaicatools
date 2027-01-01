import {chromium} from "playwright";
import {createServer} from "node:http";
import {readFile,stat} from "node:fs/promises";
import {resolve,extname} from "node:path";
import assert from "node:assert/strict";
import {PDFDocument} from "pdf-lib";
const root=resolve("dist"),types={".html":"text/html",".js":"text/javascript",".css":"text/css",".svg":"image/svg+xml"};
const server=createServer(async(req,res)=>{
 try{
  const p=decodeURIComponent(new URL(req.url,"http://localhost").pathname);
  let file=resolve(root,"."+p);
  if(!file.startsWith(root+"/")&&file!==root)throw Error("Invalid");
  if(p==="/")file=root+"/index.html";else if(!(await stat(file).catch(()=>null))?.isFile())file+=".html";
  res.writeHead(200,{"Content-Type":types[extname(file)]||"application/octet-stream"});res.end(await readFile(file));
 }catch{res.writeHead(404);res.end();}
});
await new Promise(r=>server.listen(0,"127.0.0.1",r));
const origin="http://127.0.0.1:"+server.address().port,pass="unique test passphrase 2027";
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,args:["--no-sandbox","--disable-dev-shm-usage","--disable-gpu",...(process.env.CHROMIUM_EXECUTABLE?["--single-process"]:[])]});
try{
 const context=await browser.newContext({viewport:{width:390,height:844},acceptDownloads:true,serviceWorkers:"block"});
 const external=[],errors=[];
 await context.route("**/*",r=>r.request().url().startsWith(origin)?r.continue():(external.push(r.request().url()),r.abort()));
 const page=await context.newPage();page.on("pageerror",e=>errors.push(e.message));page.setDefaultTimeout(15000);
 const url=origin+"/business/workspace.html";
 const click=(name,p=page)=>p.getByRole("button",{name,exact:true}).click();
 const fill=(name,value,p=page)=>p.getByLabel(name,{exact:true}).fill(value);
 const note=async text=>{await page.getByRole("status").filter({hasText:text}).waitFor();};
 async function noOverflow(){assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),"Horizontal overflow");}
 async function download(name){const pending=page.waitForEvent("download");await click(name);const file=await pending;return {name:file.suggestedFilename(),bytes:await readFile(await file.path())};}
 await page.goto(url);await page.getByRole("heading",{name:"Create your workspace"}).waitFor();await noOverflow();
 assert.equal(await page.locator("meta[name=robots]").getAttribute("content"),"noindex, nofollow");
 await fill("Passphrase",pass);await fill("Confirm passphrase",pass);await page.getByRole("checkbox").check();await click("Create encrypted workspace");
 await page.getByRole("heading",{name:"Overview",exact:true}).waitFor();await click("Settings");
 await fill("Business name","Test Studio");await fill("Business contact details","Test address");await click("Save business profile");await note("Business profile saved.");
 await click("Customers");await fill("Customer name","Fictional Customer");await fill("Email (optional)","fictional@example.test");await click("Save customer");await note("Customer saved.");
 await click("Documents");await page.getByLabel("Select customer").selectOption({label:"Fictional Customer"});await click("New document");
 await fill("Quotation number","Q-100");await fill("Document date","2027-01-01");await fill("Item 1 description","Sample service");await fill("Item 1 quantity","2.5");await fill("Item 1 unit price","40");
 await page.getByTestId("editor-total").waitFor();assert.equal(await page.getByTestId("editor-total").textContent(),"USD 100.00");
 await click("Save draft");await note("Draft saved.");await click("Edit Q-100");await page.getByRole("checkbox",{name:/Finalize this document/}).check();await click("Finalize document");await note("Document finalized.");
 const q=await download("Download quotation PDF");assert.equal((await PDFDocument.load(q.bytes)).getTitle(),"Quotation");
 await click("Create invoice from quote");await fill("Invoice number","INV-100");await fill("Document date","2027-01-01");await page.getByRole("checkbox",{name:/Finalize this document/}).check();await click("Finalize document");await note("Document finalized.");
 await click("Manage payments");await fill("Payment amount","35.25");await fill("Payment date","2027-01-02");await click("Record payment");await note("Payment recorded.");assert.ok(await page.getByText("Due USD 64.75",{exact:true}).isVisible());
 await fill("Payment amount","64.76");await click("Record payment");await page.getByRole("alert").filter({hasText:"exceed"}).waitFor();
 await click("Overview");assert.equal(await page.getByTestId("outstanding-USD").textContent(),"USD 64.75");await noOverflow();
 await click("Settings");const backup=await download("Download encrypted backup");assert.ok(!backup.bytes.toString().includes("Fictional Customer"));assert.ok(!backup.bytes.toString().includes(pass));console.log("PASS private vault, profile, customer, quote-to-invoice, PDF, exact payments and encrypted backup");
 // Compare-and-swap conflict across tabs.
 const other=await context.newPage();await other.goto(url);await fill("Passphrase",pass,other);await click("Unlock workspace",other);await other.getByRole("heading",{name:"Overview",exact:true}).waitFor();await click("Settings",other);
 await fill("Business name","Updated Studio");await click("Save business profile");await note("Business profile saved.");
 await fill("Business name","Stale overwrite",other);await click("Save business profile",other);
 await other.getByRole("alert").filter({hasText:"another tab"}).waitFor();await other.close();
 await page.reload();await page.getByRole("heading",{name:"Unlock your workspace"}).waitFor();
 assert.equal(await page.getByText("Fictional Customer",{exact:true}).count(),0);
 await fill("Passphrase","wrong unique passphrase");await click("Unlock workspace");await page.getByRole("alert").filter({hasText:"Incorrect passphrase"}).waitFor();
 await fill("Passphrase",pass);await click("Unlock workspace");await page.getByRole("heading",{name:"Overview",exact:true}).waitFor();assert.ok(await page.getByText("Updated Studio",{exact:true}).isVisible());
 await click("Lock workspace");await page.getByRole("heading",{name:"Unlock your workspace"}).waitFor();
 await click("Reset this device’s workspace");await fill("Deletion confirmation","DELETE");await click("Permanently delete local workspace");await page.getByRole("heading",{name:"Create your workspace"}).waitFor();assert.equal(await page.getByLabel("Passphrase",{exact:true}).inputValue(),"");
 await page.getByRole("button",{name:/Restore an existing encrypted backup/}).click();await page.getByLabel("Encrypted backup file").setInputFiles({name:backup.name,mimeType:"application/json",buffer:backup.bytes});await fill("Backup passphrase",pass);await click("Restore backup");await page.getByRole("heading",{name:"Overview",exact:true}).waitFor();assert.equal(await page.getByTestId("outstanding-USD").textContent(),"USD 64.75");
 for(const width of [320,390,768,1280]){await page.setViewportSize({width,height:844});await noOverflow();await click("Documents");await noOverflow();await click("Overview");}
 assert.deepEqual(external,[]);assert.deepEqual(errors,[]);
 console.log("PASS concurrent-tab protection, lock, wrong password, encrypted restore, 4 mobile/desktop widths and zero external requests");
 await context.close();
}finally{await browser.close();server.close();}
