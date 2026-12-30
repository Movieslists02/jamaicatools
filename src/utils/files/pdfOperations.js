import { PDFDocument, StandardFonts, degrees, rgb } from "pdf-lib";
import { decodeImage, encodeImage } from "./imageOperations";

const MAX_PAGES = 200;
export function parsePages(value, count) {
  const pages = [];
  for (const token of String(value).split(",")) {
    const match = token.trim().match(/^(\d+)(?:\s*-\s*(\d+))?$/);
    if (!match) throw new Error("Use page numbers or ranges, for example 1,3-5.");
    const start = Number(match[1]), end = Number(match[2] || match[1]);
    if (!(start >= 1 && end >= start && end <= count)) throw new Error(`Pages must be between 1 and ${count}, with ascending ranges.`);
    for(let n=start;n<=end;n++) {
      if(pages.includes(n-1)) throw new Error("Do not repeat page numbers.");
      pages.push(n-1);
    }
  }
  return pages;
}
async function load(file) {
  const doc = await PDFDocument.load(await file.arrayBuffer(), {updateMetadata:false});
  if (doc.getPageCount() > MAX_PAGES || !doc.getPageCount()) throw new Error("Choose a PDF with 1–200 pages.");
  return doc;
}
async function output(doc,name) {
  return {blob: new Blob([await doc.save()],{type:"application/pdf"}), name, detail:`${doc.getPageCount()} page(s)`};
}
async function subset(source, indexes) {
  if (!indexes.length) throw new Error("Keep at least one page.");
  const doc=await PDFDocument.create();
  for(const p of await doc.copyPages(source,indexes)) doc.addPage(p);
  return doc;
}
export async function processPDF(slug,files,options) {
  if (slug === "images-to-pdf") {
    const doc=await PDFDocument.create();
    for(const file of files) {
      const image=await decodeImage(file);
      const embedded=await doc.embedPng(await (await encodeImage(image,"image/png")).arrayBuffer());
      const page=doc.addPage([595.28,841.89]), scale=Math.min(559/embedded.width,806/embedded.height);
      page.drawImage(embedded,{x:(page.getWidth()-embedded.width*scale)/2,y:(page.getHeight()-embedded.height*scale)/2,width:embedded.width*scale,height:embedded.height*scale});
    }
    return [await output(doc,"images.pdf")];
  }
  if (slug === "merge-pdf") {
    const doc=await PDFDocument.create();
    for(const file of files) {const source=await load(file);if(doc.getPageCount()+source.getPageCount()>MAX_PAGES) throw new Error("Merged document must have at most 200 pages.");for(const p of await doc.copyPages(source,source.getPageIndices())) doc.addPage(p);}
    return [await output(doc,"merged.pdf")];
  }
  const doc=await load(files[0]), total=doc.getPageCount();
  if (slug === "split-pdf") {
    const groups=String(options.pages).split(";");
    if(groups.length>20) throw new Error("Split into at most 20 documents.");
    const results=[];
    for(let i=0;i<groups.length;i++) results.push(await output(await subset(doc,parsePages(groups[i],total)),`part-${i+1}.pdf`));
    return results;
  }
  if (["extract-pdf-pages","delete-pdf-pages","organize-pdf"].includes(slug)) {
    const indexes=parsePages(options.pages,total);
    if(slug==="organize-pdf" && indexes.length!==total) throw new Error("To reorder, include every page exactly once.");
    return [await output(await subset(doc,slug==="delete-pdf-pages"?doc.getPageIndices().filter(i=>!indexes.includes(i)):indexes),`${slug}.pdf`)];
  }
  if (slug === "rotate-pdf") {
    const angle=Number(options.angle);
    if (![90,180,270].includes(angle)) throw new Error("Choose a rotation.");
    for(const i of options.pages.trim()?parsePages(options.pages,total):doc.getPageIndices()) {const p=doc.getPage(i);p.setRotation(degrees((p.getRotation().angle+angle)%360));}
  } else if (["watermark-pdf","sign-pdf","pdf-page-numbers"].includes(slug)) {
    const font=await doc.embedFont(StandardFonts.Helvetica);
    const value=String(options.text||"").trim();
    if(slug!=="pdf-page-numbers" && !value) throw new Error("Enter text.");
    if(!/^[\x20-\x7E]*$/.test(value)) throw new Error("Use basic Latin letters, numbers and punctuation.");
    const pages=slug==="sign-pdf"?[doc.getPage(total-1)]:doc.getPages();
    pages.forEach((page,index)=>{
      const text=slug==="pdf-page-numbers"?`${index+1} / ${total}`:value;
      const size=Math.min(slug==="watermark-pdf"?36:14,(page.getWidth()-20)/Math.max(font.widthOfTextAtSize(text,1),1));
      if(size < 5) throw new Error("Text does not fit this page. Shorten it.");
      page.drawText(text,{x:Math.max(10,(page.getWidth()-font.widthOfTextAtSize(text,size))/2),y:slug==="watermark-pdf"?page.getHeight()/2:Math.max(8,Math.min(24,page.getHeight()/10)),size,font,color:rgb(.2,.2,.2),opacity:slug==="watermark-pdf"?.22:1});
    });
  } else throw new Error("Unsupported PDF operation.");
  return [await output(doc,`${slug}.pdf`)];
}
