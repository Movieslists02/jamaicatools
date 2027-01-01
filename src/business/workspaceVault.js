import {normalizeWorkspace} from "./workspaceModel.js";
const version=1,iterations=600000,maxBytes=3_000_000;
const encoder=new TextEncoder(),decoder=new TextDecoder("utf-8",{fatal:true});
const aad=encoder.encode("JamaicaTools business workspace v1");
const dbName="jamaicatools-business-vault";
const storeName="vault";
const recordKey="workspace";
const to64=bytes=>{let s="";for(let i=0;i<bytes.length;i+=8192)s+=String.fromCharCode(...bytes.subarray(i,i+8192));return btoa(s);};
const from64=value=>Uint8Array.from(atob(value),c=>c.charCodeAt(0));

export function validateEnvelope(raw){
  if(typeof raw!=="string"||raw.length>maxBytes)throw new Error("Invalid or oversized encrypted backup.");
  let v;
  try{v=JSON.parse(raw);if(v.version!==version||v.iterations!==iterations||typeof v.salt!=="string"||typeof v.iv!=="string"||typeof v.cipher!=="string")throw Error();if(from64(v.salt).length!==16||from64(v.iv).length!==12||from64(v.cipher).length<17)throw Error();}
  catch{throw new Error("Invalid or unsupported encrypted backup.");}
  return {version,iterations,salt:v.salt,iv:v.iv,cipher:v.cipher};
}
function ensureCrypto(){
  if(!globalThis.crypto?.subtle)throw new Error("A secure modern browser is required.");
}
export async function deriveKey(passphrase,salt){
  ensureCrypto();
  if(typeof passphrase!=="string"||passphrase.length<12||passphrase.length>256)throw new Error("Use a passphrase between 12 and 256 characters.");
  const material=await crypto.subtle.importKey("raw",encoder.encode(passphrase),"PBKDF2",false,["deriveKey"]);
  return crypto.subtle.deriveKey({name:"PBKDF2",salt,iterations,hash:"SHA-256"},material,{name:"AES-GCM",length:256},false,["encrypt","decrypt"]);
}
export async function newVaultKey(passphrase){
  ensureCrypto();
  const salt=crypto.getRandomValues(new Uint8Array(16));
  return {key:await deriveKey(passphrase,salt),salt:to64(salt)};
}
export async function encryptWorkspace(state,key,salt){
  ensureCrypto();
  const plaintext=encoder.encode(JSON.stringify(normalizeWorkspace(state)));
  if(plaintext.length>2_000_000)throw new Error("Workspace storage limit reached. Export a backup and start a new workspace.");
  const iv=crypto.getRandomValues(new Uint8Array(12));
  const cipher=await crypto.subtle.encrypt({name:"AES-GCM",iv,additionalData:aad},key,plaintext);
  return JSON.stringify({version,iterations,salt,iv:to64(iv),cipher:to64(new Uint8Array(cipher))});
}
export async function unlockWorkspace(raw,passphrase){
  const v=validateEnvelope(raw),key=await deriveKey(passphrase,from64(v.salt));
  let plaintext;
  try{plaintext=await crypto.subtle.decrypt({name:"AES-GCM",iv:from64(v.iv),additionalData:aad},key,from64(v.cipher));}
  catch{throw new Error("Incorrect passphrase or damaged backup.");}
  const state=normalizeWorkspace(JSON.parse(decoder.decode(plaintext)));
  return {state,key,salt:v.salt};
}
function openDb(){
  return new Promise((resolve,reject)=>{
    if(!globalThis.indexedDB){reject(new Error("Browser storage is unavailable."));return;}
    const request=indexedDB.open(dbName,1);
    request.onupgradeneeded=()=>request.result.createObjectStore(storeName);
    request.onsuccess=()=>resolve(request.result);
    request.onerror=()=>reject(new Error("Cannot access encrypted browser storage."));
    request.onblocked=()=>reject(new Error("Close other workspace tabs, then retry."));
  });
}
export async function readVault(){
  const db=await openDb();
  try{return await new Promise((resolve,reject)=>{
    const tx=db.transaction(storeName,"readonly"),req=tx.objectStore(storeName).get(recordKey);
    req.onsuccess=()=>resolve(req.result??null);
    req.onerror=()=>reject(new Error("Cannot read the workspace."));
  });}finally{db.close();}
}
// Atomic compare-and-swap detects changes made by another tab between unlock and save.
export async function writeVault(expected,next){
  if(next!==null)validateEnvelope(next);
  const db=await openDb();
  try{await new Promise((resolve,reject)=>{
    const tx=db.transaction(storeName,"readwrite"),store=tx.objectStore(storeName),req=store.get(recordKey);
    let conflict=false;
    req.onsuccess=()=>{
      if((req.result??null)!==expected){conflict=true;tx.abort();return;}
      if(next===null)store.delete(recordKey);else store.put(next,recordKey);
    };
    tx.oncomplete=()=>resolve();
    tx.onabort=()=>reject(new Error(conflict?"Workspace changed in another tab. Lock and unlock to refresh before saving.":"Could not save the workspace. Check available storage."));
    tx.onerror=()=>reject(new Error("Could not save the workspace. Check available storage."));
  });}finally{db.close();}
}
