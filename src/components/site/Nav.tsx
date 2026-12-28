import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import logoAsset from "../../assets/logo.png";
import { useI18n } from "../../lib/i18n";

const links = [["about","nav.about"],["struktur","nav.structure"],["projekte","nav.ventures"],["faq","nav.strategy"],["kontakt","nav.contact"]];
export function Nav(){
 const {lang,t}=useI18n(); const location=useLocation(); const [open,setOpen]=useState(false);
 const counterpart=lang==="de"?`/ar${location.pathname==="/"?"":location.pathname}`:location.pathname.replace(/^\/ar(?=\/|$)/,"")||"/";
 const menu=<>{links.map(([id,key])=><a key={id} href={`#${id}`} onClick={()=>setOpen(false)}>{t(key)}</a>)}</>;
 return <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[oklch(0.05_0.005_240/0.85)] backdrop-blur-xl"><div className="container-x flex h-20 items-center justify-between"><Link to={lang==="ar"?"/ar":"/"} className="flex items-center gap-3 font-medium tracking-[.2em] text-white"><img src={logoAsset} width="120" height="120" alt="Crestay Group" className="h-15 w-15 rounded-lg object-cover"/><span>CRESTAY GROUP</span></Link><nav className="hidden items-center gap-8 lg:flex">{menu}</nav><div className="flex items-center gap-4"><Link className="rounded-full border border-white/20 px-3 py-1 text-xs text-white" to={counterpart}>{lang==="de"?"AR":"DE"}</Link><button className="text-white lg:hidden" onClick={()=>setOpen(!open)} aria-label={t("nav.menu")}>{open?<X/>:<Menu/>}</button></div></div>{open&&<nav className="container-x flex flex-col gap-4 border-t border-white/10 py-5 text-white lg:hidden">{menu}</nav>}</header>;
}
