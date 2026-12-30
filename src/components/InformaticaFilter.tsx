"use client";
import {useEffect,useState} from "react";
export function FilterBar({categories}:{categories:{slug:string;title:string}[]}){
 const [q,setQ]=useState("");const [count,setCount]=useState<number|null>(null);
 useEffect(()=>{
  const cards=Array.from(document.querySelectorAll<HTMLElement>("[data-info-card]"));
  let visible=0;
  for(const c of cards){
   const ok=!q||(c.dataset.name||"").includes(q.toLowerCase());
   c.style.display=ok?"":"none"; if(ok)visible++;
  }
  setCount(visible);
 },[q]);
 return <div className="mb-8">
  <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
   <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Buscar nesta página: Ryzen, monitor, cadeira gamer..." aria-label="Buscar produto de informática nesta página" className="w-full rounded-xl border px-4 py-3"/>
   <select defaultValue="" onChange={e=>{if(e.target.value)window.location.href=`/informatica/${e.target.value}`;}} aria-label="Ver todos os produtos de uma categoria" className="rounded-xl border px-4 py-3">
    <option value="">Ver categoria completa...</option>
    {categories.map(c=><option key={c.slug} value={c.slug}>{c.title.split(":")[0]}</option>)}
   </select>
   {count!==null&&<span className="text-sm font-semibold text-neutral-600">{count} nesta página</span>}
  </div>
  <p className="mt-2 text-sm text-neutral-600">A busca filtra os produtos desta página. Para ver todos os produtos de um tipo, escolha a categoria acima ou navegue pelas páginas abaixo.</p>
 </div>;
}
