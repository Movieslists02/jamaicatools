// Only expose tools whose processing is implemented and covered by release checks.
export const calculatorSlugs = [
  "loan-calculator", "salary-calculator", "income-tax-calculator",
  "currency-converter", "nis-calculator", "bmi-calculator",
];
export const imageSlugs = [
  "image-compressor", "image-converter", "image-resizer", "crop-image",
  "rotate-flip-image", "watermark-image",
];
export const pdfSlugs = [
  "merge-pdf", "split-pdf", "compress-pdf", "pdf-to-images", "images-to-pdf",
  "rotate-pdf", "organize-pdf", "extract-pdf-pages", "delete-pdf-pages",
  "sign-pdf", "pdf-page-numbers", "watermark-pdf", "pdf-to-text",
];
export const everydaySlugs = ["invoice-generator", "work-hours-calculator", "tip-calculator", "word-counter", "percentage-calculator", "age-calculator", "date-calculator", "unit-converter", "random-number-generator", "qr-code-generator"];
export const everydayHomepageSlugs = ["invoice-generator", "work-hours-calculator", "tip-calculator", "qr-code-generator", "word-counter", "percentage-calculator"];
export const activeToolSlugs = [...calculatorSlugs, ...imageSlugs, ...pdfSlugs, ...everydaySlugs];
