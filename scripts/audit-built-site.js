import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";
const origin="https://jamaicatools.com";
const paths=[...(await readFile("dist/sitemap.xml","utf8")).matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>new URL(m[1]).pathname);
const unique=new Set(), valid=new Set([...paths,"/business/workspace.html"]);
for(const route of paths){
  const html=await readFile(route==="/"?"dist/index.html":`dist${route}.html`,"utf8"),head=html.split("</head>")[0];
  const canon=[...head.matchAll(/<link rel="canonical" href="([^"]+)"/g)];
  assert.equal(canon.length,1,`canonical count ${route}`);assert.equal(canon[0][1],origin+route);
  const title=head.match(/<title>(.*?)<\/title>/)?.[1];assert.ok(title&&!unique.has(title),`missing/duplicate title ${route}`);unique.add(title);
  assert.match(head,/<meta name="description" content="[^"]+"/);
  assert.match(html,/<h1[\s>]/);
  for(const [,href] of html.matchAll(/<a\b[^>]*href="(\/[^"#]*)"/g)){
    const path=new URL(href.replaceAll("&amp;","&"),origin).pathname;
    assert.ok(valid.has(path),`Broken internal page link ${route} → ${href}`);
  }
}
const notFound=await readFile("dist/404.html","utf8");assert.match(notFound,/name="robots" content="noindex, nofollow"/);assert.doesNotMatch(notFound,/rel="canonical"|pagead2\.googlesyndication\.com/);
console.log(`PASS: ${paths.length} distinct crawlable pages, internal links, canonical metadata and 404.`);

const workspace=await readFile("dist/business/workspace.html","utf8");
assert.match(workspace,/name="robots" content="noindex, nofollow"/);
assert.doesNotMatch(workspace,/googletagmanager|googlesyndication|google-analytics|data-netlify|rel="canonical"/);
assert.ok(!paths.includes("/business/workspace")&&!paths.includes("/business/workspace.html"));
console.log("PASS: private workspace is separately built, noindex, excluded from sitemap and no ad/analytics tag.");
