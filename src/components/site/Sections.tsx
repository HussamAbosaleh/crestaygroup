import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import logoAsset from "../../assets/logo.png";
import nexusLogo from "../../assets/nexus-logo.webp";
import heroGroup from "../../assets/hero-group.webp";
import nexusDashboard from "../../assets/nexus-dashboard.webp";
import crestayWebsite from "../../assets/crestay-website.webp";
import logoAsset2 from "../../assets/logo2.webp";

import { useI18n } from "../../lib/i18n";
import { Link } from "react-router-dom";
import {
  Sparkles,
  ShieldCheck,
  Award,
  Clock,
  Leaf,
  ArrowUpRight,
  ArrowUp,
  MessageCircle,
  Code2,
  Rocket,
  Globe2,
  Layers,
  TrendingUp,
  Mail,
  MapPin,
  Globe,
} from "lucide-react";

import { SocialLinks } from "./Social";

const fade = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
};

function Kicker({ children, className = "text-[var(--gold)]" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <span className="h-px w-10 bg-[var(--gold)]" />
      <span className={`text-xs font-semibold uppercase tracking-[0.25em] ${className}`}>
        {children}
      </span>
    </div>
  );
}

export function Hero() {
  const { t, lang } = useI18n();
  const dark = lang === "ar" ? "to left" : "to right";
  return (
    <section id="top" className="section-dark relative overflow-hidden pt-44 pb-24 md:pt-56 md:pb-36">
      <img
        src={heroGroup}
        width={1600}
        height={900}
        alt="Crestay Group: zwei Glasfl&#228;chen, verbunden durch einen goldenen Bogen"
        className="absolute inset-0"
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "72% center",
          transform: lang === "ar" ? "scaleX(-1)" : undefined,
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(${dark}, oklch(0.05 0.005 240) 0%, oklch(0.05 0.005 240 / 0.94) 40%, oklch(0.05 0.005 240 / 0.45) 70%, transparent 100%)`,
        }}
      />
      <div
        className="absolute inset-0 md:hidden"
        style={{ background: "oklch(0.05 0.005 240 / 0.55)" }}
      />
      <div className="container-x relative">
        <motion.div {...fade} className="max-w-2xl">
          <Kicker className="text-white">{t("hero.kicker")}</Kicker>
          <h1 className="font-display text-5xl leading-[1.05] tracking-tight text-white md:text-6xl">{t("hero.title")}</h1>
          <p className="mt-8 max-w-xl text-lg text-white/70 md:text-xl">{t("hero.sub")}</p>
          <div className="mt-10 flex flex-wrap items-center gap-3"><a href="#ventures" className="group inline-flex items-center gap-2 rounded-full bg-[var(--gold)] px-7 py-3.5 text-sm font-semibold text-[var(--onyx-deep)]">{t("hero.cta1")}<ArrowUpRight size={16}/></a><a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-[var(--gold)]/40 px-7 py-3.5 text-sm font-semibold text-white">{t("hero.cta2")}</a></div>
          <div className="mt-10 text-xs font-semibold uppercase tracking-[0.25em] text-white/60">{t("hero.tags1")} &#8226; {t("hero.tags2")} &#8226; {t("hero.tags3")} &#8226; {t("hero.tags4")}</div>
        </motion.div>
      </div>
    </section>
  );
}

export function About() {
  const { t } = useI18n();
  return (
    <section id="about" className="bg-background py-24 md:py-32">
      <div className="container-x grid gap-12 md:grid-cols-12 md:gap-16">
        <motion.div {...fade} className="md:col-span-5">
          <Kicker className="text-[var(--onyx-deep)]">{t("about.kicker")}</Kicker>
          <h2 className="text-4xl leading-tight text-foreground md:text-[3.3rem]">
            {t("about.title")}
          </h2>
        </motion.div>
        <motion.div {...fade} className="md:col-span-7 md:pt-8">
          <p className="text-lg leading-relaxed text-muted-foreground md:text-xl">
            {t("about.body")}
          </p>
          <div className="mt-10 grid grid-cols-3 gap-11">
            {[
  { n: t("about.stat.media"), l: t("about.stat.media.l") },
  { n: t("about.stat.technology"), l: t("about.stat.technology.l") },
  { n: t("about.stat.ai"), l: t("about.stat.ai.l") },
].map((s) => (
              <div key={s.l} className="border-t border-border pt-4">
                <div className="font-display text-xl text-foreground md:text-2xl">{s.n}</div>
                <div className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">{s.l}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function VisionMission() {
  const { t } = useI18n();
  const items = [
    { k: "vision", icon: Globe2 },
    { k: "mission", icon: Rocket },
  ];
  return (
    <section className="section-dark relative py-24 md:py-32">
      <div className="absolute inset-0 grid-bg" />
      <div className="container-x relative grid gap-6 md:grid-cols-2">
        {items.map(({ k, icon: Icon }, i) => (
          <motion.div
            key={k}
            {...fade}
            transition={{ ...fade.transition, delay: i * 0.1 }}
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-10 transition-all hover:border-[var(--gold)]/30"
          >
            <Icon className="mb-6 text-[var(--gold)]" size={32} />
            <div className="text-xs font-semibold uppercase tracking-[0.25em] text-[var(--gold)]">
              {t(`vm.${k}.t`)}
            </div>
            <p className="mt-4 font-display text-2xl leading-snug text-white md:text-3xl">
              {t(`vm.${k}.b`)}
            </p>
            <div className="absolute -bottom-20 -right-20 h-48 w-48 rounded-full bg-[var(--gold)] opacity-0 blur-3xl transition-opacity group-hover:opacity-10" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}

const valueIcons = {
  innovation: Sparkles,
  integrity: ShieldCheck,
  excellence: Award,
  longterm: Clock,
  sustain: Leaf,
};

export function Values() {
  const { t } = useI18n();
  const keys: (keyof typeof valueIcons)[] = ["innovation", "integrity", "excellence", "longterm", "sustain"];
  return (
    <section className="bg-background py-24 md:py-32">
      <div className="container-x">
        <motion.div {...fade} className="mx-auto max-w-2xl text-center">
          <Kicker>{t("values.kicker")}</Kicker>
          <h2 className="text-4xl text-foreground md:text-5xl">{t("values.title")}</h2>
        </motion.div>
        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {keys.map((k, i) => {
            const Icon = valueIcons[k];
            return (
              <motion.div
                key={k}
                {...fade}
                transition={{ ...fade.transition, delay: i * 0.08 }}
                className="group rounded-xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-[var(--gold)] hover:shadow-[0_20px_60px_-30px_oklch(0.78_0.12_80/0.5)]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[var(--gold)]/10 text-[var(--gold)] transition-colors group-hover:bg-[var(--gold)] group-hover:text-[var(--onyx-deep)]">
                  <Icon size={22} />
                </div>
                <h3 className="mt-5 font-display text-xl text-foreground">{t(`v.${k}.t`)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t(`v.${k}.b`)}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Structure() {
  const { t } = useI18n();
  return (
    <section id="structure" className="section-dark relative py-24 md:py-32">
      <div className="absolute inset-0 grid-bg" />
      <div className="container-x relative">
        <motion.div {...fade} className="mx-auto max-w-2xl text-center"><Kicker>{t("struct.kicker")}</Kicker><h2 className="text-4xl text-white md:text-5xl">{t("struct.title")}</h2></motion.div>
        <div className="mt-16 flex flex-col items-center">
          <div className="rounded-full border border-[var(--gold)]/40 bg-[var(--gold)]/10 px-6 py-3 font-display text-lg tracking-wide text-white">CRESTAY <span className="gold-text">GROUP</span></div>
          <div className="my-4 h-8 w-px bg-gradient-to-b from-[var(--gold)]/60 to-transparent" />
          <div className="grid w-full gap-6 md:grid-cols-2">
            {[{image:logoAsset2,title:t("struct.crestay.t"),body:t("struct.crestay.b")},{image:nexusLogo,title:"Crestay Nexus",body:t("struct.nexus")}].map(item=><motion.div key={item.title} {...fade} className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-center transition-all hover:-translate-y-1 hover:border-[var(--gold)]/40"><div className="mx-auto flex h-28 w-28 items-center justify-center rounded-xl bg-[var(--onyx-deep)]"><img src={item.image} alt="" className="h-25 w-25 rounded-md"/></div><h3 className="mt-6 font-display text-2xl text-white">{item.title}</h3><p className="mt-2 text-sm text-white/60">{item.body}</p></motion.div>)}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Ventures() {
  const { t } = useI18n();
  return (
    <section id="ventures" className="bg-background py-24 md:py-32">
      <div className="container-x">
        <motion.div {...fade} className="mx-auto max-w-2xl text-center"><Kicker>{t("ven.kicker")}</Kicker><h2 className="text-4xl text-foreground md:text-5xl">{t("ven.title")}</h2></motion.div>
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          <motion.div {...fade} className="group relative flex flex-col overflow-hidden rounded-2xl border border-[oklch(0.88_0.008_200)] bg-white p-8 shadow-[0_18px_50px_-32px_rgba(0,0,0,0.45)] transition-all hover:-translate-y-1 hover:border-[var(--gold)] md:p-10">
            <img src={crestayWebsite} width={1200} height={540} alt="Startseite von crestay.com" className="w-full rounded-xl border border-border"/>
            <h3 className="mt-8 font-display text-3xl text-foreground">Crestay</h3><p className="mt-2 text-sm text-muted-foreground">{t("ven.crestay.tag")}</p>
            <a href="https://www.crestay.com/" target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-[var(--gold)] px-6 py-3 text-sm font-semibold text-[var(--onyx-deep)] transition-all hover:bg-[var(--gold-soft)]">{t("ven.visit")}<ArrowUpRight size={16}/></a>
          </motion.div>
          <motion.div {...fade} transition={{...fade.transition,delay:0.1}} className="group relative flex flex-col overflow-hidden rounded-2xl border border-[oklch(0.88_0.008_200)] bg-white p-8 shadow-[0_18px_50px_-32px_rgba(0,0,0,0.45)] transition-all hover:-translate-y-1 hover:border-[var(--gold)] md:p-10">
            <img src={nexusDashboard} width={1600} height={742} alt="Crestay Nexus: Dashboard mit Beispieldaten" className="w-full rounded-xl border border-border"/><div className="mt-2 text-xs uppercase tracking-widest text-muted-foreground">{t("ven.example")}</div>
            <h3 className="mt-8 font-display text-3xl text-foreground">{t("ven.upcoming.t")}</h3><p className="mt-2 text-sm text-muted-foreground">{t("ven.upcoming.b")}</p><span className="mt-auto pt-8 text-[10px] font-semibold uppercase tracking-widest text-[var(--gold)]">{t("ven.own")}</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
export function Strategy() {
  const { t } = useI18n();
  return <section id="strategy" className="section-dark relative py-24 md:py-32"><div className="absolute inset-0 grid-bg"/><div className="container-x relative"><motion.div {...fade} className="mx-auto max-w-2xl text-center"><Kicker>{t("strat.kicker")}</Kicker><h2 className="text-4xl text-white md:text-5xl">{t("strat.title")}</h2></motion.div><div className="mt-16 grid gap-6 md:grid-cols-3">{[["2026","Crestay"],["2027","Crestay Nexus"],["2028",t("strat.future")]].map(([k,titel])=><motion.div key={k} {...fade} className="rounded-2xl border border-white/10 bg-white/[0.03] p-8"><div className="font-display text-2xl text-white">{titel}</div><p className="mt-3 text-sm leading-relaxed text-white/60">{t(`strat.${k}`)}</p></motion.div>)}</div></div></section>;
}
const whyIcons = [TrendingUp, Code2, Layers, Award, Leaf];

export function Why() {
  const { t } = useI18n();
  return (
    <section className="bg-background py-24 md:py-32">
      <div className="container-x">
        <motion.div {...fade} className="mx-auto max-w-2xl text-center">
          <Kicker>{t("why.kicker")}</Kicker>
          <h2 className="text-4xl text-foreground md:text-5xl">{t("why.title")}</h2>
        </motion.div>
        <div className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4].map((n, i) => {
            const Icon = whyIcons[i];
            return (
              <motion.div
                key={n}
                {...fade}
                transition={{ ...fade.transition, delay: i * 0.08 }}
                className="group rounded-xl border border-border bg-card p-8 transition-all hover:border-[var(--gold)] hover:shadow-[0_20px_60px_-30px_oklch(0.78_0.12_80/0.4)]"
              >
                <Icon className="text-[var(--gold)]" size={26} />
                <h3 className="mt-5 font-display text-2xl text-foreground">{t(`why.${n}.t`)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t(`why.${n}.b`)}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const { t } = useI18n();
  
  return (
    <section id="contact" className="section-dark relative py-24 md:py-32">
      <div className="absolute inset-0 grid-bg" />
      <div className="container-x relative grid gap-16 md:grid-cols-2">
        <motion.div {...fade}>
          <Kicker>{t("contact.kicker")}</Kicker>
          <h2 className="text-4xl text-white md:text-5xl">{t("contact.title")}</h2>

          <div className="mt-12 space-y-5 text-white/80">
            <div className="flex items-center gap-4">
              <MapPin className="text-[var(--gold)]" size={20} />
              <span>{t("contact.location")}</span>
            </div>
            <div className="flex items-center gap-4">
              <Mail className="text-[var(--gold)]" size={20} />
              <a href="mailto:office@crestay.com" className="hover:text-[var(--gold)]">
                office@crestay.com
              </a>
            </div>
            <div className="flex items-center gap-4">
              <a href="https://www.crestaygroup.com/" target="_blank" rel="noopener noreferrer" aria-label="Crestay Group – Startseite">
                <Globe className="text-[var(--gold)]" size={20} />
              </a>
              <a href="https://www.crestaygroup.com/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1">crestaygroup.com<ArrowUpRight size={13} aria-hidden="true" /></a>
            </div>
          </div>

          <div className="mt-10">
            <div className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[var(--gold)]">
              {t("contact.follow")}
            </div>
            <SocialLinks />
          </div>
        </motion.div>

        <motion.form
  {...fade}
  action="https://api.web3forms.com/submit"
  method="POST"
  className="space-y-5 rounded-2xl border border-white/10 bg-white/[0.04] p-8 md:p-10"
>
  <input
    type="hidden"
    name="access_key"
    value="aa5e518f-14e6-4e81-826a-74392f601fee"
  />

  {(["name", "email", "company"] as const).map((f) => (
    <div key={f}>
      <label htmlFor={`contact-${f}`} className="mb-2 block text-xs font-semibold uppercase tracking-widest text-white/60">
        {t(`contact.${f}`)}
      </label>
      <input
        id={`contact-${f}`}
        name={f}
        required={f !== "company"}
        type={f === "email" ? "email" : "text"}
        maxLength={120}
        className="w-full rounded-lg border border-white/20 bg-white/[0.07] px-4 py-3 text-white outline-none transition-colors focus:border-[var(--gold)]"
      />
    </div>
  ))}

  <div>
    <label htmlFor="contact-message" className="mb-2 block text-xs font-semibold uppercase tracking-widest text-white/60">
      {t("contact.message")}
    </label>
    <textarea
      id="contact-message"
      name="message"
      required
      rows={5}
      maxLength={2000}
      className="w-full resize-none rounded-lg border border-white/20 bg-white/[0.07] px-4 py-3 text-white outline-none transition-colors focus:border-[var(--gold)]"
    />
  </div>

  <button
    type="submit"
    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--gold)] px-6 py-3.5 text-sm font-semibold text-[var(--onyx-deep)] transition-all hover:bg-[var(--gold-soft)]"
  >
    {t("contact.send")}
    <ArrowUpRight size={16} />
  </button>
</motion.form>
      </div>
    </section>
  );
}

export function Footer() {
 const { t, lang } = useI18n();
  const home = lang === "ar" ? "/ar" : "/";
  return (
    <footer className="border-t border-white/10 bg-[var(--onyx-deep)] py-16 text-white/70">
      <div className="container-x">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <img src={logoAsset} alt="" className="h-10 w-10 rounded-md" />
              <span className="font-display text-lg text-white">
                CRESTAY <span className="white-text">GROUP</span>
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm text-white/50">{t("footer.tag")} <a href="https://www.crestay.com/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-white/70 hover:text-[var(--gold)]">crestay.com<ArrowUpRight size={13} aria-hidden="true" /></a></p>
            <div className="mt-6">
              <div className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[var(--gold)]">
                {t("footer.follow")}
              </div>
              <SocialLinks />
            </div>
          </div>

       <div className="md:col-span-3">
  <div className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[var(--gold)]">
    {t("footer.quicklinks")}
  </div>

  <ul className="space-y-2 text-sm">
    <li>
      <a href={`${home}#about`} className="hover:text-[var(--gold)]">
        {t("nav.about")}
      </a>
    </li>

    <li>
      <a href={`${home}#structure`} className="hover:text-[var(--gold)]">
        {t("nav.structure")}
      </a>
    </li>

    <li>
      <a href={`${home}#ventures`} className="hover:text-[var(--gold)]">
        {t("nav.ventures")}
      </a>
    </li>

    <li>
      <a href={`${home}#faq`} className="hover:text-[var(--gold)]">
        {t("nav.strategy")}
      </a>
    </li>

    <li>
      <a href={`${home}#contact`} className="hover:text-[var(--gold)]">
        {t("nav.contact")}
      </a>
    </li>

    <li>
  <Link to="/privacy" className="hover:text-[var(--gold)]">
    {t("footer.privacy")}
  </Link>
</li>

<li>
  <Link to="/legal-notice" className="hover:text-[var(--gold)]">
    {t("footer.imprint")}
  </Link>
</li>

<li>
  <button type="button" onClick={()=>window.dispatchEvent(new Event("open-cookie-settings"))} className="hover:text-[var(--gold)]">
    {t("footer.cookie")}
  </button>
</li>
  </ul>
</div>

          <div className="md:col-span-4">
            <div className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[var(--gold)]">
              {t("footer.contact")}
            </div>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-3">
                <MapPin size={16} className="text-[var(--gold)]" />
                <span>{t("contact.location")}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-[var(--gold)]" />
                <a href="mailto:office@crestay.com" className="hover:text-[var(--gold)]">
                  office@crestay.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <a href="https://www.crestaygroup.com/" target="_blank" rel="noopener noreferrer" aria-label="Crestay Group – Startseite">
                  <Globe size={16} className="text-[var(--gold)]" />
                </a>
                <a href="https://www.crestaygroup.com/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1">crestaygroup.com<ArrowUpRight size={13} aria-hidden="true" /></a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/5 pt-6 text-center text-xs text-white/50">
          {t('footer.copyright').replace('{year}', String(new Date().getFullYear()))} 
        </div>
      </div>

    </footer>
  );
}

export function FAQ(){const{t}=useI18n();return <section id="faq" className="section-dark relative py-24 md:py-32"><div className="container-x"><Kicker>{t("faq.title")}</Kicker>{Array.from({length:6},(_,i)=><details className="faq-item" key={i}><summary>{t(`faq.${i+1}.q`)}</summary><p>{t(`faq.${i+1}.a`)}</p></details>)}</div></section>}

export function FloatingActions(){const{t}=useI18n();const[show,setShow]=useState(false);useEffect(()=>{const f=()=>setShow(scrollY>=240);addEventListener("scroll",f);return()=>removeEventListener("scroll",f)},[]);return <div className="floating-actions"><a className="whatsapp" href="https://wa.me/4917640550678" target="_blank" rel="noopener noreferrer" aria-label={t("button.whatsapp")}><MessageCircle/></a>{show&&<button className="to-top" onClick={()=>scrollTo({top:0,behavior:"smooth"})} aria-label={t("button.top")}><ArrowUp/></button>}</div>}
