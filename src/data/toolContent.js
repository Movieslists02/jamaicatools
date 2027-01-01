import { getFileGuide } from "./fileToolGuides.js";
import { payrollSources } from "./payrollSources.js";
import { everydayToolContent } from "./everydayToolContent.js";
const toolContent = {
  ...everydayToolContent,
  "salary-calculator": {
    reviewedDate: "August 27, 2026",
    intro:
      "The Jamaica Salary Calculator helps employees, job seekers and employers estimate how statutory payroll deductions can affect take-home pay. It is designed as a planning tool for people who want a clearer picture of the difference between gross salary and estimated net salary.",
    sections: [
      {
        heading: "How to use the Jamaica Salary Calculator",
        paragraphs: [
          "Enter your salary amount and choose the pay frequency that matches how the income is normally quoted. The calculator converts the amount into the form required for the payroll calculation and estimates the deductions included in the tool.",
          "After calculating, review the deduction breakdown instead of looking only at the final take-home amount. This helps you understand which deductions have the greatest effect on estimated net pay.",
        ],
        bullets: [
          "Use your gross salary before payroll deductions.",
          "Choose the correct weekly, fortnightly, monthly or annual frequency.",
          "Review each deduction separately.",
          "Compare the result with an actual payslip when available.",
        ],
      },
      {
        heading: "What can reduce take-home pay in Jamaica?",
        paragraphs: [
          "An employee's take-home pay may be lower than gross salary because statutory deductions and other authorized payroll deductions can be removed before payment.",
          "The exact result can vary according to current tax rules, contribution limits, employment arrangements, benefits, pension deductions and other payroll circumstances.",
        ],
        bullets: [
          "PAYE income tax",
          "National Insurance Scheme contributions",
          "National Housing Trust contributions",
          "Education Tax",
          "Pension or insurance contributions",
          "Loan repayments or other authorized deductions",
        ],
      },
      {
        heading: "Why this calculator gives an estimate",
        paragraphs: [
          "Payroll rules and thresholds can change, and an individual employee may have circumstances that a general calculator cannot fully represent.",
          "Use the result for budgeting, salary comparisons and general planning. For an official payroll figure, compare the estimate with your payslip, employer payroll department or the appropriate Jamaican authority.",
        ],
      },
    ],
    example: {
      title: "Practical example",
      paragraphs: [
        "Suppose you are comparing two job offers with different monthly salaries. Enter each gross salary separately and compare the estimated take-home amounts rather than comparing gross salary alone.",
        "This can give you a more useful basis for preparing a monthly budget, although benefits, pension arrangements and employer-specific deductions should also be considered.",
      ],
    },
    faqs: [
      {
        question: "Is the salary calculator an official payroll calculation?",
        answer:
          "No. JamaicaTools provides an estimate for planning and educational purposes. An employer's payroll system or the appropriate authority should be used when an official figure is required.",
      },
      {
        question: "Why might my payslip be different from the calculator?",
        answer:
          "Differences may result from changing thresholds, contribution limits, pension arrangements, benefits, bonuses, irregular earnings, employer deductions or other individual circumstances.",
      },
      {
        question: "Should I enter gross pay or take-home pay?",
        answer:
          "Enter gross pay before payroll deductions. The purpose of the calculator is to estimate how deductions may affect the amount remaining.",
      },
      {
        question: "Can I use this calculator when comparing job offers?",
        answer:
          "Yes. It can help compare estimated take-home pay, but also consider benefits, pension contributions, travel costs and other conditions of employment.",
      },
    ],
  },

  "income-tax-calculator": {
    reviewedDate: "August 27, 2026",
    intro:
      "The Jamaica Income Tax Calculator is designed to help users estimate taxable income, income tax and after-tax income for general planning. It can be useful when reviewing salary figures, preparing a budget or trying to understand how income tax may affect earnings.",
    sections: [
      {
        heading: "How to use the Income Tax Calculator",
        paragraphs: [
          "Enter the income amount requested by the calculator and confirm that you are using the correct pay period or annual figure.",
          "Review the calculated taxable amount, estimated tax and resulting after-tax income. These figures should be treated as estimates rather than an official tax assessment.",
        ],
      },
      {
        heading: "Taxable income is not always the same as gross income",
        paragraphs: [
          "A tax calculation may apply thresholds, exemptions or other rules before arriving at the amount on which income tax is calculated.",
          "That is why simply multiplying gross income by a tax percentage may not produce the same result as a proper calculation.",
        ],
      },
      {
        heading: "When to verify the result",
        paragraphs: [
          "Tax rules can change and individual circumstances can affect liability. Verify important tax calculations when preparing official filings, making major financial decisions or resolving a payroll discrepancy.",
        ],
      },
    ],
    example: {
      title: "Using the result for budgeting",
      paragraphs: [
        "A person preparing an annual budget can compare gross income with estimated after-tax income to avoid planning expenses around money that may not actually be available after deductions.",
        "The estimate is most useful when combined with other expected deductions and household expenses.",
      ],
    },
    faqs: [
      {
        question: "Does this calculator replace Tax Administration Jamaica?",
        answer:
          "No. It is an independent planning tool and does not replace an official assessment, tax return, employer payroll calculation or guidance from Tax Administration Jamaica.",
      },
      {
        question: "Can tax rules change?",
        answer:
          "Yes. Thresholds, rates and administrative rules can change, which is why important calculations should be checked against current official information.",
      },
      {
        question: "Can I use this for business tax?",
        answer:
          "The calculator is intended for the type of personal income calculation described on the tool page. Business taxation can involve different rules and should be handled separately.",
      },
    ],
  },

  "nis-calculator": {
    reviewedDate: "August 27, 2026",
    intro:
      "The Jamaica NIS Calculator helps users estimate National Insurance Scheme contributions for the contribution types supported by the tool. It is intended to make payroll and contribution planning easier to understand.",
    sections: [
      {
        heading: "Understanding NIS contributions",
        paragraphs: [
          "National Insurance contributions form part of Jamaica's statutory social-security system. Contribution responsibilities can differ according to employment status and the type of contributor.",
          "The calculator provides an estimate using the rules implemented in JamaicaTools, but contribution ceilings, rates and administrative requirements can change.",
        ],
      },
      {
        heading: "How to use the NIS Calculator",
        bullets: [
          "Enter the relevant earnings amount.",
          "Select the contributor type supported by the calculator.",
          "Review the estimated contribution.",
          "Verify official amounts when completing payroll or contribution records.",
        ],
      },
      {
        heading: "Why contribution estimates may differ",
        paragraphs: [
          "An actual contribution may differ because of contribution ceilings, pay frequency, employment classification, updated rules, rounding or employer payroll practices.",
        ],
      },
    ],
    example: {
      title: "Why the calculator is useful",
      paragraphs: [
        "An employee can use the estimate to better understand one of the statutory deductions appearing on a payslip.",
        "A small employer can also use an estimate as an initial payroll cross-check before confirming the required contribution through official payroll procedures.",
      ],
    },
    faqs: [
      {
        question: "Is the NIS estimate an official contribution statement?",
        answer:
          "No. It is an estimate produced by JamaicaTools. Official contribution records and requirements should be confirmed through the appropriate Jamaican authority.",
      },
      {
        question: "Can self-employed contributors use the tool?",
        answer:
          "Use the calculator only for contributor types specifically offered in its interface. Different contributor categories can be subject to different rules.",
      },
      {
        question: "Why should I check the calculation regularly?",
        answer:
          "Contribution rules and limits may change, so payroll and contribution calculations should be reviewed against current official requirements.",
      },
    ],
  },

  "loan-calculator": {
    reviewedDate: "August 27, 2026",
    intro:
      "The Loan Calculator helps users estimate loan payments, total interest and the overall cost of borrowing. It can be useful when comparing financing options before speaking with a bank, credit union, microfinance provider or other lender.",
    sections: [
      {
        heading: "How to use the Loan Calculator",
        bullets: [
          "Enter the amount you plan to borrow.",
          "Enter the interest rate requested by the calculator.",
          "Choose the repayment period.",
          "Review the estimated periodic payment.",
          "Compare total repayment and total interest, not only the payment amount.",
        ],
      },
      {
        heading: "A lower monthly payment does not always mean a cheaper loan",
        paragraphs: [
          "Extending a loan over a longer period can reduce the amount due in each payment while increasing the amount of interest paid over the life of the loan.",
          "When comparing loans, consider the payment amount, repayment period, total interest, fees and the total amount repaid.",
        ],
      },
      {
        heading: "Costs the calculator may not include",
        paragraphs: [
          "A lender may charge processing fees, insurance, legal fees, valuation fees, late-payment charges or other costs that are not represented by a basic loan calculation.",
          "Always review the lender's disclosure documents and repayment terms before accepting financing.",
        ],
      },
    ],
    example: {
      title: "Comparing two loan offers",
      paragraphs: [
        "If two lenders offer similar loan amounts, calculate each offer using its rate and repayment period. A loan with the smaller monthly payment may still cost more overall if it continues for substantially longer.",
        "Looking at total repayment helps reveal that difference.",
      ],
    },
    faqs: [
      {
        question: "Does the calculator guarantee the payment a lender will offer?",
        answer:
          "No. The result is an estimate. Actual lender calculations may include different compounding methods, fees, insurance and other charges.",
      },
      {
        question: "Should I compare loans using only the interest rate?",
        answer:
          "No. Consider the interest rate together with fees, repayment period, payment frequency and total amount repayable.",
      },
      {
        question: "Can this calculator tell me whether I can afford a loan?",
        answer:
          "It can estimate the payment, but affordability also depends on your income, existing debts, living expenses, emergency savings and other financial obligations.",
      },
    ],
  },

  "currency-converter": {
    reviewedDate: "August 27, 2026",
    intro:
      "The JamaicaTools Currency Converter helps users compare Jamaican dollars with supported international currencies. It is useful for travel planning, online shopping, remittances, invoices and general currency comparisons.",
    sections: [
      {
        heading: "How to use the Currency Converter",
        paragraphs: [
          "Choose the currency you are converting from, select the destination currency and enter the amount. The tool then calculates the converted value using the exchange-rate information available to it.",
          "Treat the result as a reference amount rather than a guaranteed transaction price.",
        ],
      },
      {
        heading: "Why your bank or cambio may show a different amount",
        paragraphs: [
          "Financial institutions and foreign-exchange providers can apply buying rates, selling rates, spreads, service fees and other charges.",
          "As a result, the amount received in a real transaction may differ from a general market conversion.",
        ],
      },
      {
        heading: "When currency estimates are useful",
        bullets: [
          "Estimating the Jamaican-dollar cost of an online purchase.",
          "Preparing a travel budget.",
          "Comparing an overseas invoice with local funds.",
          "Estimating the value of a remittance.",
          "Performing general USD, JMD, CAD, GBP or EUR comparisons.",
        ],
      },
    ],
    example: {
      title: "Planning an overseas purchase",
      paragraphs: [
        "Before paying an invoice priced in another currency, convert the amount to Jamaican dollars to estimate the local cost.",
        "Then allow for card fees, bank charges and the provider's actual exchange rate before deciding how much money will be required.",
      ],
    },
    faqs: [
      {
        question: "Is the displayed rate guaranteed by my bank?",
        answer:
          "No. Banks, card providers, cambios and money-transfer services may use different transaction rates and fees.",
      },
      {
        question: "Why do buying and selling rates differ?",
        answer:
          "Foreign-exchange providers commonly apply a spread between the rate at which they buy a currency and the rate at which they sell it.",
      },
      {
        question: "Can exchange rates change during the day?",
        answer:
          "Yes. Currency markets and provider rates can change, so an earlier estimate may differ from the rate available when a transaction is completed.",
      },
    ],
  },
  "bmi-calculator": {
    reviewedDate: "August 27, 2026",
    intro:
      "The BMI Calculator helps adults estimate Body Mass Index using height and weight. BMI is a screening measurement that can provide general information about weight relative to height, but it cannot diagnose a health condition or describe a person's complete health.",
    sections: [
      {
        heading: "How to use the BMI Calculator",
        paragraphs: [
          "Enter your height and weight using the measurement system supported by the calculator. Check that the values and units are correct before calculating your result.",
          "The calculator uses those measurements to estimate your Body Mass Index and display the corresponding general BMI category.",
        ],
        bullets: [
          "Use your current height and weight.",
          "Check the selected units before calculating.",
          "Read the BMI number together with its general category.",
          "Do not use BMI alone to make a medical diagnosis.",
        ],
      },
      {
        heading: "What BMI measures",
        paragraphs: [
          "Body Mass Index compares weight with height using a standard mathematical formula. It is commonly used as a population-level screening measure because it is simple and does not require specialized equipment.",
          "BMI does not directly measure body fat, muscle mass, bone density or fat distribution. Two people with the same BMI can therefore have very different body compositions.",
        ],
      },
      {
        heading: "Understanding BMI categories",
        paragraphs: [
          "BMI categories are broad screening ranges rather than individual diagnoses. A result can provide a starting point for discussing weight and health, but it should be interpreted alongside other relevant information.",
          "Age, muscle mass, pregnancy, medical conditions, body composition and other factors can affect how useful BMI is for a particular person.",
        ],
      },
      {
        heading: "When BMI may be less informative",
        bullets: [
          "People with unusually high muscle mass.",
          "Pregnant individuals.",
          "Children and teenagers, who require age- and sex-specific assessment methods.",
          "People whose medical condition affects body composition or fluid balance.",
          "Anyone requiring an individualized medical or nutritional assessment.",
        ],
      },
    ],
    example: {
      title: "Using BMI as a starting point",
      paragraphs: [
        "If a calculated BMI falls outside a general reference range, the number does not by itself explain why. A healthcare professional may consider waist measurement, blood pressure, medical history, laboratory results, activity level and other factors.",
        "The most useful way to treat BMI is as one screening measurement rather than a complete health assessment.",
      ],
    },
    faqs: [
      {
        question: "Does BMI directly measure body fat?",
        answer:
          "No. BMI is calculated from height and weight. It does not directly measure body-fat percentage or distinguish fat from muscle.",
      },
      {
        question: "Can BMI diagnose obesity or another medical condition?",
        answer:
          "BMI can be used as a screening measure, but a calculator cannot diagnose a medical condition. Individual health assessment should be performed by an appropriately qualified healthcare professional.",
      },
      {
        question: "Is BMI suitable for children?",
        answer:
          "Adult BMI categories should not simply be applied to children and teenagers. Pediatric assessment normally considers age and sex as well as growth patterns.",
      },
      {
        question: "Why might an athletic person have a high BMI?",
        answer:
          "Muscle contributes to body weight. A muscular person may therefore have a higher BMI even when their body-fat level is not unusually high.",
      },
    ],
  },

  "background-remover": {
    reviewedDate: "August 27, 2026",
    intro:
      "The Background Remover helps separate the main subject of an image from its background so you can create a cleaner graphic or transparent image. This is useful for product photographs, profile images, promotional graphics, social media posts and website content.",
    sections: [
      {
        heading: "How to get a better background removal",
        paragraphs: [
          "Choose an image where the main subject is clearly visible and reasonably different from the background. Strong contrast and clear edges generally make subject separation easier.",
          "After processing, inspect detailed areas such as hair, clothing edges, transparent objects and shadows before using the result.",
        ],
        bullets: [
          "Use a clear, reasonably sharp source image.",
          "Avoid extremely busy backgrounds when possible.",
          "Check fine edges after processing.",
          "Keep the original image as a backup.",
        ],
      },
      {
        heading: "When a transparent background is useful",
        bullets: [
          "Product listings and catalog graphics.",
          "Website hero images and promotional banners.",
          "Profile pictures and staff photographs.",
          "Logos and branded graphics.",
          "Social media and presentation designs.",
        ],
      },
      {
        heading: "Why some images are harder to process",
        paragraphs: [
          "Fine hair, fur, reflections, glass, smoke, shadows and areas with very similar foreground and background colours can make automatic separation more difficult.",
          "The result should always be visually inspected before professional or commercial use.",
        ],
      },
      {
        heading: "Image privacy and responsible use",
        paragraphs: [
          "Only process images that you own or are authorized to use. Avoid uploading confidential or sensitive photographs unless you understand how the selected tool processes the file.",
          "Keep an original copy because image-processing operations can change pixels, transparency and edge detail.",
        ],
      },
    ],
    example: {
      title: "Preparing a product photo",
      paragraphs: [
        "A small business can photograph a product against a simple background, remove that background and use the transparent result on a website or promotional graphic.",
        "After removal, inspect the product edges and export in a format that supports transparency when transparency is required.",
      ],
    },
    faqs: [
      {
        question: "Which image format is best for transparency?",
        answer:
          "PNG and some modern image formats support transparency. JPG does not preserve a transparent background.",
      },
      {
        question: "Why are parts of the subject sometimes removed?",
        answer:
          "Automatic background detection can struggle when the subject and background have similar colours or when edges are fine, transparent or blurred.",
      },
      {
        question: "Should I delete my original image?",
        answer:
          "No. Keep the original file so you can repeat the process or make different edits later.",
      },
    ],
  },

  "image-compressor": {
    reviewedDate: "August 27, 2026",
    intro:
      "The Image Compressor reduces image file size so photographs and graphics can be easier to upload, email, store and deliver on websites. The goal is to reduce unnecessary data while keeping enough visual quality for the intended use.",
    sections: [
      {
        heading: "Why image compression matters",
        paragraphs: [
          "Large image files use more storage and take longer to transfer. On websites, unnecessarily large images can also slow page loading, particularly for visitors using mobile connections.",
          "Compression can reduce file size substantially, but stronger compression can also reduce visual quality.",
        ],
      },
      {
        heading: "How to choose an appropriate compression level",
        paragraphs: [
          "The best setting depends on how the image will be used. A website thumbnail normally does not require the same detail as a photograph prepared for high-quality printing.",
          "Compare the processed image with the original and choose the smallest version that still looks acceptable for its purpose.",
        ],
        bullets: [
          "Use moderate compression for ordinary website photographs.",
          "Inspect text and sharp edges carefully in screenshots and graphics.",
          "Keep a high-quality original before compressing.",
          "Resize oversized dimensions as well as compressing the file.",
        ],
      },
      {
        heading: "Compression and image formats",
        paragraphs: [
          "JPG is commonly efficient for photographs, PNG is useful for transparency and sharp graphics, and WEBP can provide efficient modern web delivery.",
          "Changing format can sometimes reduce file size more effectively than repeatedly compressing the same format.",
        ],
      },
    ],
    example: {
      title: "Preparing an image for a website",
      paragraphs: [
        "Suppose a camera photograph is several megabytes but will only appear inside a medium-sized website card. Resize it to practical display dimensions and then compress it.",
        "This can reduce download size dramatically without requiring visitors to download detail they cannot see on the page.",
      ],
    },
    faqs: [
      {
        question: "Does compression always reduce image quality?",
        answer:
          "Lossy compression can remove image information, while lossless methods aim to preserve it. The visible impact depends on the format and compression strength.",
      },
      {
        question: "Should I compress an image more than once?",
        answer:
          "Repeated lossy compression can progressively reduce quality. It is usually better to keep the original and create new compressed versions from that source.",
      },
      {
        question: "Will compression change image dimensions?",
        answer:
          "Compression and resizing are different operations. A compressor may reduce file size without changing pixel dimensions unless resizing is also included.",
      },
    ],
  },

  "image-converter": {
    reviewedDate: "August 27, 2026",
    intro:
      "The Image Converter changes an image from one supported file format to another. Converting formats can improve compatibility, enable transparency, reduce file size or prepare an image for a particular website, document or application.",
    sections: [
      {
        heading: "Choosing the right image format",
        bullets: [
          "JPG is commonly suitable for photographs.",
          "PNG is useful for transparency, logos and sharp graphics.",
          "WEBP is useful for efficient modern web delivery.",
          "Keep the original file when compatibility or quality is important.",
        ],
      },
      {
        heading: "Conversion does not improve a poor source image",
        paragraphs: [
          "Changing a file extension or format cannot restore detail that is missing from the original image. A low-resolution or heavily compressed image remains limited by its source quality.",
          "Converting from a lossy format to a lossless format also does not recreate information that was already discarded.",
        ],
      },
      {
        heading: "Transparency and format compatibility",
        paragraphs: [
          "Not every image format supports transparency. If an image with a transparent background is converted to a format without transparency support, the transparent area may be replaced by a solid background.",
          "Check the converted result before publishing or deleting the original.",
        ],
      },
    ],
    example: {
      title: "Converting a logo for website use",
      paragraphs: [
        "A business may receive a logo in PNG format but need a smaller modern web version. Converting an appropriate copy to WEBP can be useful for website delivery.",
        "The original logo should still be retained as the master copy.",
      ],
    },
    faqs: [
      {
        question: "Can converting an image make it higher resolution?",
        answer:
          "No. Conversion changes the file representation but does not create genuine source detail that was not present before.",
      },
      {
        question: "Will JPG preserve transparency?",
        answer:
          "No. JPG does not support transparent pixels.",
      },
      {
        question: "Why can file size change after conversion?",
        answer:
          "Different image formats use different compression methods and store image information differently, so the same visual image can have very different file sizes.",
      },
    ],
  },

  "image-resizer": {
    reviewedDate: "August 27, 2026",
    intro:
      "The Image Resizer changes the pixel dimensions of an image. Resizing is useful when preparing photographs and graphics for websites, social media, email, online forms or applications that require specific dimensions.",
    sections: [
      {
        heading: "Pixels and image dimensions",
        paragraphs: [
          "Digital image dimensions are commonly described as width by height in pixels. An image that is much larger than necessary contains extra pixel data that can increase file size.",
          "Reducing dimensions can therefore be one of the most effective ways to prepare an oversized photograph for online use.",
        ],
      },
      {
        heading: "Preserve the aspect ratio",
        paragraphs: [
          "The aspect ratio describes the relationship between width and height. Preserving it prevents an image from becoming unnaturally stretched or squeezed.",
          "If a specific shape is required, cropping may be more appropriate than forcing the image into unrelated dimensions.",
        ],
      },
      {
        heading: "Avoid unnecessary enlargement",
        paragraphs: [
          "Increasing pixel dimensions does not automatically increase real detail. Enlarging a small source image can make it appear soft or pixelated.",
          "For best quality, begin with the highest-quality source available and resize downward when practical.",
        ],
      },
    ],
    example: {
      title: "Resizing a camera photo for online use",
      paragraphs: [
        "A photograph captured at several thousand pixels wide may be unnecessary for a website area displayed at a fraction of that size.",
        "Creating a properly sized copy can reduce bandwidth while keeping the original high-resolution photograph available for other uses.",
      ],
    },
    faqs: [
      {
        question: "Does resizing reduce file size?",
        answer:
          "Reducing pixel dimensions often reduces file size because fewer pixels need to be stored, although the exact result also depends on format and compression.",
      },
      {
        question: "Why does my image look stretched?",
        answer:
          "The width and height may have been changed without preserving the original aspect ratio.",
      },
      {
        question: "Can resizing restore detail to a small image?",
        answer:
          "No. Enlargement can create more pixels through interpolation, but it cannot recreate genuine source detail that was never captured.",
      },
    ],
  },

  "crop-image": {
    reviewedDate: "August 27, 2026",
    intro:
      "The Image Cropper removes unwanted outer areas from an image so the composition can focus on the important subject. Cropping is useful for profile photos, product images, website graphics, documents and social-media layouts.",
    sections: [
      {
        heading: "Cropping changes composition",
        paragraphs: [
          "Cropping is more than reducing image size. It changes what appears inside the frame and can make the main subject clearer or adapt an image to a required shape.",
          "Before cropping, consider whether important context, text or visual information near the edges needs to remain visible.",
        ],
      },
      {
        heading: "Common reasons to crop an image",
        bullets: [
          "Remove distracting background areas.",
          "Create a profile or passport-style composition.",
          "Prepare a product image.",
          "Match a website or social-media aspect ratio.",
          "Remove blank borders from a scanned image.",
        ],
      },
      {
        heading: "Keep enough resolution",
        paragraphs: [
          "Cropping removes pixels. A very tight crop from a small image can leave too little resolution for the intended display or print size.",
          "Use the highest-quality original available and inspect the cropped result at the size where it will actually be used.",
        ],
      },
    ],
    example: {
      title: "Preparing a profile photograph",
      paragraphs: [
        "A portrait containing a large amount of background can be cropped so the person's head and shoulders occupy more of the frame.",
        "The resulting image may then be resized separately to the exact dimensions required by the destination.",
      ],
    },
    faqs: [
      {
        question: "Is cropping the same as resizing?",
        answer:
          "No. Cropping removes parts of the image, while resizing changes the pixel dimensions of the remaining image.",
      },
      {
        question: "Can I recover an area after cropping?",
        answer:
          "Keep the original image. Once a cropped copy is saved without the original data, the removed area may not be recoverable from that copy.",
      },
      {
        question: "Why is my cropped image lower resolution?",
        answer:
          "Cropping removes pixels from the original frame, so an aggressive crop can leave fewer pixels available.",
      },
    ],
  },

  "rotate-flip-image": {
    reviewedDate: "August 27, 2026",
    intro:
      "The Rotate and Flip Image tool helps correct orientation or mirror an image horizontally or vertically. It is useful for photographs captured sideways, scanned pages, design elements and images that need a different visual direction.",
    sections: [
      {
        heading: "Rotation and flipping are different",
        paragraphs: [
          "Rotation turns the entire image around its centre, commonly in 90-degree steps. Flipping mirrors the image across a horizontal or vertical axis.",
          "Use rotation to correct orientation and flipping when a mirrored composition is actually intended.",
        ],
      },
      {
        heading: "Be careful when flipping text and symbols",
        paragraphs: [
          "A horizontal or vertical flip can make text, numbers, logos and directional symbols appear backwards.",
          "Always inspect the processed image if it contains writing, road signs, branded material or other direction-sensitive information.",
        ],
      },
      {
        heading: "Common uses",
        bullets: [
          "Correct a sideways phone photograph.",
          "Fix the orientation of a scanned image.",
          "Mirror a design element.",
          "Adjust an image before combining it with other graphics.",
        ],
      },
    ],
    example: {
      title: "Correcting a scanned document image",
      paragraphs: [
        "If a scanned page appears sideways, rotate it until the text has the correct orientation before converting or combining it into another document.",
        "Check the result carefully before sharing the finished file.",
      ],
    },
    faqs: [
      {
        question: "Does rotating an image change its content?",
        answer:
          "The visual orientation changes, while the underlying subject remains the same. Depending on the file-processing method, metadata or dimensions may also be affected.",
      },
      {
        question: "Why is text backwards after flipping?",
        answer:
          "Flipping mirrors all pixels, including letters and numbers.",
      },
      {
        question: "Should I keep the original image?",
        answer:
          "Yes. Keeping an untouched original allows you to reverse editing decisions later.",
      },
    ],
  },

  "watermark-image": {
    reviewedDate: "August 27, 2026",
    intro:
      "The Image Watermark tool places visible text or branding over an image. Watermarks can help identify ownership, show attribution, label previews or discourage casual unauthorized reuse.",
    sections: [
      {
        heading: "What a watermark can and cannot do",
        paragraphs: [
          "A watermark can make ownership or attribution more visible, but it does not guarantee that an image cannot be copied, edited or removed.",
          "Treat watermarking as one part of a broader content-protection and branding strategy rather than complete technical protection.",
        ],
      },
      {
        heading: "Choosing watermark placement",
        paragraphs: [
          "A watermark placed near an edge may be less distracting but easier to crop out. A watermark placed across important image detail may be harder to remove but can reduce visual quality.",
          "Choose opacity, position and size according to whether the image is a public preview, portfolio sample, product image or finished graphic.",
        ],
      },
      {
        heading: "Keep an unwatermarked master copy",
        paragraphs: [
          "Apply watermarks to copies rather than permanently altering the only high-quality version of an image.",
          "This allows future exports with different branding, sizes or licensing requirements.",
        ],
      },
    ],
    example: {
      title: "Sharing a portfolio preview",
      paragraphs: [
        "A photographer or designer can place a subtle brand name over a lower-resolution preview before posting it publicly.",
        "The original high-quality image can remain stored separately for authorized delivery.",
      ],
    },
    faqs: [
      {
        question: "Does a watermark prevent people from copying an image?",
        answer:
          "No. A visible watermark may discourage casual reuse or identify ownership, but it is not a guarantee against copying or editing.",
      },
      {
        question: "Where should I place a watermark?",
        answer:
          "Placement depends on the purpose. Edge placement is less intrusive, while central placement can be harder to remove but may cover important content.",
      },
      {
        question: "Should I watermark my original file?",
        answer:
          "It is generally safer to keep an unwatermarked master and create separate watermarked copies.",
      },
    ],
  },
  "merge-pdf": {
    reviewedDate: "August 27, 2026",
    intro:
      "The Merge PDF tool combines multiple PDF files into one document. It is useful when separate pages, forms, reports, receipts or scanned documents need to be organized into a single file for easier storage, printing, emailing or submission.",
    sections: [
      {
        heading: "How to merge PDF files",
        paragraphs: [
          "Select the PDF files you want to combine and arrange them in the order they should appear in the final document. Review the order carefully before creating the merged file.",
          "After the merge is complete, open the finished PDF and confirm that every source file is included and appears in the correct sequence."
        ],
        bullets: [
          "Choose only the files you intend to combine.",
          "Arrange them in the correct order.",
          "Create the merged PDF.",
          "Open and review the finished document before sharing it."
        ]
      },
      {
        heading: "When merging PDFs is useful",
        bullets: [
          "Combining application documents into one submission.",
          "Joining scanned pages of a contract or form.",
          "Creating one report from several PDF sections.",
          "Combining receipts, invoices or supporting documents.",
          "Preparing a single file for email or cloud storage."
        ]
      },
      {
        heading: "Check page order and readability",
        paragraphs: [
          "Merging files does not automatically correct page orientation, missing pages, poor scans or unreadable content. Check the individual files before combining them.",
          "If a source PDF contains blank pages or pages in the wrong order, correct those issues first when practical."
        ]
      }
    ],
    example: {
      title: "Preparing one application file",
      paragraphs: [
        "Suppose an application requires an identification page, a supporting letter and a completed form. Instead of sending three separate PDFs, you can combine them into one document in the required order.",
        "Before submitting, open the merged file and confirm that all pages are present and readable."
      ]
    },
    faqs: [
      {
        question: "Will merging PDFs change the text inside the files?",
        answer:
          "Normally, merging combines the existing PDF pages into one document. However, file structure, metadata or internal PDF properties may change depending on the processing method."
      },
      {
        question: "Can I change the order of files before merging?",
        answer:
          "Yes, when the tool provides ordering controls. Make sure the sequence is correct before creating the final PDF."
      },
      {
        question: "Should I keep the original PDFs?",
        answer:
          "Yes. Keep the original source files until you have checked the merged result."
      }
    ]
  },

  "split-pdf": {
    reviewedDate: "August 27, 2026",
    intro:
      "The Split PDF tool separates selected pages or page ranges from a PDF into smaller files. It is useful when only part of a document needs to be shared, stored or processed separately.",
    sections: [
      {
        heading: "How to split a PDF",
        paragraphs: [
          "Choose the PDF and select the page or page range you want to separate. Review the selected pages before creating the output.",
          "After splitting, open the new file and confirm that the correct pages were extracted."
        ]
      },
      {
        heading: "Why splitting a PDF can help",
        bullets: [
          "Share only the relevant section of a large document.",
          "Separate chapters or sections into individual files.",
          "Extract supporting pages for an application.",
          "Reduce the size of a document by keeping only needed pages.",
          "Organize scanned documents into smaller groups."
        ]
      },
      {
        heading: "Be careful with page numbering",
        paragraphs: [
          "Displayed page numbers in a PDF viewer may not always match printed page numbers inside the document. Check the actual page content before selecting a range.",
          "Always inspect the finished output before deleting or discarding the original PDF."
        ]
      }
    ],
    example: {
      title: "Extracting supporting pages",
      paragraphs: [
        "If a 40-page PDF contains only five pages needed for an application, you can split those pages into a smaller document instead of sending the full file.",
        "This can make the submission easier to review and reduce unnecessary file size."
      ]
    },
    faqs: [
      {
        question: "Does splitting a PDF delete pages from the original?",
        answer:
          "The tool should create a new output file rather than altering the original source. Keep the original until you confirm the result."
      },
      {
        question: "Can I split one PDF into several files?",
        answer:
          "That depends on the specific controls provided by the tool. Some workflows allow multiple page ranges or repeated exports."
      },
      {
        question: "Why should I check page numbers carefully?",
        answer:
          "PDF viewer numbering and printed page labels may differ, so it is best to confirm the actual page content before exporting."
      }
    ]
  },

  "compress-pdf": {
    reviewedDate: "August 27, 2026",
    intro:
      "The Compress PDF tool reduces PDF file size so documents can be easier to upload, email, store or share. Compression is especially useful for scanned documents and PDFs containing large images.",
    sections: [
      {
        heading: "Why PDF files become large",
        paragraphs: [
          "PDF files can become large when they contain high-resolution photographs, scanned pages, embedded fonts, detailed graphics or many individual pages.",
          "A large PDF may be rejected by an upload form, take longer to send or use more storage than necessary."
        ]
      },
      {
        heading: "Compression can affect quality",
        paragraphs: [
          "Stronger compression may reduce image quality or alter visual detail. Text should remain readable and important signatures, stamps or images should still be clear.",
          "Use the lowest level of compression that achieves the file size you need."
        ]
      },
      {
        heading: "How to get a better compressed PDF",
        bullets: [
          "Remove unnecessary pages before compressing.",
          "Use properly sized images before creating the PDF.",
          "Avoid repeatedly compressing the same file.",
          "Check text, images and signatures after compression.",
          "Keep the original document as a backup."
        ]
      }
    ],
    example: {
      title: "Preparing a PDF for an online application",
      paragraphs: [
        "If an application portal allows a maximum file size and your scanned PDF is too large, compress the document and then confirm that all text remains readable.",
        "If the result is still too large, consider removing unnecessary pages or reducing oversized source images before trying again."
      ]
    },
    faqs: [
      {
        question: "Will compression always reduce the file size?",
        answer:
          "Usually, but the amount of reduction depends on how the original PDF was created and what content it contains."
      },
      {
        question: "Can compression make a PDF unreadable?",
        answer:
          "Very strong compression can reduce visual quality, especially in scanned pages and images. Always inspect the output."
      },
      {
        question: "Should I compress the same PDF repeatedly?",
        answer:
          "Repeated processing may reduce quality further. It is usually better to keep the original and create new compressed copies from it."
      }
    ]
  },

  "pdf-to-images": {
    reviewedDate: "August 27, 2026",
    intro:
      "The PDF to Images tool converts PDF pages into image files. This can be useful when a page needs to be inserted into a presentation, shared as a picture, edited in an image workflow or used in a design.",
    sections: [
      {
        heading: "How PDF pages become images",
        paragraphs: [
          "Each selected PDF page is rendered as an image. The resulting image no longer behaves like a normal PDF page with selectable text unless optical character recognition or another text extraction process is used separately.",
          "Image quality depends on the resolution and format used during conversion."
        ]
      },
      {
        heading: "When PDF-to-image conversion is useful",
        bullets: [
          "Creating an image preview of a PDF page.",
          "Using a page inside a presentation or graphic.",
          "Sharing one page through an image-based platform.",
          "Preparing a page for image annotation.",
          "Creating thumbnails or visual previews."
        ]
      },
      {
        heading: "Text and accessibility considerations",
        paragraphs: [
          "When a text-based PDF is converted to an image, the text may no longer be selectable or searchable.",
          "If the final image will be published online, consider providing appropriate alternative text or another accessible version where needed."
        ]
      }
    ],
    example: {
      title: "Using a PDF page in a presentation",
      paragraphs: [
        "If a report contains one chart you want to show in a presentation, you can convert that page to an image and place the result on the slide.",
        "Check the converted image at presentation size to make sure labels and text remain readable."
      ]
    },
    faqs: [
      {
        question: "Will the text remain selectable after conversion?",
        answer:
          "No. Once the page is rendered as an image, the text normally becomes part of the image pixels."
      },
      {
        question: "Which image format should I use?",
        answer:
          "The best format depends on the intended use. PNG is often suitable for text and sharp graphics, while JPG can be more efficient for photographic pages."
      },
      {
        question: "Can image quality change during conversion?",
        answer:
          "Yes. Resolution and output settings can affect sharpness, readability and file size."
      }
    ]
  },

  "images-to-pdf": {
    reviewedDate: "August 27, 2026",
    intro:
      "The Images to PDF tool combines image files into a PDF document. It is useful for turning photographs, receipts, scanned pages, forms or screenshots into one shareable file.",
    sections: [
      {
        heading: "Prepare images before creating the PDF",
        paragraphs: [
          "Check that each image is upright, readable and cropped appropriately before conversion. If the images represent document pages, arrange them in the correct sequence first.",
          "Very large source images can produce a large PDF, so resizing or compression may be useful before conversion."
        ]
      },
      {
        heading: "Common uses",
        bullets: [
          "Combine scanned pages into one document.",
          "Turn receipts into a single expense file.",
          "Create a PDF from photographed forms.",
          "Combine screenshots into one report.",
          "Prepare multiple images for email or submission."
        ]
      },
      {
        heading: "Check the final PDF",
        paragraphs: [
          "After conversion, open the PDF and confirm that all images are present, correctly oriented and in the intended order.",
          "Check that important text remains readable and that the file size is acceptable for its intended destination."
        ]
      }
    ],
    example: {
      title: "Creating a PDF from photographed pages",
      paragraphs: [
        "Suppose you photographed four pages of a signed document. Rotate and crop each image first, arrange them in page order and then convert them into one PDF.",
        "Open the final file before sending it to make sure every page is clear."
      ]
    },
    faqs: [
      {
        question: "Why is my PDF very large?",
        answer:
          "High-resolution images can create a large PDF. Resize or compress the source images when a smaller file is required."
      },
      {
        question: "Can I control the page order?",
        answer:
          "When ordering controls are available, arrange the images before creating the PDF."
      },
      {
        question: "Will text in the images become searchable?",
        answer:
          "Not automatically. Text inside an image remains image content unless OCR or another text-recognition process is applied."
      }
    ]
  },
  "pdf-to-word": {
    reviewedDate: "August 27, 2026",
    intro:
      "The PDF to Word tool converts a PDF document into an editable Word-format file. It can be useful when text, headings, tables or other content from a PDF needs to be revised, reused or incorporated into a new document.",
    sections: [
      {
        heading: "What to expect from PDF-to-Word conversion",
        paragraphs: [
          "PDF and Word documents store page content differently. A PDF is designed primarily to preserve a fixed page appearance, while a Word document is designed for editing and flowing text.",
          "Because of this difference, conversion may not reproduce every font, table, image, margin or page break exactly as it appeared in the original PDF."
        ]
      },
      {
        heading: "Documents that usually convert more cleanly",
        bullets: [
          "PDFs containing selectable digital text.",
          "Documents with simple headings and paragraphs.",
          "Files with straightforward tables and page layouts.",
          "PDFs that were originally created from office documents."
        ]
      },
      {
        heading: "Scanned PDFs may require OCR",
        paragraphs: [
          "A scanned PDF may contain photographs of pages rather than actual selectable text. Converting that type of document may require optical character recognition before the words can become editable.",
          "OCR results should always be reviewed because recognition errors can occur in names, numbers, punctuation and poorly scanned text."
        ]
      },
      {
        heading: "Review formatting after conversion",
        paragraphs: [
          "Inspect headings, lists, tables, page breaks, images, headers and footers after opening the converted Word file.",
          "Important professional, academic or legal documents should be checked carefully before the converted version is relied upon."
        ]
      }
    ],
    example: {
      title: "Editing an old PDF report",
      paragraphs: [
        "Suppose you have a previous report available only as a PDF and need to update several paragraphs. Converting it to Word can provide an editable starting point instead of recreating the document manually.",
        "After conversion, compare the Word file with the original PDF and correct any formatting or text-recognition problems."
      ]
    },
    faqs: [
      {
        question: "Will the Word file look exactly like the PDF?",
        answer:
          "Not always. Complex layouts, fonts, columns, tables and graphics may shift because PDF and Word use different document structures."
      },
      {
        question: "Why can't I edit text from some PDFs?",
        answer:
          "The PDF may contain scanned page images instead of actual text. OCR may be needed to recognize the words."
      },
      {
        question: "Should I keep the original PDF?",
        answer:
          "Yes. Keep the source PDF so you can compare the converted document and recover anything that did not convert correctly."
      }
    ]
  },

  "word-to-pdf": {
    reviewedDate: "August 27, 2026",
    intro:
      "The Word to PDF tool converts a Word document into a PDF so its layout can be shared in a more consistent fixed-page format. PDFs are commonly used for resumes, reports, letters, forms, invoices and documents intended for printing or submission.",
    sections: [
      {
        heading: "Why convert a Word document to PDF",
        paragraphs: [
          "Word documents can display differently depending on installed fonts, software versions and page settings. PDF is designed to preserve the intended page layout more consistently.",
          "A PDF can therefore be useful when the recipient needs to view or print the document rather than continue editing it."
        ]
      },
      {
        heading: "Check the Word document before conversion",
        bullets: [
          "Review spelling and final text.",
          "Confirm page margins and page breaks.",
          "Check that fonts and images display correctly.",
          "Remove comments or tracked changes that should not be shared.",
          "Confirm headers, footers and page numbers."
        ]
      },
      {
        heading: "Review the resulting PDF",
        paragraphs: [
          "Open the PDF after conversion and inspect every page. Look for shifted text, missing images, incorrect page breaks or substituted fonts.",
          "A successful conversion should still be checked before an important submission."
        ]
      }
    ],
    example: {
      title: "Submitting a resume as a PDF",
      paragraphs: [
        "A resume prepared in Word can be converted to PDF before emailing or uploading it to an employer. This reduces the chance that the document layout will change when viewed on another computer.",
        "Open the PDF after conversion and confirm that contact details, headings and page breaks remain correct."
      ]
    },
    faqs: [
      {
        question: "Why use PDF instead of sending the Word file?",
        answer:
          "PDF generally preserves the finished page layout more consistently and is convenient when the recipient does not need to edit the document."
      },
      {
        question: "Can fonts change during conversion?",
        answer:
          "They can if a font is unavailable, unsupported or not embedded correctly. Always inspect the finished PDF."
      },
      {
        question: "Will comments and tracked changes appear in the PDF?",
        answer:
          "That depends on the source document and conversion settings. Remove information that should not be shared before converting."
      }
    ]
  },

  "protect-pdf": {
    reviewedDate: "August 27, 2026",
    intro:
      "The Protect PDF tool helps apply password protection to a PDF document so opening the file requires the chosen password. Password protection can reduce casual unauthorized access when a document must be stored or shared.",
    sections: [
      {
        heading: "Choose a strong password",
        paragraphs: [
          "A weak or easily guessed password provides limited protection. Use a password that is difficult to predict and different from passwords used for important online accounts.",
          "Store the password securely because JamaicaTools cannot guarantee recovery of a password you forget."
        ],
        bullets: [
          "Use a sufficiently long password.",
          "Avoid names, birthdays and obvious words.",
          "Do not reuse an important account password.",
          "Share the password separately from the protected document when practical."
        ]
      },
      {
        heading: "Password protection has limitations",
        paragraphs: [
          "Protecting a PDF does not guarantee that information can never be copied, photographed, recovered or disclosed.",
          "Highly confidential information may require stronger organizational, legal and technical controls beyond a PDF password."
        ]
      },
      {
        heading: "Keep an unprotected backup",
        paragraphs: [
          "Keep a secure original or master copy before applying password protection. This helps prevent permanent loss if the protected file becomes damaged or the password is forgotten.",
          "Do not store the unprotected copy in a location that defeats the purpose of protecting the shared version."
        ]
      }
    ],
    example: {
      title: "Sending a document with limited access",
      paragraphs: [
        "A business may need to send a document intended for one recipient. A password-protected PDF can add a basic access barrier.",
        "The document and password can be delivered through separate communication channels when appropriate."
      ]
    },
    faqs: [
      {
        question: "Does a PDF password guarantee complete security?",
        answer:
          "No. Password protection can reduce unauthorized access but should not be treated as absolute protection for highly sensitive information."
      },
      {
        question: "What happens if I forget the password?",
        answer:
          "Password recovery may not be possible. Keep a secure original file and store important passwords safely."
      },
      {
        question: "Should I send the password in the same email as the PDF?",
        answer:
          "For sensitive documents, using a separate communication channel for the password can provide an additional practical safeguard."
      }
    ]
  },

  "unlock-pdf": {
    reviewedDate: "August 27, 2026",
    intro:
      "The Unlock PDF tool removes supported password protection or access restrictions from a PDF when you are authorized to do so and have the required password or permission. It is intended for lawful use on documents you own or are permitted to modify.",
    sections: [
      {
        heading: "Use this tool only with authorization",
        paragraphs: [
          "Removing document protection should be done only when you own the PDF or have clear permission from the owner or responsible organization.",
          "Do not use an unlocking tool to bypass access controls on documents you are not authorized to access."
        ]
      },
      {
        heading: "Different PDF restrictions work differently",
        paragraphs: [
          "Some PDFs require a password merely to open the file, while others use permissions intended to limit printing, copying or editing.",
          "The ability to remove protection depends on how the original document was secured and what information or password is available."
        ]
      },
      {
        heading: "Review the unlocked output",
        paragraphs: [
          "After processing, open the resulting PDF and confirm that the document still displays correctly and that the expected access restriction has been removed.",
          "Keep the original protected document until the new copy has been verified."
        ]
      }
    ],
    example: {
      title: "Removing a password from your own archived PDF",
      paragraphs: [
        "If you previously protected one of your own documents and no longer need the password requirement, you may create an unlocked copy for easier internal use.",
        "Keep the original until the unlocked file has been checked."
      ]
    },
    faqs: [
      {
        question: "Can I unlock any PDF?",
        answer:
          "No. The result depends on the type of protection and whether the required authorization or password is available."
      },
      {
        question: "Is it legal to remove PDF protection?",
        answer:
          "You should remove protection only from files you own or are authorized to modify. Laws and contractual restrictions can vary."
      },
      {
        question: "Will unlocking change the document content?",
        answer:
          "The goal is to change the supported protection settings rather than the visible content, but you should always inspect the resulting file."
      }
    ]
  },

  "rotate-pdf": {
    reviewedDate: "August 27, 2026",
    intro:
      "The Rotate PDF tool changes the orientation of selected PDF pages. It is useful for scanned documents, sideways photographs, forms and PDFs containing pages that were saved in the wrong orientation.",
    sections: [
      {
        heading: "When PDF rotation is useful",
        bullets: [
          "Correct sideways scanned pages.",
          "Fix upside-down document pages.",
          "Standardize page orientation before merging documents.",
          "Prepare a PDF for easier reading or printing.",
          "Correct pages created from rotated photographs."
        ]
      },
      {
        heading: "Rotate only the pages that need correction",
        paragraphs: [
          "A PDF may contain both portrait and landscape pages intentionally. Review the document before applying rotation to every page.",
          "If only particular pages are incorrect, rotate those pages rather than changing the entire file unnecessarily."
        ]
      },
      {
        heading: "Rotation does not repair the underlying scan",
        paragraphs: [
          "Changing page orientation does not improve blurred text, missing page areas, poor contrast or low image resolution.",
          "If a scan is difficult to read after rotation, rescanning the original document may produce a better result."
        ]
      }
    ],
    example: {
      title: "Correcting a sideways scanned form",
      paragraphs: [
        "Suppose one page of a scanned application appears sideways while the remaining pages are upright. Rotate only that page to the correct reading orientation.",
        "Open the finished PDF and check the complete document before submission."
      ]
    },
    faqs: [
      {
        question: "Can I rotate only one PDF page?",
        answer:
          "When the tool supports page selection, you can rotate only the pages that require correction."
      },
      {
        question: "Does rotation improve image quality?",
        answer:
          "No. Rotation changes orientation but does not restore missing detail or improve a poor-quality scan."
      },
      {
        question: "Will rotating pages change their order?",
        answer:
          "Rotation should affect orientation rather than page sequence, but verify the final file before relying on it."
      }
    ]
  },
  "organize-pdf": {
    reviewedDate: "August 27, 2026",
    intro:
      "The Organize PDF tool helps rearrange the order of pages within a PDF document. It can be useful when scanned pages, forms, reports or combined documents are in the wrong sequence and need to be placed into a more logical order.",
    sections: [
      {
        heading: "When reorganizing PDF pages is useful",
        bullets: [
          "Correcting scanned pages that were added in the wrong order.",
          "Rearranging sections of a report or application.",
          "Moving cover pages or supporting documents.",
          "Preparing a PDF before printing or sharing.",
          "Organizing documents that were combined from several sources."
        ]
      },
      {
        heading: "Review the complete document first",
        paragraphs: [
          "Before moving pages, review the full PDF and determine the correct final sequence. Page thumbnails can help identify misplaced sections more quickly.",
          "Pay particular attention to forms, numbered pages, signatures and attachments that must remain in a specific order."
        ]
      },
      {
        heading: "Reordering does not change page content",
        paragraphs: [
          "Organizing a PDF changes where pages appear in the document. It does not correct spelling, improve scan quality or change the information already contained on those pages.",
          "If individual pages contain errors, they should be corrected separately before or after reorganizing the document."
        ]
      },
      {
        heading: "Check the final sequence",
        paragraphs: [
          "After saving the organized PDF, open it from the beginning and review every page in sequence.",
          "For applications, contracts or formal submissions, confirm that numbered pages and required supporting documents are present before sending the file."
        ]
      }
    ],
    example: {
      title: "Reordering a scanned application",
      paragraphs: [
        "Suppose a five-page application was scanned in the order 1, 3, 2, 4, 5. The pages can be rearranged so page 2 appears immediately after page 1.",
        "After reorganizing the file, review all five pages before submitting the application."
      ]
    },
    faqs: [
      {
        question: "Does organizing a PDF change the text?",
        answer:
          "No. The purpose is to change page order rather than rewrite or edit the visible content."
      },
      {
        question: "Can I move only one page?",
        answer:
          "When page reordering is supported, individual pages can normally be moved without changing the others."
      },
      {
        question: "Should I keep the original PDF?",
        answer:
          "Yes. Keep the original until you have confirmed that the reorganized version is complete and correctly ordered."
      }
    ]
  },

  "extract-pdf-pages": {
    reviewedDate: "August 27, 2026",
    intro:
      "The Extract PDF Pages tool creates a new PDF containing selected pages from an existing document. It is useful when only part of a larger PDF needs to be saved, shared, submitted or archived separately.",
    sections: [
      {
        heading: "Common reasons to extract pages",
        bullets: [
          "Save one chapter or section from a large report.",
          "Separate a completed form from supporting material.",
          "Create a smaller file containing only relevant pages.",
          "Share selected pages without distributing the entire document.",
          "Archive important pages as a separate PDF."
        ]
      },
      {
        heading: "Choose the correct page numbers",
        paragraphs: [
          "Review the PDF carefully before selecting pages. The displayed page number in a document may differ from the actual PDF page position when covers, front matter or unnumbered pages are included.",
          "Use page previews where available to confirm that you are selecting the intended content."
        ]
      },
      {
        heading: "Extraction creates another copy",
        paragraphs: [
          "Extracting pages should leave the source PDF unchanged and create a separate file containing the selected pages.",
          "Keep the original document until you have verified that the extracted file contains everything required."
        ]
      }
    ],
    example: {
      title: "Sharing selected pages from a report",
      paragraphs: [
        "Suppose a 40-page report contains a five-page section that must be emailed separately. Extract those five pages to create a smaller PDF.",
        "Open the extracted document and confirm the first and last selected pages before sharing it."
      ]
    },
    faqs: [
      {
        question: "Will extracting pages delete them from the original PDF?",
        answer:
          "No. Extraction normally creates a new PDF while leaving the source document unchanged."
      },
      {
        question: "Can I extract pages that are not next to each other?",
        answer:
          "That depends on the tool interface, but page-selection tools commonly support individual pages or ranges."
      },
      {
        question: "Can extracting pages reduce file size?",
        answer:
          "The extracted PDF may be smaller because it contains fewer pages, although the exact size also depends on images and document structure."
      }
    ]
  },

  "delete-pdf-pages": {
    reviewedDate: "August 27, 2026",
    intro:
      "The Delete PDF Pages tool removes unwanted pages from a PDF and creates an updated document containing the pages that remain. It can be useful for removing blanks, duplicates, outdated pages or material that should not be included in a final file.",
    sections: [
      {
        heading: "Pages people commonly remove",
        bullets: [
          "Blank scanner pages.",
          "Duplicate pages.",
          "Outdated instructions or covers.",
          "Accidentally included photographs.",
          "Pages not required for a submission."
        ]
      },
      {
        heading: "Confirm before deleting",
        paragraphs: [
          "Review the page thumbnails or page numbers carefully before removing anything. A deleted page may contain signatures, attachments or information that is not obvious from a quick preview.",
          "Keep an original copy before editing an important PDF."
        ]
      },
      {
        heading: "Check numbering after removal",
        paragraphs: [
          "Removing pages can make printed page numbers or references inside a document appear inconsistent.",
          "If the document contains a table of contents, cross-references or formal page numbering, review those elements after deleting pages."
        ]
      }
    ],
    example: {
      title: "Removing a blank scanned page",
      paragraphs: [
        "A scanner may accidentally create an empty page between two completed forms. Removing the blank page can make the final PDF cleaner and easier to review.",
        "After processing, confirm that the pages before and after the removed page are still present."
      ]
    },
    faqs: [
      {
        question: "Can I recover a page after deleting it?",
        answer:
          "The safest approach is to keep the original PDF. If the original is preserved, you can recreate the edited document if necessary."
      },
      {
        question: "Does deleting a page change the remaining pages?",
        answer:
          "The visible content of remaining pages should normally stay the same, although internal PDF structure may be rewritten during processing."
      },
      {
        question: "Will deleting pages make the PDF smaller?",
        answer:
          "Often yes, especially when removed pages contain images or scans, but the exact reduction depends on the document."
      }
    ]
  },

  "ocr-pdf": {
    reviewedDate: "August 27, 2026",
    intro:
      "The OCR PDF tool uses optical character recognition to identify text contained in scanned PDF pages or page images. OCR can make previously image-only text searchable, selectable or easier to reuse, depending on the processing method.",
    sections: [
      {
        heading: "What OCR does",
        paragraphs: [
          "A scanned PDF may look like a normal document while each page is actually stored as an image. Computers cannot reliably search or copy the words from those page images without text recognition.",
          "OCR analyzes the image and attempts to identify letters, numbers, punctuation and document structure."
        ]
      },
      {
        heading: "OCR accuracy depends on scan quality",
        bullets: [
          "Clear, sharp text generally produces better results.",
          "Straight pages are easier to recognize than heavily rotated scans.",
          "High contrast between text and background can improve recognition.",
          "Handwriting may be difficult to recognize accurately.",
          "Decorative fonts and damaged pages may reduce accuracy."
        ]
      },
      {
        heading: "Always review recognized text",
        paragraphs: [
          "OCR can misread names, account numbers, dates, punctuation and similar-looking characters such as zero and the letter O.",
          "Important information should be compared with the original page before it is copied, published or relied upon."
        ]
      },
      {
        heading: "OCR is not document verification",
        paragraphs: [
          "Recognizing text does not prove that the original document is authentic, accurate or complete.",
          "OCR should be treated as a convenience for text recognition rather than a method of validating a document."
        ]
      }
    ],
    example: {
      title: "Making a scanned letter searchable",
      paragraphs: [
        "Suppose an old letter was scanned as a PDF image. OCR can identify much of the printed text so words can be searched or copied more easily.",
        "Names, dates and important statements should still be checked against the scanned page."
      ]
    },
    faqs: [
      {
        question: "Will OCR recognize every word correctly?",
        answer:
          "No. Accuracy depends on scan quality, language, fonts, page condition and other factors."
      },
      {
        question: "Can OCR read handwriting?",
        answer:
          "Some recognition systems may identify certain handwriting, but results are generally less reliable than clear printed text."
      },
      {
        question: "Does OCR change how the PDF looks?",
        answer:
          "Some OCR processes preserve the visible scanned page and add a searchable text layer, while others may reconstruct content differently."
      }
    ]
  },

  "repair-pdf": {
    reviewedDate: "August 27, 2026",
    intro:
      "The Repair PDF tool attempts to recover readable content from a damaged or malformed PDF document. It may help when a PDF will not open correctly, reports structural errors or contains recoverable pages that need to be rebuilt into a usable file.",
    sections: [
      {
        heading: "Why a PDF may become damaged",
        bullets: [
          "An interrupted download or upload.",
          "Incomplete file transfer.",
          "Storage-device corruption.",
          "Software errors while saving.",
          "Invalid internal PDF structure.",
          "A file that was renamed as PDF even though it is another format."
        ]
      },
      {
        heading: "Repair cannot guarantee full recovery",
        paragraphs: [
          "A repair process can only work with information that still exists in the damaged file. Missing or overwritten data may not be recoverable.",
          "Some files may open after repair while still containing missing images, formatting problems or incomplete pages."
        ]
      },
      {
        heading: "Inspect every recovered page",
        paragraphs: [
          "Open the repaired PDF and review the entire document. Compare it with another copy or source when one is available.",
          "Do not assume that a file is complete merely because it opens successfully after repair."
        ]
      },
      {
        heading: "Keep backups of important documents",
        paragraphs: [
          "Repair tools are a last-resort convenience rather than a replacement for reliable backups.",
          "Important business, legal, financial and personal records should be stored in more than one secure location when practical."
        ]
      }
    ],
    example: {
      title: "Recovering an interrupted PDF download",
      paragraphs: [
        "A PDF downloaded during an unstable connection may fail to open because part of the file is incomplete. A repair attempt may reconstruct enough of the document to recover readable pages.",
        "Any repaired copy should be compared with a fresh download whenever the original source is still available."
      ]
    },
    faqs: [
      {
        question: "Can every damaged PDF be repaired?",
        answer:
          "No. Recovery depends on how much valid information remains in the file and the type of damage."
      },
      {
        question: "Will a repaired PDF be identical to the original?",
        answer:
          "Not necessarily. Some formatting, images, metadata or pages may remain damaged or missing."
      },
      {
        question: "What should I do if repair fails?",
        answer:
          "Try obtaining another copy from the original source, restore a backup or recreate the document when possible."
      }
    ]
  },
  "sign-pdf": {
    reviewedDate: "August 27, 2026",
    intro:
      "The Sign PDF tool helps place a signature or signature mark onto a PDF document. It can be useful for forms, acknowledgements, approvals and other documents that need a visible signature before they are returned or stored.",
    sections: [
      {
        heading: "How to prepare a PDF for signing",
        paragraphs: [
          "Open the document and review every page before adding a signature. Confirm that names, dates, amounts, terms and other important information are correct.",
          "Identify the exact location where the signature should appear and determine whether the document also requires a printed name, date, initials or other information."
        ]
      },
      {
        heading: "Common uses for PDF signatures",
        bullets: [
          "Signing forms before returning them by email.",
          "Adding approval to internal business documents.",
          "Signing acknowledgement or consent documents.",
          "Completing application paperwork.",
          "Adding a visible signature to reports or correspondence."
        ]
      },
      {
        heading: "A visible signature is not always the same as a digital signature",
        paragraphs: [
          "Placing an image or handwritten-style signature on a PDF creates a visible signature mark. That is different from a cryptographic digital signature created with a certificate.",
          "Some organizations, government agencies, financial institutions and legal processes may require a particular type of electronic or digital signature."
        ]
      },
      {
        heading: "Verify acceptance before important submissions",
        paragraphs: [
          "For contracts, government documents, financial instructions, regulated forms or other important records, confirm that the receiving organization accepts the type of signature being used.",
          "JamaicaTools does not determine whether a particular signature method satisfies the legal or procedural requirements for a specific transaction."
        ]
      },
      {
        heading: "Review the finished document",
        bullets: [
          "Confirm the signature appears in the intended location.",
          "Check that the signature does not cover important text.",
          "Confirm all required pages are included.",
          "Review names and dates before sending.",
          "Keep a copy of the completed document when appropriate."
        ]
      }
    ],
    example: {
      title: "Signing a completed application form",
      paragraphs: [
        "Suppose an application form has been completed electronically and the final page requires a signature. Add the signature in the designated area and enter any required date or printed name.",
        "Before submitting the PDF, reopen the finished document and confirm that the signature and all application information remain visible."
      ]
    },
    faqs: [
      {
        question: "Is adding a signature image the same as using a certified digital signature?",
        answer:
          "No. A visible signature image and a certificate-based digital signature are different technologies and may have different acceptance requirements."
      },
      {
        question: "Can I sign any PDF?",
        answer:
          "You should sign only documents you are authorized to sign. Some protected PDFs may also restrict editing or signing."
      },
      {
        question: "Does JamaicaTools guarantee that my signature will be legally accepted?",
        answer:
          "No. Acceptance depends on the document, organization, jurisdiction and applicable requirements. Verify the required signing method for important transactions."
      }
    ]
  },

  "pdf-page-numbers": {
    reviewedDate: "August 27, 2026",
    intro:
      "The PDF Page Numbers tool adds visible page numbers to PDF documents. Numbering pages can make reports, applications, manuals, meeting documents and other multi-page files easier to reference and organize.",
    sections: [
      {
        heading: "Why page numbers are useful",
        bullets: [
          "Make long documents easier to navigate.",
          "Help readers refer to a specific page.",
          "Improve organization in reports and manuals.",
          "Make printed documents easier to reassemble.",
          "Provide clearer references during reviews or meetings."
        ]
      },
      {
        heading: "Choose the numbering position carefully",
        paragraphs: [
          "Page numbers are commonly placed in a header or footer area. Choose a position that does not overlap existing text, logos, footnotes or other document content.",
          "Documents with narrow margins may require extra care because there may be limited unused space near the page edges."
        ]
      },
      {
        heading: "Visible page numbers may differ from internal PDF page positions",
        paragraphs: [
          "A PDF can contain covers, title pages or introductory material before the main numbered content begins.",
          "For example, the fifth physical PDF page could display the printed number 1 if four unnumbered pages appear before it."
        ]
      },
      {
        heading: "Check the entire document after numbering",
        paragraphs: [
          "Review the first page, several middle pages and the final page after adding numbers.",
          "Make sure the numbers are readable, consistently positioned and do not hide important information."
        ]
      }
    ],
    example: {
      title: "Numbering a business report",
      paragraphs: [
        "Suppose a 25-page report will be printed and discussed during a meeting. Adding page numbers allows participants to refer quickly to a particular section.",
        "After numbering the report, verify that the footer numbers do not overlap charts, notes or existing footer text."
      ]
    },
    faqs: [
      {
        question: "Will page numbering change the existing text in my PDF?",
        answer:
          "The purpose is to add visible numbering rather than rewrite the existing document, although the PDF file itself must be regenerated or modified."
      },
      {
        question: "Can page numbering start after a cover page?",
        answer:
          "That depends on the options supported by the tool. Advanced numbering workflows may allow a starting page or numbering offset."
      },
      {
        question: "Should I keep an unnumbered copy?",
        answer:
          "Keeping the original is recommended until you have checked that the numbered version is correct."
      }
    ]
  },

  "pdf-to-excel": {
    reviewedDate: "August 27, 2026",
    intro:
      "The PDF to Excel tool converts information from a PDF document into a spreadsheet format that can be opened and edited in spreadsheet software. It can be useful when tables, lists or numerical data need to be reorganized, calculated or analyzed.",
    sections: [
      {
        heading: "PDF and spreadsheet files are very different",
        paragraphs: [
          "A PDF is primarily designed to preserve the appearance of a page. A spreadsheet is designed around rows, columns, cells, formulas and structured data.",
          "Because of this difference, converting a PDF to Excel may require the conversion system to interpret where tables begin, which values belong together and how information should be placed into cells."
        ]
      },
      {
        heading: "Documents that usually convert more cleanly",
        bullets: [
          "PDFs containing clear digital tables.",
          "Documents with consistent rows and columns.",
          "Simple invoices or statements with structured layouts.",
          "Reports containing selectable text.",
          "Tables without complicated merged cells or overlapping elements."
        ]
      },
      {
        heading: "Scanned tables may require OCR",
        paragraphs: [
          "If a PDF contains scanned page images instead of selectable text, optical character recognition may be required before spreadsheet data can be extracted.",
          "OCR can introduce errors, particularly with decimal points, currency symbols, dates and characters that look similar."
        ]
      },
      {
        heading: "Check numerical information carefully",
        paragraphs: [
          "Always compare important totals, account numbers, dates and monetary values with the source PDF after conversion.",
          "A spreadsheet that looks correctly formatted can still contain recognition or alignment errors."
        ]
      },
      {
        heading: "Formulas usually need to be recreated",
        paragraphs: [
          "A PDF normally stores the displayed result of a calculation rather than the original spreadsheet formula that produced it.",
          "Therefore, converting a PDF back to Excel may recover values and table structure without recovering the original formulas."
        ]
      }
    ],
    example: {
      title: "Converting an expense table for analysis",
      paragraphs: [
        "Suppose a monthly report contains a table of expenses in PDF format. Converting the table to Excel can make it easier to sort categories, calculate totals or prepare charts.",
        "Before using the spreadsheet, compare several rows and the final totals with the original PDF."
      ]
    },
    faqs: [
      {
        question: "Will the Excel file look exactly like the PDF?",
        answer:
          "Not necessarily. Page-oriented PDF layouts do not always translate directly into spreadsheet cells, so formatting may differ."
      },
      {
        question: "Will formulas from the original spreadsheet return?",
        answer:
          "Usually not. A PDF typically contains displayed values rather than the spreadsheet formulas that originally generated them."
      },
      {
        question: "Can scanned PDFs be converted to Excel?",
        answer:
          "They may require OCR first, and the resulting data should be checked carefully for recognition errors."
      }
    ]
  },

  "excel-to-pdf": {
    reviewedDate: "August 27, 2026",
    intro:
      "The Excel to PDF tool converts spreadsheet content into a PDF document for easier viewing, printing, sharing and archiving. PDF output can help preserve a consistent visual presentation when recipients do not need to edit the original spreadsheet.",
    sections: [
      {
        heading: "Prepare the spreadsheet before conversion",
        paragraphs: [
          "Review worksheet names, column widths, row heights and visible data before creating the PDF.",
          "Hide unnecessary sheets or columns when they should not appear in the finished document."
        ]
      },
      {
        heading: "Check print and page layout settings",
        bullets: [
          "Review page orientation.",
          "Check paper or page size.",
          "Set appropriate margins.",
          "Confirm the intended print area.",
          "Check whether wide tables need scaling.",
          "Review headers and footers."
        ]
      },
      {
        heading: "Wide spreadsheets can create difficult PDF layouts",
        paragraphs: [
          "A spreadsheet containing many columns may be wider than a standard PDF page. Automatic scaling can make the text very small, while splitting columns across pages can make the document harder to read.",
          "Consider landscape orientation or a carefully selected print area before conversion."
        ]
      },
      {
        heading: "Formulas are converted to displayed results",
        paragraphs: [
          "The PDF normally shows the values currently displayed in the spreadsheet rather than providing editable spreadsheet formulas.",
          "Keep the original spreadsheet if formulas, filters, calculations or editable data may be needed later."
        ]
      },
      {
        heading: "Inspect the generated PDF",
        paragraphs: [
          "Review page breaks, table headings, charts and totals after conversion.",
          "For financial or business reports, compare important figures with the original workbook before distributing the PDF."
        ]
      }
    ],
    example: {
      title: "Sharing a monthly expense report",
      paragraphs: [
        "A business may maintain monthly expenses in Excel but send a non-editable report to management as a PDF.",
        "Before conversion, set the print area so unnecessary blank columns are excluded. After conversion, confirm that totals and headings appear correctly."
      ]
    },
    faqs: [
      {
        question: "Can someone edit formulas in the PDF?",
        answer:
          "A PDF is not intended to preserve editable spreadsheet formulas. Keep the Excel workbook when ongoing editing is required."
      },
      {
        question: "Why are some columns cut off?",
        answer:
          "The spreadsheet may be wider than the selected page size or print area. Adjust orientation, scaling, margins or the print area before conversion."
      },
      {
        question: "Will charts appear in the PDF?",
        answer:
          "Charts that are included within the printable spreadsheet area can generally appear in the converted document, although formatting should be reviewed afterward."
      }
    ]
  },

  "pdf-to-powerpoint": {
    reviewedDate: "August 27, 2026",
    intro:
      "The PDF to PowerPoint tool converts PDF page content into a presentation format that can be opened and edited in compatible presentation software. It can provide a useful starting point when information from an existing PDF needs to be presented as slides.",
    sections: [
      {
        heading: "PDF pages and presentation slides use different structures",
        paragraphs: [
          "PDF pages are designed to preserve a fixed visual layout. PowerPoint presentations use editable objects such as text boxes, images, shapes, charts and slide elements.",
          "A conversion system must interpret the PDF page and decide how its content should be represented within the presentation."
        ]
      },
      {
        heading: "What may change during conversion",
        bullets: [
          "Fonts may be substituted.",
          "Text boxes may move or resize.",
          "Images may be placed differently.",
          "Tables may require adjustment.",
          "Page dimensions may not match slide dimensions.",
          "Complex graphics may become images instead of editable objects."
        ]
      },
      {
        heading: "Use conversion as a starting point",
        paragraphs: [
          "Converted slides should normally be reviewed and edited rather than treated as a finished presentation.",
          "Reformat long paragraphs, simplify crowded pages and adjust headings so the material works well when displayed on a screen."
        ]
      },
      {
        heading: "Check accessibility and readability",
        paragraphs: [
          "Presentation text should remain large enough to read from a distance. Review colour contrast, slide titles, reading order and alternative text when the presentation will be shared publicly.",
          "Content that fits comfortably on a PDF page may be too dense for a presentation slide."
        ]
      }
    ],
    example: {
      title: "Turning a PDF report into presentation slides",
      paragraphs: [
        "Suppose a report exists only as a PDF but its main findings must be presented at a meeting. Converting the PDF to PowerPoint can create a starting presentation.",
        "After conversion, shorten dense paragraphs, adjust charts and add clear slide titles before presenting."
      ]
    },
    faqs: [
      {
        question: "Will every element become editable in PowerPoint?",
        answer:
          "Not necessarily. Some PDF elements may be converted into images or grouped objects rather than fully editable presentation elements."
      },
      {
        question: "Will the slides look exactly like the PDF pages?",
        answer:
          "They may be similar, but differences in fonts, page size, graphics and layout can occur."
      },
      {
        question: "Should I present the converted file without reviewing it?",
        answer:
          "No. Review every slide for readability, formatting, missing content and conversion errors before using the presentation."
      }
    ]
  },
  "powerpoint-to-pdf": {
    reviewedDate: "August 27, 2026",
    intro:
      "The PowerPoint to PDF tool converts presentation slides into a PDF document that is easier to share, print, archive and open on devices that may not have presentation software installed.",
    sections: [
      {
        heading: "Why convert a presentation to PDF",
        paragraphs: [
          "PowerPoint files are designed for presenting and editing slides. PDF files are designed to preserve a consistent page appearance across many devices and operating systems.",
          "Converting a presentation to PDF can be useful when recipients need to read or print the slides but do not need to edit the original presentation."
        ]
      },
      {
        heading: "Common reasons to create a PDF copy",
        bullets: [
          "Emailing slides to clients or colleagues.",
          "Submitting coursework or business presentations.",
          "Printing handouts.",
          "Archiving a completed presentation.",
          "Sharing slides with people who may not have PowerPoint.",
          "Preserving a more consistent visual layout."
        ]
      },
      {
        heading: "Animations and transitions do not behave like presentation effects",
        paragraphs: [
          "PDF documents are static. Slide animations, transitions, embedded video playback and interactive presentation effects generally cannot operate in the same way after conversion.",
          "The PDF normally represents the visible slide content rather than the full interactive presentation experience."
        ]
      },
      {
        heading: "Check fonts and visual elements",
        paragraphs: [
          "Review each PDF page after conversion. Fonts, special symbols, transparency effects, charts and other complex visual elements may render differently depending on the conversion process.",
          "Important diagrams, figures and text should be checked before distributing the PDF."
        ]
      },
      {
        heading: "Keep the original PowerPoint file",
        paragraphs: [
          "A PDF is useful for distribution, but it is not a replacement for the editable presentation source file.",
          "Keep the original PowerPoint file if slides may need to be revised, reordered, animated or presented again later."
        ]
      }
    ],
    example: {
      title: "Sending a presentation after a meeting",
      paragraphs: [
        "Suppose a business presentation was delivered during a meeting and attendees request a copy afterward. Converting the slides to PDF can provide a convenient version for reading and printing.",
        "Before sending it, review the PDF to ensure charts, slide titles and important notes are visible and correctly positioned."
      ]
    },
    faqs: [
      {
        question: "Will PowerPoint animations work in the PDF?",
        answer:
          "No. PDF files are generally static and do not preserve ordinary PowerPoint animations and transitions as interactive presentation effects."
      },
      {
        question: "Will every slide become one PDF page?",
        answer:
          "That is the typical result, although exact output can depend on the conversion method and presentation settings."
      },
      {
        question: "Should I delete the PowerPoint file after conversion?",
        answer:
          "No. Keep the original presentation if you may need to edit or present the slides again."
      }
    ]
  },

  "watermark-pdf": {
    reviewedDate: "August 27, 2026",
    intro:
      "The Watermark PDF tool places visible text or graphic markings onto PDF pages. Watermarks can help identify ownership, status, confidentiality or intended use of a document.",
    sections: [
      {
        heading: "Common uses for PDF watermarks",
        bullets: [
          "Marking a document as Draft.",
          "Displaying Confidential or Internal Use labels.",
          "Adding a company or organization name.",
          "Identifying sample or preview documents.",
          "Adding ownership or copyright information.",
          "Marking documents distributed to a particular recipient."
        ]
      },
      {
        heading: "Choose watermark placement carefully",
        paragraphs: [
          "A watermark should remain visible without making important text difficult to read.",
          "Consider opacity, size, angle and placement so that the watermark serves its purpose without unnecessarily obscuring the document."
        ]
      },
      {
        heading: "Watermarks are not complete security controls",
        paragraphs: [
          "A visible watermark can discourage casual misuse or identify a document, but it does not guarantee that copying, editing, screenshots or unauthorized distribution will be prevented.",
          "Sensitive information may require additional access controls, encryption, document permissions or secure delivery methods."
        ]
      },
      {
        heading: "Review every page",
        paragraphs: [
          "Check pages containing tables, photographs, signatures, diagrams and small text after applying a watermark.",
          "A watermark that looks acceptable on one page may cover important information on another page."
        ]
      },
      {
        heading: "Keep the original document",
        paragraphs: [
          "Save an unwatermarked original before modifying an important PDF.",
          "This gives you a clean source document if the watermark needs to be changed or removed later."
        ]
      }
    ],
    example: {
      title: "Marking a proposal as confidential",
      paragraphs: [
        "Suppose a business proposal contains pricing and strategy information intended only for a prospective client. A visible Confidential watermark can help communicate that the document should not be freely redistributed.",
        "After adding the watermark, inspect each page to ensure prices, headings and important terms remain easy to read."
      ]
    },
    faqs: [
      {
        question: "Does a watermark stop someone from copying the PDF?",
        answer:
          "No. A watermark is primarily a visible identification or notice. It should not be treated as complete document security."
      },
      {
        question: "Can a watermark cover document text?",
        answer:
          "Yes, if its size, opacity or position is unsuitable. Always review the finished PDF."
      },
      {
        question: "Should I keep the original PDF?",
        answer:
          "Yes. Keeping an unmodified original is recommended for important documents."
      }
    ]
  },

  "pdf-to-text": {
    reviewedDate: "August 27, 2026",
    intro:
      "The PDF to Text tool extracts readable text from PDF documents so the content can be copied, searched, edited or reused in other applications.",
    sections: [
      {
        heading: "How PDF text extraction works",
        paragraphs: [
          "Some PDFs contain actual digital text that can be selected and copied. In those documents, text extraction can often recover the written content directly.",
          "Other PDFs contain scanned page images, photographs or unusual document structures that may require optical character recognition before meaningful text can be extracted."
        ]
      },
      {
        heading: "Formatting may not be preserved",
        paragraphs: [
          "Plain text does not store page layouts in the same way as PDF.",
          "Columns, tables, images, font styles, page breaks, headers and footers may be simplified, reordered or omitted in the extracted output."
        ]
      },
      {
        heading: "Common uses for extracted text",
        bullets: [
          "Copying paragraphs into a new document.",
          "Searching the contents of an old PDF.",
          "Preparing text for summarization or analysis.",
          "Recovering content from reports or archived documents.",
          "Reusing text in notes or research.",
          "Creating a simpler accessible text version for review."
        ]
      },
      {
        heading: "Scanned PDFs may need OCR",
        paragraphs: [
          "A scanned PDF can contain page images rather than actual text characters. Optical character recognition attempts to identify the letters and numbers visible in those images.",
          "OCR output can contain mistakes, especially when pages are blurry, skewed, faded or contain handwriting."
        ]
      },
      {
        heading: "Verify important extracted information",
        paragraphs: [
          "Names, dates, monetary figures, identification numbers, quotations and legal wording should be checked against the original document.",
          "Do not assume extracted text is perfectly accurate simply because most of the document appears correct."
        ]
      }
    ],
    example: {
      title: "Recovering text from an old report",
      paragraphs: [
        "Suppose an old report exists only as a PDF and several paragraphs need to be reused in a new document. Extracting the text can avoid manually retyping the entire section.",
        "Compare the extracted text with the original PDF before publishing or relying on important figures or quotations."
      ]
    },
    faqs: [
      {
        question: "Will the extracted text keep the original PDF formatting?",
        answer:
          "Not necessarily. Plain text extraction focuses on recovering written content rather than reproducing the original page design."
      },
      {
        question: "Why is no text extracted from my scanned PDF?",
        answer:
          "The document may contain only page images. OCR may be required to recognize the text."
      },
      {
        question: "Is extracted text always accurate?",
        answer:
          "No. Document structure, fonts, scans and OCR can introduce errors, so important content should be verified."
      }
    ]
  },

  "ai-writer": {
    reviewedDate: "August 27, 2026",
    intro:
      "AI Writer helps create, rewrite, summarize and organize text from user instructions. It can support everyday writing tasks, but generated content should be treated as a draft that requires human review.",
    sections: [
      {
        heading: "What AI Writer can help with",
        bullets: [
          "Drafting emails and messages.",
          "Rewriting existing text.",
          "Summarizing supplied information.",
          "Creating product descriptions.",
          "Drafting social media captions.",
          "Generating article outlines.",
          "Improving tone and clarity.",
          "Producing first drafts for business or personal writing."
        ]
      },
      {
        heading: "Give clear instructions",
        paragraphs: [
          "AI-generated writing is more useful when the request explains the audience, purpose, tone and important information that should be included.",
          "For example, asking for a short professional email to an existing client about a delayed project is more specific than simply asking for an email."
        ]
      },
      {
        heading: "Review factual claims",
        paragraphs: [
          "Artificial intelligence can generate incorrect, outdated or fabricated information.",
          "Verify names, dates, prices, laws, statistics, qualifications, quotations and other factual claims before using generated content."
        ]
      },
      {
        heading: "Protect private information",
        paragraphs: [
          "Do not submit passwords, payment-card details, private authentication keys or unnecessary confidential records.",
          "Remove personal or sensitive information when the writing task can be completed without it."
        ]
      },
      {
        heading: "Edit the final result",
        paragraphs: [
          "Generated text should be reviewed for tone, accuracy, grammar, context and originality.",
          "Businesses and individuals remain responsible for messages, advertisements, documents and other content they choose to publish or send."
        ]
      },
      {
        heading: "AI is useful for drafting, not automatic authority",
        paragraphs: [
          "AI Writer can help organize ideas and save time, but it does not replace professional judgment.",
          "Legal, financial, tax, medical, employment and other high-impact decisions should not be based solely on generated text."
        ]
      }
    ],
    example: {
      title: "Drafting a client follow-up email",
      paragraphs: [
        "Suppose you need to follow up with a client who received a quotation several days ago. You can provide the purpose of the message, the desired tone and the action you want the client to take.",
        "After AI Writer produces the draft, check names, prices, dates and promises before sending it."
      ]
    },
    faqs: [
      {
        question: "Is AI-generated writing always correct?",
        answer:
          "No. AI can produce inaccurate or invented information, so factual claims should be verified."
      },
      {
        question: "Can I publish AI Writer output without editing it?",
        answer:
          "You can choose how to use the output, but reviewing and editing it before publication is strongly recommended."
      },
      {
        question: "Should I enter confidential information into AI Writer?",
        answer:
          "Avoid submitting passwords, banking credentials, authentication secrets or unnecessary sensitive information."
      },
      {
        question: "Can AI Writer replace professional advice?",
        answer:
          "No. Generated text should not replace qualified legal, financial, medical, tax or other professional advice."
      }
    ]
  },
};

