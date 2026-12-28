import { writeFile, mkdir, readFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';

const routes = [
  ['/', 'de', 'Crestay Group: eigene digitale Marken und Produkte aus Düsseldorf', 'Eigene digitale Marken und Produkte aus Düsseldorf: Crestay für Websites, Shops und Automatisierung, Crestay Nexus für Angebote und Rechnungen.'],
  ['/ar', 'ar', 'Crestay Group: ماركات ومنتجات رقمية من دوسلدورف', 'Crestay Group تطوّر ماركات ومنتجات رقمية خاصة بها من دوسلدورف: كريستاي للمواقع والمتاجر الإلكترونية والأتمتة، و Crestay Nexus للعروض والعقود والفواتير.'],
  ['/privacy', 'de', 'Datenschutzerklärung | Crestay Group', 'Informationen zur Verarbeitung personenbezogener Daten bei Crestay Group.'],
  ['/ar/privacy', 'ar', 'سياسة الخصوصية | Crestay Group', 'معلومات حول معالجة البيانات الشخصية لدى Crestay Group.'],
  ['/legal-notice', 'de', 'Impressum | Crestay Group', 'Gesetzliche Angaben zur Crestay Group.'],
  ['/ar/legal-notice', 'ar', 'بيان قانوني | Crestay Group', 'المعلومات القانونية حول Crestay Group.'],
];
const viteHtml = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8');
const stylesheetTags = [...viteHtml.matchAll(/<link\b(?=[^>]*\brel="stylesheet")[^>]*>/g)].map(match=>match[0]).join('');
const moduleScriptTag = viteHtml.match(/<script\b(?=[^>]*\btype="module")[^>]*><\/script>/)?.[0];
if (!moduleScriptTag) throw new Error('Vite module script tag not found in dist/index.html');
const serverPath = new URL('../dist/server/entry-server.js', import.meta.url);
const { default: ServerApp, I18nProvider: Provider } = await import(serverPath.href);
for (const [route, lang, title, description] of routes) {
  const html = renderToString(React.createElement(StaticRouter,{location:route},React.createElement(Provider,null,React.createElement(ServerApp))));
  const canonical=`https://www.crestaygroup.com${route==='/'?'/':route}`;
  const pair=route.startsWith('/ar')?route.slice(3)||'/':`/ar${route==='/'?'':route}`;
  const jsonLd=route==="/"||route==="/ar"?`<script type="application/ld+json">{"@context":"https://schema.org","@type":"Organization","@id":"https://www.crestaygroup.com/#organization","name":"Crestay Group","legalName":"Crestay Group – Mohamad Hussam Abosaleh","url":"https://www.crestaygroup.com/","logo":"https://www.crestaygroup.com/logo.png","email":"office@crestay.com","description":"Die Crestay Group aus Düsseldorf entwickelt eigene Marken und digitale Produkte und betreut sie selbst.","address":{"@type":"PostalAddress","streetAddress":"Gaußstraße 9","postalCode":"40235","addressLocality":"Düsseldorf","addressCountry":"DE"},"founder":{"@type":"Person","name":"Mohamad Hussam Abosaleh"},"subOrganization":{"@type":"Organization","name":"Crestay","url":"https://www.crestay.com/"},"sameAs":["https://www.facebook.com/CrestayGroup","https://www.instagram.com/crestaygroup","https://www.tiktok.com/@crestay.group"]}</script>`:"";
  const imageAlt=lang==='ar'?'Crestay Group: ماركات ومنتجات رقمية من دوسلدورف':'Crestay Group: eigene digitale Marken und Produkte aus Düsseldorf';
  const head=`<!doctype html><html lang="${lang}" dir="${lang==='ar'?'rtl':'ltr'}"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">${stylesheetTags}<title>${title}</title><meta name="description" content="${description}"><link rel="canonical" href="${canonical}"><link rel="alternate" hreflang="de" href="https://www.crestaygroup.com${route.startsWith('/ar')?pair:route}"><link rel="alternate" hreflang="ar" href="https://www.crestaygroup.com${route.startsWith('/ar')?route:pair}"><link rel="alternate" hreflang="x-default" href="https://www.crestaygroup.com${route.startsWith('/ar')?pair:route}"><meta property="og:title" content="${title}"><meta property="og:description" content="${description}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="https://www.crestaygroup.com/og-image.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${imageAlt}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${title}"><meta name="twitter:description" content="${description}"><meta name="twitter:image" content="https://www.crestaygroup.com/og-image.jpg"><meta name="twitter:image:alt" content="${imageAlt}"><link rel="icon" href="/favicon.ico"><link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">${jsonLd}</head><body><div id="root">${html}</div>${moduleScriptTag}</body></html>`;
  const output=route==='/'?'index.html':`${route.slice(1)}/index.html`;
  const file=new URL(`../dist/${output}`,import.meta.url);await mkdir(dirname(fileURLToPath(file)),{recursive:true});await writeFile(fileURLToPath(file),head);
}
const errorMarkup=`<!doctype html><html lang="de" dir="ltr"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Seite nicht gefunden | Crestay Group</title></head><body><main><h1>Seite nicht gefunden</h1><p>Die angeforderte Seite wurde nicht gefunden.</p><a href="/">Zurück zur Startseite</a></main></body></html>`;
await writeFile(new URL('../dist/404.html',import.meta.url),errorMarkup);
