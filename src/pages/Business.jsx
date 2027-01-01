import { Link } from "react-router-dom";
import { FiArrowRight, FiBriefcase, FiClock, FiFileText, FiGrid, FiLayers, FiUsers, FiCheckCircle, FiRepeat, FiMessageSquare } from "react-icons/fi";
import SEO from "../components/seo/SEO";
import { trackBusinessAction } from "../utils/businessAnalytics";

const workflows = [
  { icon: FiFileText, title: "Quotations and invoices", description: "Prepare a quotation, convert it into an invoice when the customer accepts, and download a professional PDF. Enter your own prices, discounts, taxes and payment details.", path: "/tools/invoice-generator", action: "Create a document" },
  { icon: FiClock, title: "Work hours and timesheets", description: "Calculate a week's paid work, deduct breaks, download a CSV, and bring the calculated hours into a new invoice.", path: "/tools/work-hours-calculator", action: "Calculate hours" },
  { icon: FiGrid, title: "QR codes for your business", description: "Turn a website address or contact information into a static QR code, then download the image for menus, signs or printed documents.", path: "/tools/qr-code-generator", action: "Generate a QR code" },
];

const plannedFeatures = [
  { icon: FiUsers, title: "Customer and payment records", text: "Sync customer records, issued documents, receipts and balances securely across devices." },
  { icon: FiRepeat, title: "Recurring invoices", text: "Prepare repeat invoices for regular clients without re-entering the same details." },
  { icon: FiClock, title: "Projects and employee timesheets", text: "Organize work and hours across projects, clients and team members." },
  { icon: FiLayers, title: "Branded document templates", text: "Use reusable business details, document designs and your own company branding." },
];

