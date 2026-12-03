import {ChatPanel} from "@/components/assistant/chat-panel";import {Container} from "@/components/ui/container";export const instant=false;
export default async function Page({params}:{params:Promise<{locale:string}>}){const {locale}=await params;return <main className="interior-page"><Container><ChatPanel locale={locale==="en"?"en":"fa"}/></Container></main>}
