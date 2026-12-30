import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {InformaticaHub,TOTAL_PAGES,hubUrl} from "@/components/InformaticaHub";

export function generateStaticParams(){
 return Array.from({length:TOTAL_PAGES-1},(_,i)=>({pagina:String(i+2)}));
}

export async function generateMetadata({params}:{params:Promise<{pagina:string}>}):Promise<Metadata>{
 const {pagina}=await params;
 const page=Number(pagina);
 if(!Number.isInteger(page)||page<2||page>TOTAL_PAGES)return{};
 return{
  title:`Informática e Setup: produtos selecionados - página ${page}`,
  description:`Página ${page} da seleção de informática e setup: peças de computador, periféricos, monitores, notebooks e móveis para setup com compatibilidade explicada.`,
  keywords:"informática, setup gamer, peças de computador, periféricos gamer, PC gamer, home office",
  alternates:{canonical:hubUrl(page)},
 };
}

export default async function Page({params}:{params:Promise<{pagina:string}>}){
 const {pagina}=await params;
 const page=Number(pagina);
 if(!Number.isInteger(page)||page<2||page>TOTAL_PAGES)notFound();
 return <InformaticaHub page={page}/>;
}
