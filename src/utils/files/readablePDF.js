import { getDocument, GlobalWorkerOptions } from "pdfjs-dist/legacy/build/pdf.mjs";
import workerUrl from "pdfjs-dist/legacy/build/pdf.worker.min.mjs?url";
import { PDFDocument } from "pdf-lib";
import { parsePages } from "./pdfOperations";
import { encodeImage } from "./imageOperations";
GlobalWorkerOptions.workerSrc=workerUrl;
export async function processReadablePDF(slug,files,options) {
  const file=files[0];
  const doc=await getDocument({data:new Uint8Array(await file.arrayBuffer()),isEvalSupported:false}).promise;
  try {
    if(doc.numPages>200) throw new Error("Choose a PDF with at most 200 pages.");
    const indexes=options.pages?.trim()?parsePages(options.pages,doc.numPages):Array.from({length:doc.numPages},(_,i)=>i);
    if(slug==="pdf-to-text") {
      const pages=[];
      for(const index of indexes) {
        const page=await doc.getPage(index+1), content=await page.getTextContent();
        pages.push(content.items.map(item=>"str" in item? item.str+(item.hasEOL?"\n":" "):"").join("").trim());page.cleanup();
      }
      if(!pages.some(Boolean)) throw new Error("This PDF has no selectable text. Scanned pages need OCR.");
      return [{blob:new Blob([pages.join("\n\n")],{type:"text/plain"}),name:"extracted-text.txt",detail:"Selectable text only"}];
    }
    if(indexes.length>30) throw new Error("Choose at most 30 pages per operation.");
    const results=[], target=slug==="compress-pdf"?await PDFDocument.create():null;
    for(const index of indexes) {
      const page=await doc.getPage(index+1), original=page.getViewport({scale:1});
      const scale=Math.min(slug==="compress-pdf"?1.15:1.8,2500/Math.max(original.width,original.height));
      const viewport=page.getViewport({scale});
      const canvas=document.createElement("canvas");canvas.width=Math.ceil(viewport.width);canvas.height=Math.ceil(viewport.height);
      await page.render({canvas,canvasContext:canvas.getContext("2d"),viewport}).promise;
      const blob=await encodeImage(canvas,target?"image/jpeg":"image/png",Number(options.quality||65)/100);
      if(target) {
        const image=await target.embedJpg(await blob.arrayBuffer()), p=target.addPage([original.width,original.height]);p.drawImage(image,{x:0,y:0,width:original.width,height:original.height});
      } else results.push({blob,name:`page-${index+1}.png`,detail:`${canvas.width} × ${canvas.height} pixels`});
      canvas.width=0;canvas.height=0;page.cleanup();
    }
    if(target) {
      const blob=new Blob([await target.save()],{type:"application/pdf"});
      if(blob.size>=file.size) throw new Error("The raster copy is not smaller. Your original is unchanged.");
      return [{blob,name:"compressed.pdf",detail:"Image-only copy; text and links are not selectable"}];
    }
    return results;
  } finally {await doc.destroy();}
}
