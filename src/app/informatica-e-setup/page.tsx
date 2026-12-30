import type {Metadata} from "next";
import {InformaticaHub} from "@/components/InformaticaHub";
export const metadata:Metadata={title:"Informática e Setup: peças, periféricos e móveis",description:"Monte seu computador sem erro: placa-mãe, processador, memória RAM, SSD, placa de vídeo, fonte, gabinete, monitor e móveis para setup.",keywords:"informática, setup gamer, montar computador, peças de computador, periféricos gamer, PC gamer, home office",alternates:{canonical:"https://www.lojademoveismarilia.com.br/informatica-e-setup"}};
export default function Page(){return <InformaticaHub page={1}/>}
