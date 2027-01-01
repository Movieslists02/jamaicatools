import { activeToolSlugs } from "./toolAvailability.js";

export const registeredTools = [
  {
    id: 1,
    slug: "loan-calculator",
    title: "Loan Calculator",
    category: "Finance",
    description:
      "Calculate monthly loan payments, total interest and repayment schedules.",
    icon: "💰",
    featured: true,
    popular: true,
    new: false,
    keywords: [
      "loan",
      "mortgage",
      "interest",
      "finance",
      "jamaica"
    ],
    seoTitle: "Free Loan Calculator | JamaicaTools",
    seoDescription:
      "Calculate loan payments instantly with JamaicaTools.",
    relatedTools: [
      "salary-calculator",
      "currency-converter"
    ]
  },

  
  {
  id: 2,
  slug: "salary-calculator",
  title: "Salary Calculator",
  category: "Finance",
  description:
    "Estimate Jamaican PAYE, NIS, NHT, Education Tax and take-home pay.",
  icon: "💵",
  featured: true,
  popular: true,
  new: true,
  keywords: ["salary", "jamaica", "tax", "paye", "nis", "nht"],
  seoTitle: "Jamaica Salary Calculator | JamaicaTools",
  seoDescription:
    "Estimate your Jamaican salary after PAYE, NIS, NHT and Education Tax deductions.",
  relatedTools: ["loan-calculator", "income-tax-calculator"],
},

{
  id: 3,
  slug: "income-tax-calculator",
  title: "Income Tax Calculator",
  category: "Finance",
  description:
    "Estimate Jamaican income tax, taxable income, effective tax rate and after-tax income.",
  icon: "🧾",
  featured: true,
  popular: true,
  new: true,
  keywords: [
    "income tax",
    "jamaica",
    "paye",
    "tax calculator",
    "taxable income",
  ],
  seoTitle: "Jamaica Income Tax Calculator | JamaicaTools",
  seoDescription:
    "Estimate Jamaican income tax, taxable income, effective tax rate and after-tax income.",
  relatedTools: [
  "salary-calculator",
  "loan-calculator",
  "currency-converter",
],
},

{
  id: 4,
  slug: "currency-converter",
  title: "Currency Converter",
  category: "Finance",
  description:
    "Convert Jamaican Dollars, US Dollars and other major currencies.",
  icon: "💱",
  featured: true,
  popular: true,
  new: true,
  keywords: [
  "currency",
  "currency converter",
  "exchange rate",
  "usd",
  "jmd",
  "cad",
  "eur",
  "gbp",
  "jamaica",
],
  seoTitle:
"Jamaica Currency Converter | USD, JMD, CAD, GBP & EUR",
  seoDescription:
"Convert Jamaican Dollars (JMD), US Dollars (USD), Canadian Dollars (CAD), Euros (EUR), British Pounds (GBP) and more with live exchange calculations.",
  relatedTools: [
    "loan-calculator",
    "salary-calculator",
    "income-tax-calculator"
  ]
},

{
  id: 5,
  slug: "nis-calculator",
  title: "NIS Calculator",
  category: "Finance",
  description:
    "Estimate Jamaica National Insurance Scheme contributions for employees, employers and self-employed contributors.",
  icon: "🛡️",
  featured: true,
  popular: true,
  new: true,
  keywords: [
    "nis",
    "jamaica",
    "national insurance",
    "salary",
    "payroll",
  ],
  seoTitle: "Jamaica NIS Calculator | JamaicaTools",
  seoDescription:
    "Estimate employee, employer and self-employed NIS contributions in Jamaica.",
  relatedTools: [
    "salary-calculator",
    "income-tax-calculator",
    "currency-converter",
  ],
},

  {
    id: 6,
    slug: "bmi-calculator",
    title: "BMI Calculator",
    category: "Health",
    description:
      "Calculate your Body Mass Index instantly.",
    icon: "❤️",
    featured: true,
    popular: true,
    new: false,
    keywords: [
      "bmi",
      "health",
      "weight",
    ],
    seoTitle: "BMI Calculator",
    seoDescription:
      "Check your Body Mass Index online.",
    relatedTools: [
      "salary-calculator",
      "income-tax-calculator",
    ],
  },

  {
    id: 7,
    slug: "background-remover",
    title: "Background Remover",
    category: "Image Tools",
    description:
      "Remove image backgrounds quickly and create clean transparent images.",
    icon: "🪄",
    featured: true,
    popular: true,
    new: true,
    keywords: [
      "background remover",
      "remove image background",
      "transparent background",
      "image editing",
      "png",
    ],
    seoTitle: "Free Background Remover | JamaicaTools",
    seoDescription:
      "Remove image backgrounds online and create transparent PNG images with JamaicaTools.",
    relatedTools: [
      "image-compressor",
      "image-converter",
      "image-resizer",
    ],
  },


  {
    id: 8,
slug: "image-compressor",
title: "Image Compressor",
category: "Image Tools",
description:
  "Compress PNG, JPG and WEBP images to reduce file size while maintaining useful visual quality.",
icon: "🗜️",
    keywords: [
"compress image",
"reduce image size",
"png compressor",
"jpg compressor",
"webp compressor",
    ],
      seoTitle:
"Free Image Compressor | JamaicaTools",
seoDescription:
"Compress PNG, JPG and WEBP images while maintaining excellent quality.",
    relatedTools: [
      "background-remover",
      "image-converter",
      "image-resizer",
    ],
  },



  {
    id: 9,
    slug: "image-converter",
    title: "Image Converter",
    category: "Image Tools",
    description:
      "Convert PNG, JPG and WEBP images into other popular image formats.",
    icon: "🔄",
    featured: false,
    popular: false,
    new: true,
    keywords: [
      "image converter",
      "convert image",
      "png to jpg",
      "jpg to png",
      "webp converter",
      "image format converter",
    ],
    seoTitle: "Free Image Converter | JamaicaTools",
    seoDescription:
      "Convert PNG, JPG and WEBP images into other popular image formats online.",
    relatedTools: [
      "background-remover",
      "image-compressor",
      "image-resizer",
    ],
  },

  {
    id: 10,
    slug: "image-resizer",
    title: "Image Resizer",
    category: "Image Tools",
    description:
      "Resize PNG, JPG and WEBP images for websites, social media, documents and printing.",
    icon: "📐",
    featured: false,
    popular: false,
    new: true,
    keywords: [
      "image resizer",
      "resize image",
      "change image dimensions",
      "resize png",
      "resize jpg",
      "resize webp",
    ],
    seoTitle: "Free Image Resizer | JamaicaTools",
    seoDescription:
      "Resize PNG, JPG and WEBP images online for websites, social media, documents and printing.",
    relatedTools: [
      "image-compressor",
      "image-converter",
      "background-remover",
    ],
  },

  {
    id: 11,
    slug: "crop-image",
    title: "Crop Image",
    category: "Image Tools",
    description:
      "Crop PNG, JPG and WEBP images to the exact dimensions you need.",
    icon: "✂️",
    featured: false,
    popular: false,
    new: true,
    keywords: [
      "crop image",
      "image cropper",
      "crop png",
      "crop jpg",
      "crop webp",
      "photo crop",
    ],
    seoTitle: "Free Image Cropper | JamaicaTools",
    seoDescription:
      "Crop PNG, JPG and WEBP images online with precision.",
    relatedTools: [
      "image-resizer",
      "image-compressor",
      "background-remover",
    ],
  },

  {
    id: 12,
    slug: "rotate-flip-image",
    title: "Rotate & Flip Image",
    category: "Image Tools",
    description:
      "Rotate images clockwise or counterclockwise and flip them horizontally or vertically.",
    icon: "🔄",
    featured: false,
    popular: false,
    new: true,
    keywords: [
      "rotate image",
      "flip image",
      "rotate photo",
      "flip photo",
      "horizontal flip",
      "vertical flip",
    ],
    seoTitle: "Rotate & Flip Images Online | JamaicaTools",
    seoDescription:
      "Rotate and flip PNG, JPG and WEBP images online with JamaicaTools.",
    relatedTools: [
      "crop-image",
      "image-resizer",
      "image-converter",
    ],
  },

  {
    id: 13,
    slug: "watermark-image",
    title: "Watermark Image",
    category: "Image Tools",
    description:
      "Add text, branding and ownership marks to PNG, JPG and WEBP images.",
    icon: "©️",
    featured: false,
    popular: false,
    new: true,
    keywords: [
      "watermark image",
      "add watermark",
      "image watermark",
      "photo watermark",
      "text watermark",
      "brand image",
    ],
    seoTitle: "Add Watermark to Images Online | JamaicaTools",
    seoDescription:
      "Add text, branding and ownership watermarks to PNG, JPG and WEBP images online.",
    relatedTools: [
      "image-resizer",
      "crop-image",
      "rotate-flip-image",
    ],
  },

  {
    id: 14,
    slug: "merge-pdf",
    title: "Merge PDF",
    category: "PDF Tools",
    description:
      "Combine multiple PDF files into one organized document.",
    icon: "📚",
    featured: true,
    popular: true,
    new: true,
    keywords: [
      "merge pdf",
      "combine pdf",
      "join pdf files",
      "pdf merger",
      "combine documents",
      "merge documents",
    ],
    seoTitle: "Free PDF Merger | JamaicaTools",
    seoDescription:
      "Combine multiple PDF files into one document online with JamaicaTools.",
    relatedTools: [
      "split-pdf",
      "compress-pdf",
      "images-to-pdf",
    ],
  },

  {
    id: 15,
    slug: "split-pdf",
    title: "Split PDF",
    category: "PDF Tools",
    description:
      "Separate a PDF into individual pages or selected page ranges.",
    icon: "✂️",
    featured: true,
    popular: true,
    new: true,
    keywords: [
      "split pdf",
      "separate pdf pages",
      "extract pdf pages",
      "pdf splitter",
      "divide pdf",
      "split document",
    ],
    seoTitle: "Free PDF Splitter | JamaicaTools",
    seoDescription:
      "Split PDF files into individual pages or selected page ranges online with JamaicaTools.",
    relatedTools: [
      "merge-pdf",
      "compress-pdf",
      "pdf-to-images",
    ],
  },

  {
    id: 16,
    slug: "compress-pdf",
    title: "Compress PDF",
    category: "PDF Tools",
    description:
      "Reduce PDF file size while preserving readability and document quality.",
    icon: "🗜️",
    featured: true,
    popular: true,
    new: true,
    keywords: [
      "compress pdf",
      "reduce pdf size",
      "pdf compressor",
      "shrink pdf",
      "optimize pdf",
      "smaller pdf",
    ],
    seoTitle: "Free PDF Compressor | JamaicaTools",
    seoDescription:
      "Compress PDF files online and reduce document size while preserving readability.",
    relatedTools: [
      "merge-pdf",
      "split-pdf",
      "pdf-to-images",
    ],
  },

  {
    id: 17,
    slug: "pdf-to-images",
    title: "PDF to Images",
    category: "PDF Tools",
    description:
      "Convert PDF pages into downloadable image files.",
    icon: "🖼️",
    featured: true,
    popular: true,
    new: true,
    keywords: [
      "pdf to images",
      "pdf to jpg",
      "pdf to png",
      "convert pdf pages",
      "extract pdf pages as images",
      "pdf image converter",
    ],
    seoTitle: "Convert PDF to Images Online | JamaicaTools",
    seoDescription:
      "Convert PDF pages into downloadable JPG or PNG images online with JamaicaTools.",
    relatedTools: [
      "images-to-pdf",
      "split-pdf",
      "compress-pdf",
    ],
  },

  {
    id: 18,
    slug: "images-to-pdf",
    title: "Images to PDF",
    category: "PDF Tools",
    description:
      "Combine PNG, JPG and WEBP images into one organized PDF document.",
    icon: "📄",
    featured: true,
    popular: true,
    new: true,
    keywords: [
      "images to pdf",
      "jpg to pdf",
      "png to pdf",
      "photos to pdf",
      "image pdf converter",
      "combine images into pdf",
    ],
    seoTitle: "Convert Images to PDF Online | JamaicaTools",
    seoDescription:
      "Combine PNG, JPG and WEBP images into one PDF document online with JamaicaTools.",
    relatedTools: [
      "pdf-to-images",
      "merge-pdf",
      "compress-pdf",
    ],
  },

  {
    id: 19,
    slug: "pdf-to-word",
    title: "PDF to Word",
    category: "PDF Tools",
    description:
      "Convert PDF documents into editable Microsoft Word files.",
    icon: "📝",
    featured: true,
    popular: true,
    new: true,
    keywords: [
      "pdf to word",
      "pdf to docx",
      "convert pdf to word",
      "editable word document",
      "pdf document converter",
      "pdf to microsoft word",
    ],
    seoTitle: "Convert PDF to Word Online | JamaicaTools",
    seoDescription:
      "Convert PDF documents into editable Word files online with JamaicaTools.",
    relatedTools: [
      "word-to-pdf",
      "pdf-to-images",
      "compress-pdf",
    ],
  },

  {
  id: 20,
  slug: "word-to-pdf",
  title: "Word to PDF",
  category: "PDF Tools",
  description:
    "Convert Microsoft Word documents into downloadable PDF files.",
  icon: "📘",
  featured: true,
  popular: true,
  new: true,
  keywords: [
    "word to pdf",
    "docx to pdf",
    "doc to pdf",
    "convert word to pdf",
    "microsoft word pdf",
    "word document converter",
  ],
  seoTitle: "Convert Word to PDF Online | JamaicaTools",
  seoDescription:
    "Convert DOC and DOCX documents into PDF files online with JamaicaTools.",
  relatedTools: [
    "pdf-to-word",
    "merge-pdf",
    "compress-pdf",
  ],
},

{
  id: 21,
  slug: "protect-pdf",
  title: "Protect PDF",
  category: "PDF Tools",
  description:
    "Add password protection to PDF documents.",
  icon: "🔒",
  featured: true,
  popular: true,
  new: true,
  keywords: [
    "protect pdf",
    "password pdf",
    "encrypt pdf",
    "secure pdf",
    "pdf password",
    "lock pdf",
  ],
  seoTitle: "Protect PDF Online | JamaicaTools",
  seoDescription:
    "Add password protection to PDF files online with JamaicaTools.",
  relatedTools: [
    "unlock-pdf",
    "compress-pdf",
    "merge-pdf",
  ],
},


  {
    id: 22,
    slug: "unlock-pdf",
    title: "Unlock PDF",
    category: "PDF Tools",
    description:
      "Remove password protection from authorized PDF documents.",
    icon: "🔓",
    featured: true,
    popular: true,
    new: true,
    keywords: [
      "unlock pdf",
      "remove pdf password",
      "decrypt pdf",
      "pdf password remover",
      "open protected pdf",
      "unlock document",
    ],
    seoTitle: "Unlock Password-Protected PDF Online | JamaicaTools",
    seoDescription:
      "Remove password protection from authorized PDF documents online with JamaicaTools.",
    relatedTools: [
      "protect-pdf",
      "compress-pdf",
      "merge-pdf",
    ],
  },

  {
    id: 23,
    slug: "rotate-pdf",
    title: "Rotate PDF",
    category: "PDF Tools",
    description:
      "Rotate PDF pages clockwise or counterclockwise.",
    icon: "🔄",
    featured: true,
    popular: true,
    new: true,
    keywords: [
      "rotate pdf",
      "rotate pdf pages",
      "turn pdf pages",
      "pdf page rotation",
      "rotate document",
      "fix pdf orientation",
    ],
    seoTitle: "Rotate PDF Pages Online | JamaicaTools",
    seoDescription:
      "Rotate PDF pages clockwise or counterclockwise online with JamaicaTools.",
    relatedTools: [
      "organize-pdf",
      "split-pdf",
      "merge-pdf",
    ],
  },

  {
    id: 24,
    slug: "organize-pdf",
    title: "Organize PDF",
    category: "PDF Tools",
    description:
      "Reorder, remove and arrange PDF pages into the sequence you need.",
    icon: "🗂️",
    featured: true,
    popular: true,
    new: true,
    keywords: [
      "organize pdf",
      "reorder pdf pages",
      "arrange pdf pages",
      "manage pdf pages",
      "pdf page organizer",
      "sort pdf pages",
    ],
    seoTitle: "Organize PDF Pages Online | JamaicaTools",
    seoDescription:
      "Reorder, remove and arrange PDF pages online with JamaicaTools.",
    relatedTools: [
      "rotate-pdf",
      "split-pdf",
      "merge-pdf",
    ],
  },

  {
    id: 25,
    slug: "extract-pdf-pages",
    title: "Extract PDF Pages",
    category: "PDF Tools",
    description:
      "Extract specific pages from a PDF into a new document.",
    icon: "📑",
    featured: true,
    popular: true,
    new: true,
    keywords: [
      "extract pdf pages",
      "save pdf pages",
      "copy pdf pages",
      "pdf page extractor",
      "select pdf pages",
      "extract pages from pdf",
    ],
    seoTitle: "Extract PDF Pages Online | JamaicaTools",
    seoDescription:
      "Select and extract specific PDF pages into a new document online with JamaicaTools.",
    relatedTools: [
      "split-pdf",
      "organize-pdf",
      "merge-pdf",
    ],
  },

  {
    id: 26,
    slug: "delete-pdf-pages",
    title: "Delete PDF Pages",
    category: "PDF Tools",
    description:
      "Remove unwanted pages from a PDF document.",
    icon: "🗑️",
    featured: true,
    popular: true,
    new: true,
    keywords: [
      "delete pdf pages",
      "remove pdf pages",
      "erase pdf pages",
      "pdf page remover",
      "delete pages from pdf",
      "remove document pages",
    ],
    seoTitle: "Delete PDF Pages Online | JamaicaTools",
    seoDescription:
      "Remove unwanted pages from PDF documents online with JamaicaTools.",
    relatedTools: [
      "extract-pdf-pages",
      "organize-pdf",
      "split-pdf",
    ],
  },

  {
    id: 27,
    slug: "ocr-pdf",
    title: "OCR PDF",
    category: "PDF Tools",
    description:
      "Recognize text in scanned PDF documents and make it searchable.",
    icon: "🔍",
    featured: true,
    popular: true,
    new: true,
    keywords: [
      "ocr pdf",
      "scanned pdf to text",
      "searchable pdf",
      "recognize pdf text",
      "extract text from scanned pdf",
      "pdf optical character recognition",
    ],
    seoTitle: "OCR PDF Online | JamaicaTools",
    seoDescription:
      "Recognize text in scanned PDF documents and create searchable files online with JamaicaTools.",
    relatedTools: [
      "pdf-to-word",
      "pdf-to-images",
      "compress-pdf",
    ],
  },

  {
    id: 28,
    slug: "repair-pdf",
    title: "Repair PDF",
    category: "PDF Tools",
    description:
      "Attempt to recover readable content from damaged or corrupted PDF files.",
    icon: "🛠️",
    featured: false,
    popular: false,
    new: true,
    keywords: [
      "repair pdf",
      "fix corrupted pdf",
      "recover pdf",
      "damaged pdf repair",
      "restore pdf",
      "pdf recovery tool",
    ],
    seoTitle: "Repair Damaged PDF Files Online | JamaicaTools",
    seoDescription:
      "Attempt to repair damaged or corrupted PDF files online with JamaicaTools.",
    relatedTools: [
      "compress-pdf",
      "ocr-pdf",
      "pdf-to-images",
    ],
  },

  {
    id: 29,
    slug: "sign-pdf",
    title: "Sign PDF",
    category: "PDF Tools",
    description:
      "Add a signature to a PDF document.",
    icon: "✍️",
    featured: true,
    popular: true,
    new: true,
    keywords: [
      "sign pdf",
      "add signature to pdf",
      "pdf signature",
      "electronic signature",
      "sign document online",
      "pdf signing tool",
    ],
    seoTitle: "Sign PDF Documents Online | JamaicaTools",
    seoDescription:
      "Add an electronic signature to PDF documents online with JamaicaTools.",
    relatedTools: [
      "protect-pdf",
      "organize-pdf",
      "compress-pdf",
    ],
  },

  {
    id: 30,
    slug: "pdf-page-numbers",
    title: "PDF Page Numbers",
    category: "PDF Tools",
    description:
      "Add page numbers to PDF documents.",
    icon: "🔢",
    featured: true,
    popular: true,
    new: true,
    keywords: [
      "pdf page numbers",
      "add page numbers to pdf",
      "number pdf pages",
      "pdf pagination",
      "insert page numbers",
      "document page numbering",
    ],
    seoTitle: "Add Page Numbers to PDF Online | JamaicaTools",
    seoDescription:
      "Add page numbers to PDF documents online with JamaicaTools.",
    relatedTools: [
      "organize-pdf",
      "rotate-pdf",
      "sign-pdf",
    ],
  },

  {
    id: 31,
    slug: "pdf-to-excel",
    title: "PDF to Excel",
    category: "PDF Tools",
    description:
      "Convert tables and structured data from PDF documents into editable Excel spreadsheets.",
    icon: "📊",
    featured: true,
    popular: true,
    new: true,
    keywords: [
      "pdf to excel",
      "pdf to xlsx",
      "convert pdf table",
      "extract pdf data",
      "pdf spreadsheet converter",
      "pdf table to excel",
    ],
    seoTitle: "Convert PDF to Excel Online | JamaicaTools",
    seoDescription:
      "Convert tables and structured data from PDF files into editable Excel spreadsheets online.",
    relatedTools: [
      "pdf-to-word",
      "pdf-to-images",
      "ocr-pdf",
    ],
  },

  {
    id: 32,
    slug: "excel-to-pdf",
    title: "Excel to PDF",
    category: "PDF Tools",
    description:
      "Convert Microsoft Excel spreadsheets into downloadable PDF documents.",
    icon: "📗",
    featured: true,
    popular: true,
    new: true,
    keywords: [
      "excel to pdf",
      "xlsx to pdf",
      "xls to pdf",
      "convert spreadsheet to pdf",
      "microsoft excel pdf",
      "excel document converter",
    ],
    seoTitle: "Convert Excel to PDF Online | JamaicaTools",
    seoDescription:
      "Convert XLS and XLSX spreadsheets into PDF documents online with JamaicaTools.",
    relatedTools: [
      "pdf-to-excel",
      "word-to-pdf",
      "compress-pdf",
    ],
  },

  {
    id: 33,
    slug: "pdf-to-powerpoint",
    title: "PDF to PowerPoint",
    category: "PDF Tools",
    description:
      "Convert PDF pages into an editable Microsoft PowerPoint presentation.",
    icon: "📽️",
    featured: true,
    popular: true,
    new: true,
    keywords: [
      "pdf to powerpoint",
      "pdf to pptx",
      "convert pdf to slides",
      "pdf presentation converter",
      "pdf to microsoft powerpoint",
      "editable powerpoint",
    ],
    seoTitle: "Convert PDF to PowerPoint Online | JamaicaTools",
    seoDescription:
      "Convert PDF pages into editable PowerPoint presentations online with JamaicaTools.",
    relatedTools: [
      "powerpoint-to-pdf",
      "pdf-to-word",
      "pdf-to-images",
    ],
  },

  {
    id: 34,
    slug: "powerpoint-to-pdf",
    title: "PowerPoint to PDF",
    category: "PDF Tools",
    description:
      "Convert Microsoft PowerPoint presentations into downloadable PDF documents.",
    icon: "📙",
    featured: true,
    popular: true,
    new: true,
    keywords: [
      "powerpoint to pdf",
      "pptx to pdf",
      "ppt to pdf",
      "convert presentation to pdf",
      "microsoft powerpoint pdf",
      "presentation converter",
    ],
    seoTitle: "Convert PowerPoint to PDF Online | JamaicaTools",
    seoDescription:
      "Convert PPT and PPTX presentations into PDF documents online with JamaicaTools.",
    relatedTools: [
      "pdf-to-powerpoint",
      "word-to-pdf",
      "compress-pdf",
    ],
  },

  {
    id: 35,
    slug: "watermark-pdf",
    title: "Watermark PDF",
    category: "PDF Tools",
    description:
      "Add text, branding and ownership marks to PDF documents.",
    icon: "©️",
    featured: true,
    popular: true,
    new: true,
    keywords: [
      "watermark pdf",
      "add watermark to pdf",
      "pdf text watermark",
      "brand pdf",
      "protect document ownership",
      "pdf watermark tool",
    ],
    seoTitle: "Add Watermark to PDF Online | JamaicaTools",
    seoDescription:
      "Add text, branding and ownership watermarks to PDF documents online with JamaicaTools.",
    relatedTools: [
      "protect-pdf",
      "sign-pdf",
      "pdf-page-numbers",
    ],
  },

  {
    id: 36,
    slug: "pdf-to-text",
    title: "PDF to Text",
    category: "PDF Tools",
    description:
      "Extract readable text from PDF documents.",
    icon: "📄",
    featured: true,
    popular: true,
    new: true,
    keywords: [
      "pdf to text",
      "extract text from pdf",
      "pdf text extractor",
      "convert pdf to txt",
      "copy text from pdf",
      "pdf document to text",
    ],
    seoTitle: "Convert PDF to Text Online | JamaicaTools",
    seoDescription:
      "Extract readable text from PDF documents online with JamaicaTools.",
    relatedTools: [
      "ocr-pdf",
      "pdf-to-word",
      "pdf-to-images",
    ],
  },

  {
    id: 37,
    slug: "ai-writer",
    title: "AI Studio",
    category: "AI Tools",
    description:
      "Write, rewrite, summarize, generate marketing content and chat with AI.",
    icon: "✨",
    featured: true,
    popular: true,
    new: true,
    keywords: [
      "ai studio",
      "ai writer",
      "ai rewriter",
      "ai summarizer",
      "email writer",
      "ad copy generator",
      "product description generator",
      "social media caption generator",
      "youtube script generator",
      "resume writer",
      "cover letter generator",
      "ai chat assistant",
    ],
    seoTitle: "AI Studio and Content Generator | JamaicaTools",
    seoDescription:
      "Write, rewrite, summarize, generate marketing content and chat with the JamaicaTools AI Studio.",
    relatedTools: [],
  },
  {
    id: 38,
    slug: "word-counter",
    title: "Word Counter",
    category: "Everyday Tools",
    description: "Count words, characters, sentences and paragraphs, with estimated reading and speaking time.",
    icon: "📝",
    featured: false,
    popular: false,
    new: true,
    keywords: [
      "word counter",
      "character counter",
      "word count",
      "letter count",
      "reading time",
      "sentence counter"
    ],
    seoTitle: "Free Word and Character Counter",
    seoDescription: "Count words, Unicode characters, sentences and paragraphs and estimate reading and speaking time in your browser.",
    relatedTools: [
      "pdf-to-text",
      "qr-code-generator",
      "percentage-calculator"
    ]
  },
  {
    id: 39,
    slug: "percentage-calculator",
    title: "Percentage Calculator",
    category: "Everyday Tools",
    description: "Find percentages, percentage change, increases and decreases.",
    icon: "%",
    featured: false,
    popular: false,
    new: true,
    keywords: [
      "percentage calculator",
      "percent calculator",
      "percentage increase",
      "percentage decrease",
      "percent of number",
      "percentage change"
    ],
    seoTitle: "Free Percentage Calculator",
    seoDescription: "Calculate a percentage of a number, percent share, percentage change, increases and decreases without signing up.",
    relatedTools: [
      "unit-converter",
      "loan-calculator",
      "random-number-generator"
    ]
  },
  {
    id: 40,
    slug: "age-calculator",
    title: "Age Calculator",
    category: "Everyday Tools",
    description: "Calculate calendar age in years, months and days on any chosen date.",
    icon: "🎂",
    featured: false,
    popular: false,
    new: true,
    keywords: [
      "age calculator",
      "calculate age",
      "birthday calculator",
      "date of birth calculator",
      "age in days"
    ],
    seoTitle: "Free Age Calculator by Date of Birth",
    seoDescription: "Find calendar age on a selected date, including years, months, days and total elapsed days.",
    relatedTools: [
      "date-calculator",
      "unit-converter",
      "percentage-calculator"
    ]
  },
  {
    id: 41,
    slug: "date-calculator",
    title: "Date Calculator",
    category: "Everyday Tools",
    description: "Count days between two dates, or add and subtract days, weeks, months and years.",
    icon: "📅",
    featured: false,
    popular: false,
    new: true,
    keywords: [
      "date calculator",
      "days between dates",
      "date difference",
      "add days to date",
      "days from today",
      "date duration"
    ],
    seoTitle: "Date Calculator – Days Between Dates",
    seoDescription: "Calculate the number of days between dates, including both endpoints if needed, or add and subtract calendar time.",
    relatedTools: [
      "age-calculator",
      "unit-converter",
      "random-number-generator"
    ]
  },
  {
    id: 42,
    slug: "unit-converter",
    title: "Unit Converter",
    category: "Everyday Tools",
    description: "Convert length, mass, volume, area, speed, temperature and digital storage.",
    icon: "📏",
    featured: false,
    popular: false,
    new: true,
    keywords: [
      "unit converter",
      "metric converter",
      "cm to inches",
      "kg to pounds",
      "celsius to fahrenheit",
      "miles to km",
      "litres to gallons"
    ],
    seoTitle: "Free Unit Converter – Metric and Imperial",
    seoDescription: "Convert common metric, US and imperial units, temperatures and digital storage sizes directly in your browser.",
    relatedTools: [
      "percentage-calculator",
      "date-calculator",
      "image-resizer"
    ]
  },
  {
    id: 43,
    slug: "random-number-generator",
    title: "Random Number Generator",
    category: "Everyday Tools",
    description: "Generate random integers within a range, with optional unique results.",
    icon: "🎲",
    featured: false,
    popular: false,
    new: true,
    keywords: [
      "random number generator",
      "random integer",
      "random number picker",
      "random numbers",
      "random integer generator"
    ],
    seoTitle: "Free Random Number Generator",
    seoDescription: "Generate up to 1,000 random integers from a chosen inclusive range, optionally without duplicates, using browser randomness.",
    relatedTools: [
      "percentage-calculator",
      "date-calculator",
      "unit-converter"
    ]
  },
  {
    id: 44,
    slug: "qr-code-generator",
    title: "QR Code Generator",
    category: "Everyday Tools",
    description: "Create a static QR code from a link or text and download it as a PNG image.",
    icon: "▦",
    featured: false,
    popular: false,
    new: true,
    keywords: [
      "qr code generator",
      "free qr code",
      "static qr code",
      "url to qr code",
      "qr code png",
      "text qr code"
    ],
    seoTitle: "Free Static QR Code Generator",
    seoDescription: "Generate a static QR code for a link or text in your browser and download a PNG without an account or scan tracking.",
    relatedTools: [
      "image-resizer",
      "image-converter",
      "word-counter"
    ]
  },
  {
    id: 45,
    slug: "invoice-generator",
    title: "Invoice Generator",
    category: "Everyday Tools",
    description: "Create a quotation or invoice with quantities, discounts, taxes and a PDF download.",
    icon: "🧾",
    featured: false,
    popular: false,
    new: true,
    keywords: ["invoice generator", "free invoice generator", "invoice maker", "PDF invoice", "freelance invoice", "quotation generator"],
    seoTitle: "Free Invoice & Quotation Generator – Download PDF",
    seoDescription: "Create a free invoice or quotation in multiple currencies, calculate discounts, taxes and invoice balance due, then download a PDF. No account required.",
    relatedTools: ["work-hours-calculator", "percentage-calculator", "qr-code-generator"]
  },
  {
    id: 46,
    slug: "work-hours-calculator",
    title: "Work Hours & Timesheet Calculator",
    category: "Everyday Tools",
    description: "Calculate weekly work hours, breaks and overnight shifts; export a CSV or bring hours into a new invoice.",
    icon: "⏱️",
    featured: false,
    popular: false,
    new: true,
    keywords: ["hours calculator", "timecard calculator", "timesheet calculator", "work hours calculator", "time duration calculator"],
    seoTitle: "Free Work Hours Calculator – Weekly Timesheet",
    seoDescription: "Calculate work hours from start and end times, subtract unpaid breaks, handle overnight shifts and download a weekly CSV timesheet.",
    relatedTools: ["invoice-generator", "date-calculator", "percentage-calculator"]
  },
  {
    id: 47,
    slug: "tip-calculator",
    title: "Tip & Bill Split Calculator",
    category: "Everyday Tools",
    description: "Calculate a tip and split a bill evenly, with exact currency rounding.",
    icon: "🍽️",
    featured: false,
    popular: false,
    new: true,
    keywords: ["tip calculator", "bill split calculator", "restaurant tip calculator", "split bill", "gratuity calculator"],
    seoTitle: "Free Tip Calculator & Bill Split",
    seoDescription: "Calculate a tip on a full or pre-tax bill, split the total among friends and distribute rounding differences precisely in multiple currencies.",
    relatedTools: ["percentage-calculator", "currency-converter", "invoice-generator"]
  },
];

const tools = registeredTools.filter(tool => activeToolSlugs.includes(tool.slug)).map(tool => ({
  ...tool,
  relatedTools: (tool.relatedTools || []).filter(slug => activeToolSlugs.includes(slug)),
  ...(tool.slug === "compress-pdf" ? {description:"Create a smaller image-only PDF copy when possible. Selectable text and links are removed.",seoDescription:"Create an image-only compressed PDF copy in your browser; results depend on the original document."} : {}),
  ...(tool.slug === "sign-pdf" ? {title:"Add a Typed Name to PDF",description:"Add a typed name to the last page, not a certified digital signature.",seoTitle:"Add a Typed Name to PDF",seoDescription:"Add a visible typed name to a PDF without uploading it."} : {}),
}));
export default tools;
