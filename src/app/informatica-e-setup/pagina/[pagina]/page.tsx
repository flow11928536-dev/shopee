import {notFound} from "next/navigation";
import {InformaticaHub,TOTAL_PAGES,hubMetadata} from "@/components/InformaticaHub";

export function generateStaticParams(){
 return Array.from({length:TOTAL_PAGES-1},(_,i)=>({pagina:String(i+2)}));
}

export async function generateMetadata({params}:{params:Promise<{pagina:string}>}){
 const {pagina}=await params;
 const page=Number(pagina);
 if(!Number.isInteger(page)||page<2||page>TOTAL_PAGES)return{};
 return hubMetadata(page);
}

export default async function Page({params}:{params:Promise<{pagina:string}>}){
 const {pagina}=await params;
 const page=Number(pagina);
 if(!Number.isInteger(page)||page<2||page>TOTAL_PAGES)notFound();
 return <InformaticaHub page={page}/>;
}
