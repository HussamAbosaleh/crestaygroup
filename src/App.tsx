import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import CookieBanner from "./components/CookieBanner";
import { Nav } from "./components/site/Nav";
import { Hero,About,VisionMission,Values,Structure,Ventures,Strategy,Why,FAQ,Contact,Footer,FloatingActions } from "./components/site/Sections";
import { LegalPage } from "./components/site/LegalPage";
import { useI18n } from "./lib/i18n";
function ScrollToTop(){const{pathname,hash}=useLocation();useEffect(()=>{if(hash){const el=document.getElementById(hash.slice(1));if(el){el.scrollIntoView();return}}window.scrollTo(0,0)},[pathname,hash]);return null}
function HomePage(){return <><Nav/><main><Hero/><About/><VisionMission/><Values/><Structure/><Ventures/><Strategy/><Why/><FAQ/><Contact/></main><Footer/><FloatingActions/></>}
function NotFound(){const{t}=useI18n();return <main className="not-found section-dark"><h1>{t("notfound.title")}</h1><p>{t("notfound.body")}</p><a href="/">{t("legal.back")}</a></main>}
export default function App(){return <><ScrollToTop/><Routes><Route path="/" element={<HomePage/>}/><Route path="/ar" element={<HomePage/>}/><Route path="/privacy" element={<><Nav/><LegalPage type="privacy"/><Footer/><FloatingActions/></>}/><Route path="/legal-notice" element={<><Nav/><LegalPage type="imprint"/><Footer/><FloatingActions/></>}/><Route path="/ar/privacy" element={<><Nav/><LegalPage type="privacy"/><Footer/><FloatingActions/></>}/><Route path="/ar/legal-notice" element={<><Nav/><LegalPage type="imprint"/><Footer/><FloatingActions/></>}/><Route path="*" element={<NotFound/>}/></Routes><CookieBanner/></>}
