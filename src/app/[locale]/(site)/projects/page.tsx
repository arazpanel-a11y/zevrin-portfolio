import {InteriorPage} from "@/components/portfolio/interior-page";export const instant=false;type Locale="fa"|"en";
export default async function Page({params}:{params:Promise<{locale:string}>}){const {locale}=await params;return <InteriorPage locale={(locale==="en"?"en":"fa") as Locale} kind="projects"/>}