export function getToolContent(slug) {
  const fileGuide=getFileGuide(slug);
  if(fileGuide)return fileGuide;
  const content=toolContent[slug];
  if(["salary-calculator","income-tax-calculator","nis-calculator"].includes(slug) && content) {
    return {...content,reviewedDate:"December 29, 2026",sources:payrollSources,sections:[...content.sections,{heading:"Tax-year assumptions",paragraphs:["For 2026 the full calendar-year tax-free amount is J$1,876,614. The scheduled 2027 allowance is J$1,978,212, incorporating the expected April increase. These are annual estimates for eligible Jamaican tax residents, not actual monthly withholding.","For the salary estimate, NIS is deducted before PAYE; 25% applies to chargeable income above the allowance up to J$6 million, and 30% to the excess. Additional personal deductions and exemptions are not modelled."]}],...(slug==="salary-calculator"?{example:{title:"2026 worked example: J$300,000 gross monthly",paragraphs:["Annual gross is J$3,600,000. Estimated employee NIS is J$108,000. Chargeable income is J$3,492,000; subtract J$1,876,614 and apply 25% for annual PAYE of J$403,846.50.","Annual NHT is J$72,000 and education tax J$78,570. Estimated net pay is J$2,937,583.50 per year, or approximately J$244,798.63 monthly. The actual payslip can differ by period and deductions."]}}:{})};
  }
  if(slug==="currency-converter" && content) {
    return {...content,reviewedDate:"December 29, 2026",sources:[{name:"Bank of Jamaica: eGATE weighted-average foreign-exchange rates",url:"https://egate.boj.org.jm/egate/"}],sections:[...content.sections,{heading:"Use a Jamaican bank or cambio quote",paragraphs:["The Bank of Jamaica publishes separate average buying and selling rates for major currencies. These are market references, not a promise of the rate a particular provider will offer. If you exchange USD for JMD, use the provider's USD buying rate; if you purchase USD with JMD, use its USD selling rate in the proper direction.","Enter the provider's quote in the optional reference-rate field. For a USD-to-JMD conversion, enter Jamaican dollars per US dollar. Check all fees and whether they are charged before or after conversion. A manually entered rate remains usable even if an external rate service is unavailable."]}],example:{title:"Compare two hypothetical USD-to-JMD quotes",paragraphs:["Provider A offers J$158 per US$1 and charges no fixed conversion fee. Provider B offers J$159 per US$1 but charges J$300 after conversion. For US$100, A would deliver J$15,800; B would deliver J$15,600. These are illustrative rates, not current offers. The higher advertised rate need not produce the larger payout."]}};
  }
  return content ?? null;
}

export default toolContent;
