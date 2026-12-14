 "use client";

import { useEffect, useMemo, useState } from "react";
import {
  ShieldCheck, LayoutDashboard, Package, Layers, FileText, ClipboardList,
  RefreshCw, FilePlus2, HeartPulse, FolderOpen, Search, Plus, Pencil,
  Trash2, X, ChevronRight, Activity, Wallet, Clock3, AlertCircle, Menu
} from "lucide-react";

const nav = [
  ["dashboard","Overview",LayoutDashboard],
  ["quotes","Quotes",FileText],["products","Products",Package],["coverage","Coverage",Layers],
  ["policies","Policies",ShieldCheck],["endorsements","Endorsements",FilePlus2],
  ["renewals","Renewals",RefreshCw],["claims","Claims",HeartPulse],
  ["evidence","Evidence",FolderOpen],["assessments","Assessment",ClipboardList],
  ["appeals","Appeals",Activity],["settlements","Settlement",Wallet],["audit","Audit Trail",Clock3]
];
const titleCase = s => s.replace(/([A-Z])/g," $1").replace(/^./,x=>x.toUpperCase());
const money = v => new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(Number(v||0));

export default function Home() {
  const [active,setActive] = useState("dashboard");
  const [data,setData] = useState({});
  const [summary,setSummary] = useState({});
  const [search,setSearch] = useState("");
  const [modal,setModal] = useState(false);
  const [editing,setEditing] = useState(null);
  const [form,setForm] = useState({});
  const [busy,setBusy] = useState(false);
  const [notice,setNotice] = useState("");
  const [role,setRole] = useState("Administrator");

  const load = async () => {
    try {
      const keys = nav.filter(x=>x[0]!=="dashboard").map(x=>x[0]);
      const results = await Promise.all(keys.map(async k => [k, await fetch(`/api/${k}`).then(r=>r.json())]));
      setData(Object.fromEntries(results));
      setSummary(await fetch("/api/dashboard").then(r=>r.json()));
    } catch { setNotice("Unable to load workspace data. Check that the server is running."); }
  };
  useEffect(()=>{ load(); },[]);
  useEffect(()=>{ setSearch(""); },[active]);

  const rows = data[active] || [];
  const visible = useMemo(()=>rows.filter(row=>Object.values(row).join(" ").toLowerCase().includes(search.toLowerCase())),[rows,search]);
  const fields = active==="products"?["name","category","basePremium","status"]:
    active==="coverage"?["product","name","limit","deductible","status"]:
    active==="quotes"?["customer","product","sumInsured","premium","status"]:
    active==="policies"?["policyholder","product","startDate","endDate","premium","status"]:
    active==="endorsements"?["policy","type","requestedOn","status"]:
    active==="renewals"?["policy","dueDate","proposedPremium","status"]:
    active==="claims"?["policy","claimant","claimType","claimAmount","submittedOn","status"]:
    active==="evidence"?["claim","documentName","documentType","uploadedOn","status"]:
    active==="assessments"?["claim","assessor","eligibleAmount","recommendation","status"]:
    active==="appeals"?["claim","reason","submittedOn","status"]:
    active==="settlements"?["claim","amount","paymentReference","settledOn","status"]:
    ["actor","action","entity","entityId","timestamp","outcome"];

  const openCreate=()=>{setEditing(null);setForm(Object.fromEntries(fields.map(f=>[f,""])));setModal(true);};
  const openEdit=row=>{setEditing(row);setForm(Object.fromEntries(fields.map(f=>[f,row[f]??""])));setModal(true);};
  const save=async e=>{
    e.preventDefault(); setBusy(true);
    try {
      const url=editing?`/api/${active}/${editing.id}`:`/api/${active}`;
      const res=await fetch(url,{method:editing?"PUT":"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(form)});
      const result=await res.json();
      if(!res.ok) throw new Error(result.error||"Unable to save record");
      setModal(false);setNotice(editing?"Record updated successfully.":"Record added successfully.");await load();
    } catch(err){setNotice(err.message);} finally{setBusy(false);}
  };
  const remove=async row=>{
    if(!confirm(`Delete record ${row.id}?`)) return;
    const res=await fetch(`/api/${active}/${row.id}`,{method:"DELETE"});
    const result=await res.json();
    setNotice(res.ok?"Record deleted.":result.error||"Delete failed.");await load();
  };

  return <div className="min-h-screen flex">
    <aside className="w-64 bg-[#14243b] text-white min-h-screen hidden lg:flex flex-col">
      <div className="px-6 py-7 border-b border-white/10 flex items-center gap-3"><div className="bg-teal-400 text-slate-900 p-2 rounded-xl"><ShieldCheck size={23}/></div><div><div className="font-bold text-xl tracking-tight">InsureCore</div><div className="text-[10px] tracking-[.2em] text-slate-400">INSURANCE OPERATIONS</div></div></div>
      <div className="px-5 pt-6 pb-2 text-[10px] font-bold tracking-[.2em] text-slate-500">WORKSPACE</div>
      <nav className="px-3 space-y-1 flex-1">{nav.map(([key,label,Icon])=><button key={key} onClick={()=>setActive(key)} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-left transition ${active===key?"bg-teal-500 text-slate-950 font-semibold":"text-slate-300 hover:bg-white/10"}`}><Icon size={17}/>{label}</button>)}</nav>
      <div className="p-4 border-t border-white/10"><div className="flex items-center gap-3"><div className="rounded-full bg-slate-600 w-9 h-9 flex items-center justify-center text-sm">IC</div><div><div className="text-sm font-semibold">Workspace User</div><div className="text-xs text-slate-400">Local Demo</div></div></div></div>
    </aside>
    <main className="flex-1 min-w-0">
      <header className="h-16 bg-white border-b border-slate-200 px-5 lg:px-8 flex items-center justify-between">
        <div className="flex items-center gap-3"><div className="lg:hidden text-slate-500"><Menu/></div><div className="text-sm text-slate-500">Workspace <ChevronRight size={14} className="inline mx-1"/> <b className="text-slate-900">{nav.find(x=>x[0]===active)?.[1]}</b></div></div>
        <div className="flex items-center gap-3"><span className="hidden sm:inline text-xs text-slate-400">DEMO ENVIRONMENT</span><select value={role} onChange={e=>setRole(e.target.value)} className="border rounded-lg px-2 py-2 text-xs bg-white"><option>Administrator</option><option>Policyholder</option><option>Insurance Agent</option><option>Underwriter</option><option>Claims Officer</option><option>Finance Officer</option></select></div>
      </header>
      <div className="p-5 lg:p-8 max-w-[1500px] mx-auto">
        {notice&&<div className="mb-4 rounded-lg bg-blue-50 border border-blue-100 px-4 py-3 text-sm text-blue-800 flex justify-between">{notice}<button onClick={()=>setNotice("")}><X size={16}/></button></div>}
        {active==="dashboard"?<>
          <div className="flex flex-wrap justify-between items-end gap-3 mb-7"><div><div className="text-xs font-bold tracking-[.18em] text-teal-700 mb-2">OVERVIEW</div><h1 className="text-3xl font-bold text-slate-900">Insurance Operations</h1><p className="text-slate-500 mt-1">Monitor policies, underwriting activity and claim decisions.</p></div><button onClick={load} className="bg-white border border-slate-200 rounded-lg px-4 py-2.5 text-sm flex gap-2 items-center hover:bg-slate-50"><RefreshCw size={16}/> Refresh</button></div>
          <div className="grid sm:grid-cols-2 xl:grid-cols-5 gap-4 mb-7">
            {[["Products",summary.products,Package,"bg-blue-50 text-blue-700"],["Active Policies",summary.activePolicies,ShieldCheck,"bg-emerald-50 text-emerald-700"],["Open Claims",summary.openClaims,HeartPulse,"bg-amber-50 text-amber-700"],["Pending Reviews",summary.pendingReviews,ClipboardList,"bg-violet-50 text-violet-700"],["Settlement Value",money(summary.settlementValue),Wallet,"bg-teal-50 text-teal-700"]].map(([label,value,Icon,color])=><div key={label} className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm"><div className="flex justify-between items-center"><span className="text-sm text-slate-500">{label}</span><span className={`p-2 rounded-lg ${color}`}><Icon size={18}/></span></div><div className="text-2xl font-bold mt-3">{value??"—"}</div><div className="text-xs text-slate-400 mt-1">Sample workspace data</div></div>)}
          </div>
          <div className="grid xl:grid-cols-3 gap-5">
            <section className="xl:col-span-2 bg-white border border-slate-200 rounded-xl shadow-sm"><div className="p-5 border-b flex justify-between"><div><h2 className="font-bold">Recent Claims</h2><p className="text-xs text-slate-400 mt-1">Latest claim activity</p></div><button onClick={()=>setActive("claims")} className="text-sm text-teal-700 font-semibold">View all</button></div><div className="overflow-x-auto"><table className="w-full text-sm"><thead className="bg-slate-50 text-slate-500"><tr>{["Claim ID","Claimant","Type","Amount","Status"].map(x=><th key={x} className="text-left p-3 font-medium">{x}</th>)}</tr></thead><tbody>{(summary.recentClaims||[]).map(r=><tr key={r.id} className="border-t"><td className="p-3 font-semibold">{r.id}</td><td className="p-3">{r.claimant}</td><td className="p-3">{r.claimType}</td><td className="p-3">{money(r.claimAmount)}</td><td className="p-3"><span className="bg-amber-50 text-amber-700 rounded-full px-2.5 py-1 text-xs">{r.status}</span></td></tr>)}</tbody></table></div></section>
            <section className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm"><h2 className="font-bold mb-4">Workspace modules</h2><div className="space-y-3">{nav.slice(1).map(([key,label,Icon])=><button key={key} onClick={()=>setActive(key)} className="w-full flex items-center justify-between text-sm py-1 hover:text-teal-700"><span className="flex items-center gap-2"><Icon size={16} className="text-slate-400"/>{label}</span><ChevronRight size={15} className="text-slate-300"/></button>)}</div></section>
          </div>
          <p className="text-xs text-slate-400 mt-6">Prototype workspace: sample data is stored in memory and resets when the server restarts. Use synthetic data only.</p>
        </>:<>
          <div className="flex flex-wrap justify-between items-end gap-3 mb-6"><div><div className="text-xs font-bold tracking-[.18em] text-teal-700 mb-2">MANAGEMENT</div><h1 className="text-3xl font-bold">{nav.find(x=>x[0]===active)?.[1]}</h1><p className="text-slate-500 mt-1">Review and maintain insurance operations records.</p></div>{active!=="audit"&&<button onClick={openCreate} className="bg-[#14243b] text-white rounded-lg px-4 py-2.5 text-sm flex items-center gap-2 hover:bg-slate-700"><Plus size={16}/> Add Record</button>}</div>
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
            <div className="p-4 border-b flex flex-wrap items-center justify-between gap-3"><div className="text-sm text-slate-500">{visible.length} records</div><div className="relative"><Search size={16} className="absolute left-3 top-2.5 text-slate-400"/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search records..." className="border border-slate-200 rounded-lg pl-9 pr-3 py-2 text-sm w-64 max-w-full outline-none focus:ring-2 focus:ring-teal-100"/></div></div>
            <div className="overflow-x-auto"><table className="w-full text-sm"><thead className="bg-slate-50 text-slate-500"><tr>{["Record ID",...fields.map(titleCase),"Actions"].map(x=><th key={x} className="text-left p-3 font-semibold whitespace-nowrap">{x}</th>)}</tr></thead><tbody>{visible.map(row=><tr key={row.id} className="border-t border-slate-100 hover:bg-slate-50/70"><td className="p-3 font-semibold text-slate-800 whitespace-nowrap">{row.id}</td>{fields.map(f=><td key={f} className="p-3 text-slate-600 whitespace-nowrap max-w-[220px] truncate">{["premium","basePremium","sumInsured","claimAmount","eligibleAmount","amount","limit","deductible","proposedPremium"].includes(f)&&row[f]!==undefined?money(row[f]):String(row[f]??"—")}</td>)}<td className="p-3"><div className="flex gap-2"><button onClick={()=>openEdit(row)} className="p-2 rounded-md text-slate-500 hover:bg-blue-50 hover:text-blue-700" title="Edit"><Pencil size={15}/></button><button onClick={()=>remove(row)} className="p-2 rounded-md text-slate-500 hover:bg-red-50 hover:text-red-600" title="Delete"><Trash2 size={15}/></button></div></td></tr>)}</tbody></table>{visible.length===0&&<div className="p-12 text-center text-slate-400"><AlertCircle className="mx-auto mb-2" size={24}/>No matching records found.</div>}</div>
          </div>
          <p className="text-xs text-slate-400 mt-5">Local demonstration data only. Role selector is a visual demo and does not enforce access permissions.</p>
        </>}
      </div>
    </main>
    {modal&&<div className="fixed inset-0 bg-slate-950/50 z-50 flex items-center justify-center p-4"><div className="bg-white rounded-2xl shadow-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto"><div className="p-5 border-b flex justify-between items-center"><div><h2 className="font-bold text-lg">{editing?"Edit":"Add"} {nav.find(x=>x[0]===active)?.[1]} Record</h2><p className="text-xs text-slate-400 mt-1">Enter the sample record details below.</p></div><button onClick={()=>setModal(false)} className="p-2 rounded-lg hover:bg-slate-100"><X size={18}/></button></div><form onSubmit={save} className="p-5 grid sm:grid-cols-2 gap-4">{fields.map(field=><label key={field} className="text-sm font-medium text-slate-700">{titleCase(field)}<input required={field!=="reason"&&field!=="paymentReference"} value={form[field]??""} onChange={e=>setForm({...form,[field]:e.target.value})} className="mt-1.5 w-full border border-slate-200 rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-teal-100" placeholder={`Enter ${titleCase(field).toLowerCase()}`}/></label>)}<div className="sm:col-span-2 flex justify-end gap-2 pt-3 border-t"><button type="button" onClick={()=>setModal(false)} className="px-4 py-2 rounded-lg border">Cancel</button><button disabled={busy} className="px-4 py-2 rounded-lg bg-teal-600 text-white disabled:opacity-50">{busy?"Saving...":"Save Record"}</button></div></form></div></div>}
  </div>;
}
