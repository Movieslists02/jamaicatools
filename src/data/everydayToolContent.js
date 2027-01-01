// Explanations are specific to the implemented tools and their limits.
export const everydayToolContent = {
  "word-counter": {
    reviewedDate: "January 1, 2027",
    intro: "Check a draft against a word limit without uploading a document. This counter analyzes the text you paste, including words, characters, sentences, paragraphs and approximate reading and speaking time.",
    sections: [
      { heading: "Check a draft as you edit", paragraphs: ["Paste or type your draft into the text box. The totals update as you change it. Use the clear button when you finish; no account or file upload is necessary.", "For an application, essay or social media post with a strict limit, paste only the content that the receiving service counts. Do not include a title or references unless the submission rules include them."] },
      { heading: "Why counts can differ between services", paragraphs: ["The word counter uses browser language segmentation when available, with a Unicode letter-and-number fallback. Hyphenated words, contractions, abbreviations and languages that do not separate every word with spaces can be counted differently in other applications.", "Character totals use Unicode code points, not visual symbols or UTF-16 code units. For example, a family emoji can be made from several code points. The no-whitespace total excludes spaces, tabs and line breaks. Blank lines separate paragraphs."] },
      { heading: "Plan how much time a draft needs", paragraphs: ["Reading time assumes 200 words per minute, while speaking assumes 130. These are planning estimates, not a measurement of your individual speed. Rehearse a speech to account for pauses, slide changes and audience questions.", "The input accepts up to 50,000 UTF-16 code units. The text is analyzed within the page; avoid entering sensitive information."] },
    ],
    example: { title: "A two-minute presentation", paragraphs: ["A 260-word draft has an estimated speaking time of 260 divided by 130, or 2 minutes. Its estimated reading time is 1.3 minutes. Try a real timed rehearsal before cutting or adding material."] },
    faqs: [
      { question: "Does the character count include spaces?", answer: "Both totals are shown: one includes all code points, and the other excludes whitespace." },
      { question: "Is the estimated speaking time guaranteed?", answer: "No. It is based on 130 words per minute; your actual delivery speed and pauses may differ." },
      { question: "Can I count text from a PDF?", answer: "Use PDF to Text to extract selectable PDF text, then paste the extracted text here. Scanned pages may not contain selectable text." },
    ],
  },
  "percentage-calculator": {
    reviewedDate: "January 1, 2027",
    intro: "Calculate a fraction of a total, express a part as a percentage, or compare an original amount and a new amount. Choose the calculation that matches your question rather than using the same formula for all five modes.",
    sections: [
      { heading: "Choose the correct percentage formula", bullets: ["X% of Y: multiply Y by X/100.", "X as a percent of Y: divide X by Y, then multiply by 100. The whole cannot be zero.", "Percentage change: subtract the original value from the new value, divide by the positive original value, then multiply by 100.", "Increase or decrease: multiply the original number by 1 plus or minus the percentage divided by 100."] },
      { heading: "Percentage change versus percentage points", paragraphs: ["If a rate changes from 10% to 15%, the difference is 5 percentage points. The relative percentage increase is 50%. These describe different comparisons.", "The percentage-change mode requires a positive original value because comparisons with a zero or negative starting value can be undefined or misleading. Displayed results are rounded for readability."] },
      { heading: "Use the calculator for prices and quantities", paragraphs: ["To compute a discount amount, use the percentage-of-number mode. To find the price after that discount, use decrease mode. These formulas work in any currency, provided both input amounts use the same currency.", "Two consecutive percentage changes are applied to successive totals. For example, a 20% rise followed by a 20% fall does not restore the original number."] },
    ],
    example: { title: "A 15% discount on 80", paragraphs: ["15% of 80 is 12. Decreasing 80 by 15% produces 68. If the price instead rises from 80 to 100, its percentage increase is 25%."] },
    faqs: [
      { question: "Can a percentage exceed 100%?", answer: "Yes. A part may exceed its reference amount, and a number can increase by more than 100%." },
      { question: "Why is a zero whole rejected?", answer: "The share formula divides by the whole. Division by zero is undefined." },
      { question: "Does this tool calculate interest or taxes?", answer: "It performs arithmetic, not country-specific tax or compound-interest calculations. Use a dedicated calculator for those tasks." },
    ],
  },
  "age-calculator": {
    reviewedDate: "January 1, 2027",
    intro: "Find an age on a birthday, today or another chosen date. The calculator uses calendar years and months plus remaining days, and also reports the elapsed number of days and weeks.",
    sections: [
      { heading: "Calculate age on a particular date", paragraphs: ["Enter the date of birth and the date on which you want to know the age. Use today to fill the second field with the current date according to your device. The ending date cannot precede the birth date.", "The years and months represent complete calendar periods under the tool's month-end convention. Remaining days are counted after the most recent completed calendar month."] },
      { heading: "Leap years and month ends", paragraphs: ["February 29 is only present in leap years. For period calculations, if the target month has no matching day, the tool uses its final day. A February 29 birth therefore reaches its anniversary on February 28 in a non-leap year under this mathematical convention.", "This is not a claim about the legal definition of age. An institution may follow a different rule. The calculator ignores time of birth and uses date-only arithmetic, so daylight-saving time does not change the elapsed day count."] },
      { heading: "Choose the result that fits your question", paragraphs: ["Years, months and days are useful for expressing calendar age. Total days are useful when comparing two date intervals. Multiplying age in years by 365 may be inaccurate because the interval can include leap days."] },
    ],
    example: { title: "A birthday calculation", paragraphs: ["Enter 2000-06-15 as the birth date and 2026-12-30 as the calculation date. The result is 26 years, 6 months and 15 days. Changing the second date to 2026-06-15 gives exactly 26 years."] },
    faqs: [
      { question: "Can I calculate age on a future date?", answer: "Yes. Choose the future reference date instead of using today." },
      { question: "Does the tool consider the time of birth?", answer: "No. It compares calendar dates, not precise timestamps." },
      { question: "Can this prove legal eligibility?", answer: "No. Check the relevant organization or authority for the applicable age rule." },
    ],
  },
  "date-calculator": {
    reviewedDate: "January 1, 2027",
    intro: "Compare calendar dates or calculate a date before or after a chosen starting point. The date difference mode includes both elapsed days and an inclusive count, while the date-shift mode supports days, weeks, months and years.",
    sections: [
      { heading: "Elapsed days versus inclusive days", paragraphs: ["Elapsed days count the difference between dates. From July 1 to July 2, one day has elapsed. When counting both July 1 and July 2 on a schedule, the inclusive count is two days.", "Use the inclusive result when both endpoints belong to the period. Check the actual deadline or booking rules before choosing a count."] },
      { heading: "Add or subtract a calendar period", paragraphs: ["Choose the second calculation mode, enter a starting date, and specify the amount and unit. Use a negative amount to move backwards. Weeks are seven days; months and years use calendar arithmetic.", "If a target month does not contain the original day, it is clamped to the last day of that month. Adding one month to January 31 in 2026 gives February 28, not March 3."] },
      { heading: "What the calculator does not include", paragraphs: ["The tool works with date-only Gregorian calendar arithmetic, so a daylight-saving transition does not shorten or lengthen a calendar day in this result. It does not remove weekends or public holidays.", "Valid dates must be between year 0001 and year 9999. Official deadlines may use business days or jurisdiction-specific rules; verify those separately."] },
    ],
    example: { title: "Plan a 14-day period", paragraphs: ["From June 1 to June 15, 14 days elapse; counting both dates gives 15 days. To find a date 14 days after June 1, use the shift mode with 14 days."] },
    faqs: [
      { question: "Are weekends included?", answer: "Yes. All calendar days are included, including weekends and holidays." },
      { question: "Does adding one month always add 30 days?", answer: "No. A calendar month follows the target month and the month-end rule." },
      { question: "Can I find a date in the past?", answer: "Yes. Use a negative amount in the add-or-subtract mode." },
    ],
  },
  "unit-converter": {
    reviewedDate: "January 1, 2027",
    intro: "Convert common measurement units when reading international recipes, product dimensions, travel information or computer storage specifications. Choose the measurement type first to avoid comparing incompatible quantities.",
    sections: [
      { heading: "Select a measurement type and units", paragraphs: ["Enter a value, select its current unit and choose the unit you need. The converter covers length, mass, volume, area, speed, temperature and digital storage.", "Most conversions use a fixed multiplier based on a common reference unit. Temperature needs an offset as well. For example, Fahrenheit equals Celsius times 9/5 plus 32. Results are rounded for display."] },
      { heading: "US and imperial volume are different", paragraphs: ["A US liquid gallon is 3.785411784 litres; an imperial gallon is 4.54609 litres. Fluid ounces also differ between the two systems. Choose the exact unit that appears on your container or instructions.", "A fluid ounce is a volume unit, while an ounce in the mass category measures mass. Converting between volume and mass requires the substance's density and is not supported here."] },
      { heading: "Decimal and binary storage units", paragraphs: ["One megabyte (MB) is 1,000,000 bytes, while one mebibyte (MiB) is 1,048,576 bytes. Software may label binary sizes as MB, so check its convention when comparing file sizes and device capacities.", "For measurements with important safety or engineering implications, verify the precision and permitted tolerances independently."] },
    ],
    example: { title: "Convert 10 kilometres to miles", paragraphs: ["One international mile equals 1,609.344 metres. Ten kilometres equals 10,000 metres, so dividing by 1,609.344 gives approximately 6.213712 miles. For everyday distances, 6.21 miles may be adequate."] },
    faqs: [
      { question: "Can I convert Celsius into Fahrenheit?", answer: "Yes. Choose Temperature, then select Celsius as the source and Fahrenheit as the destination." },
      { question: "Are US gallons the same as imperial gallons?", answer: "No. Choose the appropriate gallon from the separate volume options." },
      { question: "Can this convert cups of flour into grams?", answer: "No. Volume-to-mass conversions require the ingredient density and can depend on how it is packed." },
    ],
    sources: [{ name: "NIST Guide to the SI, Appendix B: conversion factors", url: "https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors" }],
  },
  "random-number-generator": {
    reviewedDate: "January 1, 2027",
    intro: "Generate whole numbers for classroom exercises, simulations, selecting items from a numbered list and other casual random choices. Set both ends of the range and choose whether repeated numbers are allowed.",
    sections: [
      { heading: "Generate one or more integers", paragraphs: ["Enter a minimum and maximum inclusive number, followed by the number of results. Generate numbers to produce a fresh sample. Values must be whole numbers from minus one billion to one billion, and each request supports up to 1,000 results.", "Select unique numbers when no value should appear twice. The requested count cannot exceed the number of integers available in the range."] },
      { heading: "How the selection avoids biased rounding", paragraphs: ["The generator uses the browser's cryptographic random-number API rather than rounding a decimal result. Rejection sampling avoids favoring some integers when the number of available outcomes does not divide evenly into the generator's range.", "For unique selections, a partial shuffle samples without replacing a previously chosen value. The sequence is not necessarily sorted."] },
      { heading: "Use the results appropriately", paragraphs: ["Number a list of eligible items from 1 through the last item, then choose the same range in the tool. Preserve the original list so each generated value corresponds to exactly one item.", "This is a casual selection utility. It does not provide an independently audited draw record, reproducible seeds or a complete security-key generator."] },
    ],
    example: { title: "Select three different classroom questions", paragraphs: ["Create a numbered list of 20 questions. Enter a minimum of 1, maximum of 20, and count of 3. Turn on unique numbers before generating. Each output represents one different question."] },
    faqs: [
      { question: "Are both endpoints included?", answer: "Yes. The minimum and maximum are both eligible outcomes." },
      { question: "Can I prevent duplicate numbers?", answer: "Yes. Enable the unique numbers option and choose a count that fits the range." },
      { question: "Can I recreate an identical random sequence?", answer: "No. This tool does not accept a seed or save a reproducible sequence." },
    ],
  },
  "qr-code-generator": {
    reviewedDate: "January 1, 2027",
    intro: "Put a web address or short text into a downloadable static QR code. The image is generated on your device, without a paid QR management service, a hosted redirect or an expiry timer controlled by JamaicaTools.",
    sections: [
      { heading: "Create and download a QR code", paragraphs: ["Paste a complete web address including https://, or enter a short plain-text message. Select the PNG size and choose Generate QR code. Download the PNG and scan the saved image with a device camera before publishing it.", "The input is limited to 1,000 UTF-8 bytes. Non-ASCII characters can require more than one byte each. A shorter URL generally creates a less dense pattern."] },
      { heading: "Static versus dynamic QR codes", paragraphs: ["A static code contains the supplied data directly. You can print and distribute the downloaded image without paying JamaicaTools to keep its destination active. If it contains a link, the linked website must still remain available.", "The QR code cannot be edited after printing; generate a replacement if the destination changes. Unlike a dynamic redirection service, this tool does not capture scan statistics or route visitors through JamaicaTools."] },
      { heading: "Prepare a code for print or sharing", paragraphs: ["Use the larger PNG sizes when preparing artwork. Keep the black-on-white contrast and the supplied four-module blank margin; cropping away the margin or stretching the image can make scanning harder.", "Test the final printed size, lighting and distance with several devices. Do not encode confidential data: anyone who sees the code can read its contents."] },
    ],
    example: { title: "Place a menu link on a flyer", paragraphs: ["Enter https://example.com/menu as an illustrative menu address, choose a 512 or 1024 pixel PNG, then download it. In real use, substitute your actual public menu URL and confirm the final artwork opens that exact address."] },
    faqs: [
      { question: "Will my static QR code expire?", answer: "JamaicaTools does not impose an expiration or redirect subscription. The destination itself must remain available." },
      { question: "Can I edit the link after printing?", answer: "No. Generate a new static code when the encoded link changes." },
      { question: "Does the QR tool track scans?", answer: "No. The code stores your text or URL directly, and the tool does not collect scan statistics." },
    ],
    sources: [{ name: "DENSO WAVE: QR Code printing margins", url: "https://www.qrcode.com/en/howto/code.html" }],
  },
};
