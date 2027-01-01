import { Link } from "react-router-dom";
import { FiArrowRight, FiBriefcase, FiGrid, FiLayers } from "react-icons/fi";
const pathways=[
  {icon:FiGrid,title:"Everyday tools",text:"Free calculators, QR codes, document and image utilities for everyday tasks.",path:"/tools",action:"Explore free tools"},
  {icon:FiBriefcase,title:"Business tools",text:"Create quotations and invoices, record work hours, and keep downloadable records.",path:"/business",action:"Explore business tools"},
  {icon:FiLayers,title:"Premium research",text:"Help shape optional future features for saved customer records, recurring invoices and project timesheets.",path:"/business",action:"See proposed features"},
];
export default function BusinessPathways(){
  return <section className="bg-white py-12"><div className="mx-auto max-w-7xl px-4">
    <h2 className="text-3xl font-bold text-slate-900">Tools for everyday life and business</h2>
    <div className="mt-7 grid gap-5 md:grid-cols-3">{pathways.map(({icon:Icon,title,text,path,action})=><article key={title} className="flex flex-col rounded-2xl border border-slate-200 bg-slate-50 p-6"><span className="grid h-11 w-11 place-items-center rounded-xl bg-green-100 text-xl text-green-800"><Icon aria-hidden="true"/></span><h3 className="mt-4 text-xl font-bold text-slate-900">{title}</h3><p className="mt-3 flex-1 leading-6 text-slate-600">{text}</p><Link to={path} className="mt-5 inline-flex items-center gap-2 font-semibold text-green-700 hover:text-green-800">{action}<FiArrowRight aria-hidden="true"/></Link></article>)}</div>
  </div></section>;
}
