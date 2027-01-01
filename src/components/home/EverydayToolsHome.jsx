import { Link } from "react-router-dom";
import tools from "../../data/tools";
import { everydayHomepageSlugs } from "../../data/toolAvailability";

function EverydayToolsHome() {
  const everyday=everydayHomepageSlugs.map(slug=>tools.find(tool=>tool.slug===slug)).filter(Boolean);
  return (
    <section className="bg-white py-14">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">Free business &amp; everyday tools</h2>
            <p className="mt-3 max-w-2xl text-slate-600">Create invoices, track work hours and handle everyday tasks anywhere in the world. These tools run in your browser without an account.</p>
          </div>
          <Link to="/tools?category=Everyday%20Tools" className="font-semibold text-green-700 hover:text-green-800">Explore everyday tools →</Link>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {everyday.map(tool=>(
            <Link key={tool.slug} to={`/tools/${tool.slug}`} className="group flex items-start gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5 transition hover:border-green-300 hover:bg-green-50">
              <span aria-hidden="true" className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white text-xl font-bold text-green-800">{tool.icon}</span>
              <div className="min-w-0"><h3 className="font-bold text-slate-900 group-hover:text-green-800">{tool.title}</h3><p className="mt-1 text-sm leading-6 text-slate-600">{tool.description}</p></div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
export default EverydayToolsHome;
