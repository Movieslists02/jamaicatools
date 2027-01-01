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
  "invoice-generator": {
    reviewedDate: "January 1, 2027",
    intro: "Prepare a clear invoice when a client needs to know what was supplied, what it costs, and how much remains payable. This free generator creates an invoice or quotation PDF on your device. It supports multiple currencies and up to 30 line items without an account or a recurring fee.",
    sections: [
      { heading: "Create an invoice for a real job", paragraphs: ["Give the invoice a unique number from your own records, enter the seller and customer names, and choose the currency agreed with the client. Include contact details, the date issued and an agreed due date. For each service or product, describe the work precisely enough for the customer to match it to the original agreement.", "For hourly work, enter the billable hours as the quantity and the hourly rate as the unit price. Fractional quantities are supported to three decimal places. Enter separate rows for different services, reimbursable expenses or goods so that the customer can verify each amount."] },
      { heading: "Prepare a quotation before invoicing", paragraphs: ["Choose Quotation / estimate to provide a proposed price, issue date and optional validity date. The quotation PDF shows pricing and terms, not a payment or outstanding balance. Once accepted, select Use quotation for invoice to retain customer information, line items and rates while clearing the quotation number, dates, terms and payment amount. You must review and enter new invoice details. Save the original quotation before converting it."] },
      { heading: "Understand the calculation before sending", paragraphs: ["Each quantity multiplied by its unit price is rounded to the currency's smallest supported unit before the subtotal is calculated. The invoice-wide discount reduces the subtotal first; the tax percentage is then applied to the discounted amount. Finally, the amount already paid is subtracted from the total to calculate the balance due.", "Both discount and tax are optional and are percentages you enter yourself. If different products attract different tax treatment, this single-rate calculation may not be appropriate. Check the requirements where your business operates; the tool does not determine your tax registration status or replace accounting software."] },
      { heading: "Keep a usable record", paragraphs: ["Download and open the final PDF. Compare the invoice number, currency, description, dates, tax, total and outstanding balance against your agreed price. Retain a copy in your own records and send it through your usual secure communication channel. For larger invoices, the PDF uses multiple pages.", "The form does not store a client list, create payment links, send emails or automatically record payments. Inputs remain in the current page rather than being sent to a JamaicaTools invoice service. Standard PDF-font text is selectable; characters that need other installed browser fonts are rendered as images. Verify those characters in the downloaded PDF."] },
    ],
    example: { title: "Invoice a freelance project with a partial payment", paragraphs: ["A freelancer supplies 8.5 hours of design at USD 40 per hour plus one illustration for USD 60. The subtotal is USD 400. A 10% agreed discount reduces it by USD 40, leaving USD 360. If you enter an illustrative 5% tax, tax is USD 18 and the final total is USD 378. If the client has already paid USD 100, the balance due is USD 278. The tax rate here is only a calculation example, not advice about a particular country."] },
    faqs: [
      { question: "Can I download an invoice without signing up?", answer: "Yes. Enter the invoice details, calculate the invoice, and download the PDF. There is no account, free trial, or paid export requirement." },
      { question: "Can I invoice in currencies other than US dollars?", answer: "Yes. Choose from the supported currency codes. Japanese yen uses whole units and the other listed currencies use two decimal places. This does not convert exchange rates." },
      { question: "Can I make a quotation and use it for an invoice later?", answer: "Yes. Select the quotation document type, save the quotation PDF, and use the conversion button after calculating it. Enter fresh invoice details and check the prices before downloading the invoice." },
      { question: "Can I record a deposit or partial payment?", answer: "Yes. Enter the amount already paid, and the calculator subtracts it from the invoice total to show the balance due." },
      { question: "Does this automatically comply with tax invoice laws?", answer: "No. Requirements and tax rates vary by jurisdiction and transaction. Confirm required identification, numbering, tax treatment and fields before relying on the document." },
    ],
  },
  "work-hours-calculator": {
    reviewedDate: "January 1, 2027",
    intro: "Calculate the hours actually worked during a week without manually subtracting unpaid breaks or converting minutes into decimal hours. Use the timesheet for personal recordkeeping, preparing hourly client invoices or checking hours against your own shift records.",
    sections: [
      { heading: "Use the hours for an invoice", paragraphs: ["After calculating a positive total, select Create invoice from hours to open an invoice draft with the quantity set to the calculated time, rounded to three decimal places. Review the quantity using your agreed billing method, enter the rate, and fill out the remaining invoice details. The transfer is performed within your browser; it does not send the timesheet or create a customer record. For exact billing from individual minutes, check the total against your original CSV."] },
      { heading: "Enter shifts and breaks", paragraphs: ["Enter the start and end time for each day worked. Leave days off blank. If a shift ends the following calendar day, tick the overnight option for the day it started. The maximum represented shift is 24 hours and each day accepts one shift. Enter unpaid breaks in whole minutes, not in decimal hours.", "For a split shift with a long unpaid gap, the gap may be included as an unpaid break if no other paid work occurs then. Otherwise keep separate records for the individual shifts, since this tool does not manage multiple shift entries per day."] },
      { heading: "Why decimal hours differ from hours and minutes", paragraphs: ["One hour contains 60 minutes, not 100. Seven hours and 45 minutes is 7.75 decimal hours, not 7.45. The calculator adds the exact net minutes from every shift first, then displays the weekly decimal hours rounded to two places. Daily decimal values in the exported CSV are rounded for display, so their sum can differ slightly from the total derived from exact minutes."] },
      { heading: "Export a usable timesheet", paragraphs: ["Download the CSV to open it in a spreadsheet and retain the start, end, overnight marker, break minutes, worked minutes and decimal hours for the entered days. Label the saved file with the week dates in your own records. Review hours before billing or submitting to an employer.", "Clock-time calculations cannot account for a change in daylight saving or time zones, and overnight shifts are assigned to their starting day. Pay rates, overtime rules, legally required breaks and payroll rounding are separate considerations."] },
    ],
    example: { title: "Calculate a week including an overnight shift", paragraphs: ["Monday 09:00–17:00 with a 30-minute unpaid break is 7 h 30 min. Tuesday 09:00–17:15 with a 45-minute break is also 7 h 30 min. Friday 22:00–06:00 with Overnight selected and a 30-minute break is 7 h 30 min. The resulting total for these three shifts is 22 h 30 min, or 22.50 decimal hours."] },
    faqs: [
      { question: "How do I calculate an overnight shift?", answer: "Enter the starting and ending clock time, tick Overnight and add unpaid break minutes. The ending time must be no later than the starting clock time." },
      { question: "Can I use just one day?", answer: "Yes. Enter one shift and leave the remaining days blank." },
      { question: "Does the calculator include overtime pay?", answer: "No. It calculates elapsed work minutes after unpaid breaks, not wages or legally defined overtime." },
      { question: "Can I open the result in a spreadsheet?", answer: "Yes. Download the CSV, which includes the raw minutes and decimal hours as well as the shift times." },
    ],
  },
  "tip-calculator": {
    reviewedDate: "January 1, 2027",
    intro: "Work out an optional gratuity and divide a shared bill among diners. The calculator uses the currency's smallest supported unit, so the allocated shares add up to the exact total instead of leaving a rounding difference.",
    sections: [
      { heading: "Choose the amount to tip on", paragraphs: ["Enter the amount on the bill before adding a new tip. If you wish to calculate the tip on the pre-tax subtotal, enter it separately as the tip base. The full bill is still used when calculating the final amount payable.", "Choose your own percentage. A service charge or gratuity may already be included on the receipt, and customs vary between countries and establishments. Check the bill rather than treating preset buttons as recommendations."] },
      { heading: "Split the total without missing a cent", paragraphs: ["The tip equals the selected amount multiplied by the percentage, rounded to the currency's smallest unit. The tip is added to the full bill, then the total is divided by the number of people.", "If the total cannot be divided equally to the smallest unit, some people pay that unit more than the others. The result shows how many people pay each amount; participants decide who covers the rounding difference. The tool calculates equal shares, not individual order balances."] },
      { heading: "Use a currency that matches the receipt", paragraphs: ["The currency selector displays the selected currency code and uses two decimal places for most supported currencies or whole units for Japanese yen. It does not convert the bill, determine tax or apply any local service-charge convention. If the terminal uses a different rounding convention, compare the final amount against the actual receipt."] },
    ],
    example: { title: "Split a USD 100.05 bill between three diners", paragraphs: ["If the chosen tip base is USD 90 and the tip percentage is 15%, the tip is USD 13.50. The full amount due becomes USD 113.55, so each person pays USD 37.85. If the total had instead been USD 113.56, one diner would pay USD 37.86 and two would pay USD 37.85."] },
    faqs: [
      { question: "Can I calculate a tip before tax?", answer: "Yes. Enter the full bill and a separate tip base for the amount you want to tip on." },
      { question: "Can I split a bill without adding a tip?", answer: "Yes. Select the 0% shortcut or enter zero as the tip percentage." },
      { question: "Why do some people pay slightly more?", answer: "When the total is not evenly divisible into the smallest currency units, the calculator allocates the remainder so all shares add up exactly." },
      { question: "Does the tool recommend a tip percentage?", answer: "No. Choose the percentage appropriate for your situation and check for any service charge already included." },
    ],
  },
};
