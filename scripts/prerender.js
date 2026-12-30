import { readFile, writeFile, mkdir } from "node:fs/promises";
import { dirname } from "node:path";
import { render } from "../dist-ssr/entry-server.js";

const template=await readFile("dist/index.html","utf8");
const sitemap=await readFile("dist/sitemap.xml","utf8");
const urls=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match=>new URL(match[1]).pathname);
for(const route of [...urls,"/404"]) {
  const document=render(route);
  const head=document.match(/<head>([\s\S]*?)<\/head>/)?.[1];
  const body=document.match(/<body>([\s\S]*?)<\/body>/)?.[1];
  if(!head||!body||!body.includes("<h1")) throw new Error(`Cannot render ${route}`);
  let html=template.replace("</head>",()=>head+"</head>").replace('<div id="root"></div>',()=>`<div id="root" data-prerendered="true">${body}</div>`);
  if(route==="/404")html=html.replace(/<script\b[^>]*src="https:\/\/pagead2\.googlesyndication\.com[^"]*"[^>]*>\s*<\/script>/g,"");
  const target=route==="/"?"dist/index.html":`dist${route}.html`;
  await mkdir(dirname(target),{recursive:true});await writeFile(target,html);
}
console.log(`Prerendered ${urls.length} canonical pages and a separate 404 page.`);
