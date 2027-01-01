import { calculateInvoice, formatMoney } from "./businessTools.js";
// Uses selectable PDF text when possible. Unsupported characters are rendered
// with the browser's installed fonts, as high-resolution transparent images.
export async function createInvoicePDF(input) {
  const invoice = calculateInvoice(input);
  const isQuote = invoice.documentType === "quote";
  const label = isQuote ? "Quotation" : "Invoice";
  const { PDFDocument, StandardFonts, rgb } = await import("pdf-lib");
  const doc = await PDFDocument.create();
  const regular = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  const dark = rgb(.10,.16,.20), green = rgb(.08,.35,.22), muted = rgb(.32,.38,.42), line = rgb(.85,.89,.88);
  const w=595.28,h=841.89, left=40, right=w-left, bottom=48;
  let page, y;
  const canvas = typeof document !== "undefined" ? document.createElement("canvas") : null;
  const ctx = canvas?.getContext("2d");
  function width(text,size,font) {
    try { return font.widthOfTextAtSize(text,size); }
    catch {
      if (!ctx) throw new Error("This text requires a browser font for PDF generation.");
      ctx.font=(font===bold?"bold ":"")+size+"px sans-serif";
      return ctx.measureText(text).width;
    }
  }
  function wrap(text,max,size,font=regular) {
    const lines=[];
    for(const paragraph of String(text).replace(/\r\n?/g,"\n").split("\n")) {
      let current="";
      for(const char of paragraph) {
        if(current && width(current+char,size,font)>max) {
          const split=current.lastIndexOf(" ");
          if(split>0){lines.push(current.slice(0,split));current=current.slice(split+1);}else{lines.push(current.trimEnd());current="";}
        }
        current+=char;
      }
      lines.push(current.trimEnd());
    }
    return lines;
  }
  async function draw(text,x,at,size=11,font=regular,color=dark,align="left") {
    if (!text) return;
    const tw=width(text,size,font);
    const drawX=align==="right"?x-tw:x;
    try { font.encodeText(text); }
    catch {
      if (!ctx) throw new Error("Open the invoice generator in a browser to download this text.");
      const scale=3, pad=3, height=size*1.8;
      canvas.width=Math.ceil((tw+2*pad)*scale);canvas.height=Math.ceil(height*scale);
      ctx.scale(scale,scale);ctx.font=(font===bold?"bold ":"")+size+"px sans-serif";ctx.textBaseline="alphabetic";
      ctx.fillStyle=color===green?"#14593a":color===muted?"#51616b":"#192933";
      const baseline=size*1.22;ctx.fillText(text,pad,baseline);
      const image=await doc.embedPng(canvas.toDataURL("image/png"));
      page.drawImage(image,{x:drawX-pad,y:at-(height-baseline),width:canvas.width/scale,height:canvas.height/scale});return;
    }
    page.drawText(text,{x:drawX,y:at,size,font,color});
  }
  async function addPage() {
    page=doc.addPage([w,h]);y=h-48;
    await draw(label.toUpperCase(),left,y,25,bold,green);
    await draw("JamaicaTools",right,y+5,9,regular,muted,"right");
    y-=21;
    for(const part of wrap(label+" #"+invoice.number,515,11,bold)) {await draw(part,left,y,11,bold);y-=15;}
    await draw("Issued: "+invoice.date+(invoice.due?"   |   "+(isQuote?"Valid until: ":"Due: ")+invoice.due:""),left,y,10,regular,muted);y-=27;
  }
  async function ensure(space) { if(y-space<bottom) await addPage(); }
  async function block(title, value, font=regular, size=11) {
    if (!value) return;
    await ensure(40);await draw(title,left,y,10,bold,green);y-=16;
    for(const part of wrap(value,right-left,size,font)) {await ensure(16);await draw(part,left,y,size,font);y-=15;}
    y-=10;
  }
  async function tableHeader() {
    await ensure(42);
    page.drawRectangle({x:left,y:y-7,width:right-left,height:23,color:rgb(.89,.95,.91)});
    await draw("Description",left+7,y,10,bold);await draw("Qty",333,y,10,bold,dark,"right");
    await draw("Unit price",435,y,10,bold,dark,"right");await draw("Amount",right-7,y,10,bold,dark,"right");y-=25;
  }
  await addPage();
  await block("FROM",invoice.seller+(invoice.sellerDetails?"\n"+invoice.sellerDetails:""));
  await block(isQuote?"QUOTE TO":"BILL TO",invoice.customer+(invoice.customerDetails?"\n"+invoice.customerDetails:""));
  await tableHeader();
  for(const item of invoice.items) {
    const lines=wrap(item.description,235,10);const rowHeight=lines.length*14+13;
    if(y-rowHeight<bottom) {await addPage();await tableHeader();}
    await draw(item.quantity,333,y,10,regular,dark,"right");
    await draw(formatMoney(item.price,invoice.currency),435,y,10,regular,dark,"right");
    await draw(formatMoney(item.amount,invoice.currency),right-7,y,9,regular,dark,"right");
    for(const part of lines) {await draw(part,left+7,y,10);y-=14;}
    page.drawLine({start:{x:left,y:y+1},end:{x:right,y:y+1},thickness:.6,color:line});y-=13;
  }
  const totals=[["Subtotal",invoice.subtotal],["Discount ("+invoice.discountRate+"%)",invoice.discount],["Tax ("+invoice.taxRate+"%)",invoice.tax],[isQuote?"Quotation total":"Invoice total",invoice.total],...(isQuote?[]:[["Amount paid",invoice.paid],["Balance due",invoice.balance]])];
  await ensure(155);y-=12;
  for(const [label,amount] of totals) {
    const strong=label==="Balance due"||label==="Invoice total"||label==="Quotation total";
    await draw(label,288,y,strong?12:10,strong?bold:regular,strong?green:muted);
    await draw(formatMoney(amount,invoice.currency),right,y,strong?12:11,strong?bold:regular,strong?green:dark,"right");
    y-=21;
  }
  y-=8;await block(isQuote?"QUOTATION TERMS":"PAYMENT NOTES / TERMS",invoice.notes);
  const pages=doc.getPages();
  for(let i=0;i<pages.length;i++) {
    page=pages[i];page.drawLine({start:{x:left,y:35},end:{x:right,y:35},thickness:.6,color:line});
    await draw(label+" • "+(i+1)+" / "+pages.length,right,22,9,regular,muted,"right");
  }
  doc.setTitle(label);doc.setCreator("JamaicaTools");
  return doc.save();
}
