import {HomeExperience} from "@/components/portfolio/home-experience";export const instant=false;type Locale="fa"|"en";
export default async function Page({params}:{params:Promise<{locale:string}>}){const {locale}=await params;return <HomeExperience locale={(locale==="en"?"en":"fa") as Locale}/>}
