import {describe,it,expect} from "vitest";
import {PDFDocument} from "pdf-lib";
import {parsePages,processPDF} from "../files/pdfOperations";
describe("PDF operations",()=>{
  it("keeps explicit ordering",()=>expect(parsePages("3,1-2",3)).toEqual([2,0,1]));
  it.each(["0","4","2-1","1,1","abc","1,"] )("rejects invalid range %s",value=>expect(()=>parsePages(value,3)).toThrow());
  it("extracts the intended pages in order and preserves dimensions",async()=>{
    const source=await PDFDocument.create();source.addPage([100,200]);source.addPage([200,200]);source.addPage([300,200]);
    const file=new Blob([await source.save()],{type:"application/pdf"});
    const [result]=await processPDF("extract-pdf-pages",[file],{pages:"3,1"});
    const actual=await PDFDocument.load(await result.blob.arrayBuffer());expect(actual.getPages().map(page=>page.getWidth())).toEqual([300,100]);
  });
  it("rejects deleting all pages",async()=>{
    const source=await PDFDocument.create();source.addPage();
    await expect(processPDF("delete-pdf-pages",[new Blob([await source.save()])],{pages:"1"})).rejects.toThrow("Keep at least one");
  });
});
