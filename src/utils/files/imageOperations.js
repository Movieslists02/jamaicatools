const MAX_PIXELS = 24_000_000;

function canvas(width, height) {
  if (!Number.isInteger(width) || !Number.isInteger(height) || width < 1 || height < 1 || width * height > MAX_PIXELS || width > 8192 || height > 8192) {
    throw new Error("Use dimensions between 1 and 8192 pixels, with at most 24 megapixels.");
  }
  const element = document.createElement("canvas");
  element.width = width;
  element.height = height;
  return element;
}

export async function decodeImage(file) {
  if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) throw new Error("Choose a PNG, JPEG or WebP image.");
  const bitmap = await createImageBitmap(file);
  try {
    const result = canvas(bitmap.width, bitmap.height);
    result.getContext("2d").drawImage(bitmap, 0, 0);
    return result;
  } finally {
    bitmap.close();
  }
}

export async function encodeImage(element, format, quality = 0.85) {
  const blob = await new Promise(resolve => element.toBlob(resolve, format, quality));
  if (!blob || blob.type !== format) throw new Error("Your browser could not encode the requested image format.");
  return blob;
}

export async function processImage(slug, files, options) {
  const file = files[0];
  const source = await decodeImage(file);
  let result = source;
  const format = options.format || "image/png";
  const quality = Number(options.quality ?? 85) / 100;
  if (!(quality >= 0.1 && quality <= 1)) throw new Error("Choose quality from 10 to 100.");
  if (slug === "image-resizer") {
    const width = Number(options.width);
    const height = options.keepRatio ? Math.max(1, Math.round(width * source.height / source.width)) : Number(options.height);
    result = canvas(width, height);
    result.getContext("2d").drawImage(source, 0, 0, width, height);
  } else if (slug === "crop-image") {
    const x = Number(options.x), y = Number(options.y), width = Number(options.width), height = Number(options.height);
    if (![x,y,width,height].every(Number.isInteger) || x < 0 || y < 0 || x + width > source.width || y + height > source.height) throw new Error("Crop must fit within the original image.");
    result = canvas(width, height);
    result.getContext("2d").drawImage(source,x,y,width,height,0,0,width,height);
  } else if (slug === "rotate-flip-image") {
    const angle = Number(options.angle);
    if (![0,90,180,270].includes(angle)) throw new Error("Choose a valid rotation.");
    result = canvas(angle % 180 ? source.height : source.width, angle % 180 ? source.width : source.height);
    const ctx = result.getContext("2d");
    ctx.translate(result.width / 2, result.height / 2);
    ctx.rotate(angle * Math.PI / 180);
    ctx.scale(options.flipHorizontal ? -1 : 1, options.flipVertical ? -1 : 1);
    ctx.drawImage(source,-source.width/2,-source.height/2);
  } else if (slug === "watermark-image") {
    const value = String(options.text || "").trim();
    if (!value) throw new Error("Enter watermark text.");
    const ctx = result.getContext("2d"), font = Math.max(12, Math.round(result.width / 26));
    ctx.font = `bold ${font}px sans-serif`;
    ctx.textAlign = "right";
    ctx.textBaseline = "bottom";
    ctx.lineWidth = 2;
    ctx.strokeStyle = "rgba(0,0,0,.7)";
    ctx.fillStyle = "rgba(255,255,255,.85)";
    ctx.strokeText(value,result.width-10,result.height-10,result.width-20);
    ctx.fillText(value,result.width-10,result.height-10,result.width-20);
  }
  if (format === "image/jpeg") {
    const opaque = canvas(result.width,result.height);
    const ctx=opaque.getContext("2d");
    ctx.fillStyle="white";ctx.fillRect(0,0,opaque.width,opaque.height);ctx.drawImage(result,0,0);
    result=opaque;
  }
  const blob = await encodeImage(result, format, quality);
  if (slug === "image-compressor" && blob.size >= file.size) throw new Error("This setting did not make the file smaller. Try JPEG or WebP at lower quality; your original is unchanged.");
  return [{blob, name: `${file.name.replace(/\.[^.]+$/,"")}-${slug}.${format.split("/")[1].replace("jpeg","jpg")}`, detail: `${result.width} × ${result.height} pixels`}];
}
