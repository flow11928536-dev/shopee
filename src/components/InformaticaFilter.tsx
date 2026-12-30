"use client";
import {useEffect,useState} from "react";
export function FilterBar({categories}:{categories:{slug:string;title:string}[]}){
 const [q,setQ]=useState("");const [cat,setCat]=useState("");const [count,setCount]=useState<number|null>(null);
 useEffect(()=>{
  const cards=Array.from(document.querySelectorAll<HTMLElement>("[data-info-card]"));
  let visible=0;
  for(const c of cards){
   const ok=(!cat||c.dataset.category===cat)&&(!q||(c.dataset.name||"").includes(q.toLowerCase()));
   c.style.display=ok?"":"none"; if(ok)visible++;
  }
  setCount(visible);
 },[q,cat]);
 return <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center">
  <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Buscar produto: Ryzen, monitor, cadeira gamer..." aria-label="Buscar produto de informática" className="w-full rounded-xl border px-4 py-3"/>
  <select value={cat} onChange={e=>setCat(e.target.value)} aria-label="Filtrar por categoria" className="rounded-xl border px-4 py-3">
   <option value="">Todas as categorias</option>
   {categories.map(c=><option key={c.slug} value={c.slug}>{c.title.split(":")[0]}</option>)}
  </select>
  {count!==null&&<span className="text-sm font-semibold text-neutral-600">{count} produtos</span>}
 </div>;
}
