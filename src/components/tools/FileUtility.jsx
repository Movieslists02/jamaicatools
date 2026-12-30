import { useEffect, useRef, useState } from "react";
import { imageSlugs } from "../../data/toolAvailability";
import { processImage } from "../../utils/files/imageOperations";
import { processPDF } from "../../utils/files/pdfOperations";

const readable = ["compress-pdf","pdf-to-images","pdf-to-text"];
const multi = ["merge-pdf","images-to-pdf"];
const range = ["split-pdf","extract-pdf-pages","delete-pdf-pages","organize-pdf","rotate-pdf","pdf-to-images","pdf-to-text"];
const initial = slug => ({format:["image-compressor","image-converter"].includes(slug)?"image/webp":"image/png",quality:75,width:800,height:600,x:0,y:0,keepRatio:true,angle:90,flipHorizontal:false,flipVertical:false,pages:slug==="split-pdf"?"1;2-3":slug==="organize-pdf"?"3,1,2":slug==="rotate-pdf"||readable.includes(slug)?"":"1",text:""});
const fieldClass="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900";
const buttonClass="rounded-xl bg-green-700 px-4 py-3 font-semibold text-white transition hover:bg-green-800 disabled:opacity-50";

function FileUtility({ slug }) {
  const isImage=imageSlugs.includes(slug), images=isImage||slug==="images-to-pdf", multiple=multi.includes(slug);
  const [files,setFiles]=useState([]),[settings,setSettings]=useState(()=>initial(slug)),[results,setResults]=useState([]),[error,setError]=useState(""),[busy,setBusy]=useState(false);
  const urls=useRef([]),alive=useRef(true),input=useRef(null);
  const clear=()=>{urls.current.forEach(URL.revokeObjectURL);urls.current=[];setResults([]);};
  useEffect(()=>{alive.current=true;return()=>{alive.current=false;urls.current.forEach(URL.revokeObjectURL);urls.current=[];};},[]);
  const change=(key,value)=>{clear();setError("");setSettings(old=>({...old,[key]:value}));};
  function choose(event) {
    clear();setError("");
    const next=Array.from(event.target.files||[]);
    if(next.length>20 || next.some(f=>f.size>25*1024*1024||f.size===0) || next.reduce((total,f)=>total+f.size,0)>75*1024*1024) {setFiles([]);setError("Choose up to 20 nonempty files, 25 MB each and 75 MB total.");return;}
    if(next.some(f=>images?!["image/png","image/jpeg","image/webp"].includes(f.type):!(/\.pdf$/i.test(f.name)||f.type==="application/pdf"))) {setFiles([]);setError(images?"Choose PNG, JPEG or WebP images.":"Choose PDF documents.");return;}
    setFiles(next);
  }
  function move(i,delta) {clear();setFiles(old=>{const next=[...old];[next[i],next[i+delta]]=[next[i+delta],next[i]];return next;});}
  async function run() {
    clear();setError("");
    if(files.length<(slug==="merge-pdf"?2:1)) {setError(slug==="merge-pdf"?"Select at least two PDFs.":"Select a file first.");return;}
    setBusy(true);
    try {
      const output= isImage?await processImage(slug,files,settings):readable.includes(slug)?await (await import("../../utils/files/readablePDF")).processReadablePDF(slug,files,settings):await processPDF(slug,files,settings);
      if(!alive.current)return;
      const next=output.map(item=>{const url=URL.createObjectURL(item.blob);urls.current.push(url);return {...item,url};});
      setResults(next);
    } catch (err) {if(alive.current)setError(err instanceof Error?err.message:"The file could not be processed.");}
    finally {if(alive.current)setBusy(false);}
  }
  const number=(key,label,min=0,max=8192)=><label className="block text-sm font-medium">{label}<input aria-label={label} className={fieldClass} type="number" min={min} max={max} value={settings[key]} onChange={e=>change(key,e.target.value)} /></label>;
  const check=(key,label)=><label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={settings[key]} onChange={e=>change(key,e.target.checked)} />{label}</label>;
  return <div className="space-y-5">
    <p className="rounded-xl bg-green-50 p-3 text-sm leading-6 text-green-900">Files are processed on this device, not uploaded to JamaicaTools. Keep a copy of important originals.</p>
    <fieldset disabled={busy} className="space-y-4 disabled:opacity-60">
      <label className="block font-semibold" htmlFor="utility-files">Choose {images?"image":"PDF"}{multiple?" files":" file"}</label>
      <input id="utility-files" ref={input} type="file" accept={images?"image/png,image/jpeg,image/webp":".pdf,application/pdf"} multiple={multiple} onChange={choose} className="block w-full text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-green-100 file:px-3 file:py-2 file:font-semibold file:text-green-800" />
      {files.length>0&&<ul className="space-y-2">{files.map((file,i)=><li key={i} className="flex items-center gap-2 rounded-lg bg-slate-50 p-2 text-sm"><span className="min-w-0 flex-1 break-all">{file.name} ({Math.ceil(file.size/1024)} KB)</span>{multiple&&<><button type="button" disabled={!i} onClick={()=>move(i,-1)} aria-label={`Move file ${i+1} up`} className="rounded border px-2 disabled:opacity-30">↑</button><button type="button" disabled={i===files.length-1} onClick={()=>move(i,1)} aria-label={`Move file ${i+1} down`} className="rounded border px-2 disabled:opacity-30">↓</button></>}</li>)}</ul>}
      {isImage&&<div className="grid gap-3 sm:grid-cols-2"><label className="block text-sm font-medium">Output format<select aria-label="Output format" className={fieldClass} value={settings.format} onChange={e=>change("format",e.target.value)}><option value="image/png">PNG (transparency)</option><option value="image/jpeg">JPEG (white background)</option><option value="image/webp">WebP</option></select></label>{settings.format!=="image/png"&&number("quality","Quality (%)",10,100)}</div>}
      {slug==="image-resizer"&&<>{check("keepRatio","Keep original aspect ratio")}{number("width","Width (pixels)",1)}{!settings.keepRatio&&number("height","Height (pixels)",1)}</>}
      {slug==="crop-image"&&<div className="grid gap-3 sm:grid-cols-2">{number("x","Left offset (pixels)")}{number("y","Top offset (pixels)")}{number("width","Width (pixels)",1)}{number("height","Height (pixels)",1)}</div>}
      {["rotate-flip-image","rotate-pdf"].includes(slug)&&<label className="block text-sm font-medium">Rotation<select aria-label="Rotation" className={fieldClass} value={settings.angle} onChange={e=>change("angle",e.target.value)}>{(slug==="rotate-pdf"?[90,180,270]:[0,90,180,270]).map(angle=><option key={angle}>{angle}</option>)}</select></label>}
      {slug==="rotate-flip-image"&&<>{check("flipHorizontal","Flip horizontally")}{check("flipVertical","Flip vertically")}</>}
      {range.includes(slug)&&<label className="block text-sm font-medium">{slug==="split-pdf"?"Groups (separate each PDF with a semicolon)":slug==="organize-pdf"?"New page order":"Page numbers and ranges"}<input className={fieldClass} aria-label="Pages" value={settings.pages} onChange={e=>change("pages",e.target.value)} placeholder={slug==="split-pdf"?"1-2;3-5":"1,3-5"} /><span className="mt-1 block text-xs text-slate-500">{["rotate-pdf","pdf-to-images","pdf-to-text"].includes(slug)?"Leave blank for all pages.":"Enter page numbers starting at 1."}</span></label>}
      {["watermark-image","watermark-pdf","sign-pdf"].includes(slug)&&<label className="block text-sm font-medium">{slug==="sign-pdf"?"Typed name (last page; not a certified digital signature)":"Watermark text"}<input className={fieldClass} aria-label="Text" maxLength={100} value={settings.text} onChange={e=>change("text",e.target.value)} /></label>}
      {slug==="compress-pdf"&&<><p className="rounded-lg bg-amber-50 p-3 text-sm text-amber-950">Creates an image-only PDF. This removes selectable text, interactive forms, links and accessibility information. Only use for a visual copy of a document (up to 30 pages). A smaller result is not guaranteed.</p>{number("quality","JPEG quality (%)",10,100)}</>}
      {slug==="pdf-to-text"&&<p className="text-sm text-slate-600">Extracts selectable text only. Scanned pages require OCR.</p>}
      <div className="flex flex-wrap gap-2"><button type="button" className={buttonClass} onClick={run} disabled={busy}>{busy?"Processing…":"Process file"+(multiple?"s":"")}</button><button type="button" className="rounded-xl border px-4 py-3" onClick={()=>{clear();setFiles([]);setSettings(initial(slug));setError("");if(input.current)input.current.value="";}}>Reset</button></div>
    </fieldset>
    {error&&<p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-800">{error}</p>}
    {results.length>0&&<section aria-live="polite" className="space-y-3 rounded-xl border border-green-200 p-4"><h3 className="font-semibold text-green-800">Your files are ready</h3>{results.map(result=><div key={result.url} className="space-y-2"><p className="break-all text-sm">{result.name} · {Math.ceil(result.blob.size/1024)} KB · {result.detail}</p>{result.blob.type.startsWith("image/")&&<img src={result.url} alt="Processed image preview" className="max-h-60 max-w-full rounded border object-contain"/>}<a download={result.name} href={result.url} className="inline-block rounded-lg bg-green-700 px-4 py-2 font-semibold text-white">Download {result.name}</a></div>)}</section>}
  </div>;
}
export default FileUtility;