export default function Business() {
  return (
    <>
      <SEO title="Free Business Tools for Freelancers and Small Businesses" description="Create quotations and invoices, calculate work hours and generate QR codes for your business. Explore proposed premium tools and share what your business needs." canonical="/business" />
      <section className="bg-gradient-to-b from-white to-slate-50">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-14 md:px-8 lg:grid-cols-[1.25fr_0.75fr] lg:px-14 lg:py-20">
          <div>
            <p className="flex items-center gap-2 text-sm font-semibold text-green-700"><FiBriefcase aria-hidden="true"/> JamaicaTools for Business</p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">From the first quotation to the final invoice.</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">Practical tools for freelancers, independent workers and small businesses worldwide. Create documents, keep track of work hours, and export records directly from your browser.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/tools/invoice-generator" className="rounded-full bg-green-700 px-6 py-3 font-semibold text-white transition hover:bg-green-800">Create a quotation or invoice</Link>
              <Link to="/tools/work-hours-calculator" className="rounded-full border border-slate-300 px-6 py-3 font-semibold text-slate-700 transition hover:border-green-700 hover:text-green-700">Calculate work hours</Link>
            </div>
          </div>
          <div className="rounded-3xl border border-green-200 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-xl font-bold text-slate-900">Your billing workflow</h2>
            <ol className="mt-5 space-y-5">
              {[["Prepare a quotation","Itemize the proposed work and save a PDF."],["Track the work","Record hours and unpaid breaks if you bill by time."],["Create the invoice","Convert an accepted quotation or start a new invoice from hours."],["Keep your records","Download the PDF and spreadsheet."]].map(([title,text],i)=>(
                <li key={title} className="flex gap-4"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-green-100 text-sm font-bold text-green-800">{i+1}</span><div><h3 className="font-semibold text-slate-900">{title}</h3><p className="mt-1 text-sm leading-6 text-slate-600">{text}</p></div></li>
              ))}
            </ol>
          </div>
        </div>
      </section>
      <section className="bg-white py-10">
        <div className="mx-auto max-w-7xl px-4 md:px-8 lg:px-14">
          <div className="flex flex-wrap items-center justify-between gap-5 rounded-3xl border border-green-200 bg-green-50 p-6 sm:p-8">
            <div className="max-w-3xl"><h2 className="text-2xl font-bold text-slate-900">Your private business workspace</h2><p className="mt-3 leading-7 text-slate-700">Save customer details, quotations, invoices and payment records in an encrypted vault on this device. No account or subscription is required for this local edition. Keep encrypted backups; records are not synced to the cloud.</p></div>
            <a href="/business/workspace.html" className="inline-flex items-center gap-2 rounded-xl bg-green-700 px-6 py-3 font-semibold text-white hover:bg-green-800">Open business workspace <FiArrowRight aria-hidden="true"/></a>
          </div>
        </div>
      </section>
      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 md:px-8 lg:px-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div><h2 className="text-3xl font-bold text-slate-900">Free business tools</h2><p className="mt-3 text-slate-600">Use the working tools now. No account required.</p></div>
            <Link to="/tools" className="font-semibold text-green-700 hover:text-green-800">Browse all free tools <span aria-hidden="true">→</span></Link>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {workflows.map(({icon:Icon,title,description,path,action})=>(
              <article key={path} className="flex flex-col rounded-2xl border border-slate-200 bg-slate-50 p-6">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-green-100 text-xl text-green-800"><Icon aria-hidden="true"/></span>
                <h3 className="mt-4 text-xl font-bold text-slate-900">{title}</h3><p className="mt-3 flex-1 leading-7 text-slate-600">{description}</p>
                <Link to={path} className="mt-5 inline-flex items-center gap-2 font-semibold text-green-700 hover:text-green-800">{action}<FiArrowRight aria-hidden="true"/></Link>
              </article>
            ))}
          </div>
          <div className="mt-7 flex items-start gap-3 rounded-2xl border border-green-200 bg-green-50 p-5 text-sm leading-6 text-slate-700"><FiCheckCircle aria-hidden="true" className="mt-1 shrink-0 text-green-800"/><p>These tools process your document and calculation inputs on your device. Save the files you need before leaving; the free tools do not maintain customer accounts, payment records or cloud backups.</p></div>
        </div>
      </section>
      <section className="bg-slate-50 py-14">
        <div className="mx-auto max-w-7xl px-4 md:px-8 lg:px-14">
          <h2 className="text-3xl font-bold text-slate-900">Learn how to manage hourly work</h2>
          <p className="mt-4 max-w-3xl leading-7 text-slate-600">Find out how to record billable time, calculate a client invoice, apply an agreed discount, and preserve your original records.</p>
          <Link to="/blog/how-to-invoice-a-client-for-hourly-work" className="mt-5 inline-flex items-center gap-2 font-semibold text-green-700 hover:text-green-800">Read the invoicing guide <FiArrowRight aria-hidden="true"/></Link>
        </div>
      </section>
      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 md:px-8 lg:px-14">
          <div className="rounded-3xl border border-slate-200 bg-slate-900 p-6 text-white sm:p-10">
            <h2 className="text-3xl font-bold">Help shape JamaicaTools Premium</h2>
            <p className="mt-4 max-w-3xl leading-7 text-slate-200">Our local business workspace is available now. We are exploring optional subscription features for businesses that need secure multi-device access and more advanced workflows. These subscription features are proposals, not available subscriptions.</p>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {plannedFeatures.map(({icon:Icon,title,text})=><div key={title} className="flex gap-4"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-green-100 text-lg text-green-900"><Icon aria-hidden="true"/></span><div><h3 className="font-bold">{title}</h3><p className="mt-1 text-sm leading-6 text-slate-300">{text}</p></div></div>)}
            </div>
            <Link to="/contact?inquiry=premium-business" onClick={()=>trackBusinessAction("premium_interest_opened")} className="mt-8 inline-flex items-center gap-2 rounded-full bg-green-700 px-6 py-3 font-semibold text-white transition hover:bg-green-800"><FiMessageSquare aria-hidden="true"/> Share your interest</Link>
            <p className="mt-3 text-sm text-slate-300">Tell us which features would be useful to you. No payment, account or commitment is required.</p>
          </div>
        </div>
      </section>
    </>
  );
}
