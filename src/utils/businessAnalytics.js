// Only these static action names are eligible for measurement. Never pass
// user input, filenames, monetary values, customer details or timesheet data.
export const BUSINESS_ACTION_EVENT = "jamaicatools:business-action";
export const businessActionRoutes = Object.freeze({
  invoice_calculated: "/tools/invoice-generator",
  invoice_pdf_prepared: "/tools/invoice-generator",
  quotation_calculated: "/tools/invoice-generator",
  quotation_pdf_prepared: "/tools/invoice-generator",
  quotation_to_invoice: "/tools/invoice-generator",
  timesheet_calculated: "/tools/work-hours-calculator",
  timesheet_csv_prepared: "/tools/work-hours-calculator",
  timesheet_to_invoice: "/tools/work-hours-calculator",
  bill_split_calculated: "/tools/tip-calculator",
  premium_interest_opened: "/business",
});
export function trackBusinessAction(action) {
  if (!Object.hasOwn(businessActionRoutes, action) || typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(BUSINESS_ACTION_EVENT, {detail:action}));
}
