import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/sections/Footer";
import WhatsApp from "@/components/WhatsApp";
import Breadcrumb from "@/components/Breadcrumb";
import JsonLd from "@/components/JsonLd";
import ServiceFAQ from "@/components/ServiceFAQ";
import { breadcrumbJsonLd, SITE_URL, ORG_ID, OG_IMAGES } from "@/lib/seo";
import { FOUNDER, founderRef } from "@/lib/founder";
import { ORTAK_KANIT, UZMAN_PAGES, type UzmanPage } from "@/lib/uzman-pages";

export function uzmanMetadata(p: UzmanPage): Metadata {
  const url = `${SITE_URL}${p.path}`;
  return {
    title: { absolute: p.title },
    description: p.description,
    alternates: { canonical: url },
    openGraph: { images: OG_IMAGES, siteName: "markaizi", title: p.title, description: p.description, type: "website", locale: "tr_TR", url },
  };
}

export default function UzmanLanding({ page: p }: { page: UzmanPage }) {
  const url = `${SITE_URL}${p.path}`;
  const crumbs = [
    { name: "Ana Sayfa", path: "/" },
    { name: FOUNDER.name, path: FOUNDER.path },
    { name: `Ankara ${p.role}`, path: p.path },
  ];

  const pageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: p.title,
    description: p.description,
    inLanguage: "tr",
    about: founderRef,
    publisher: { "@id": ORG_ID },
    mainEntity: {
      "@type": "Service",
      name: `Ankara ${p.role} hizmeti`,
      serviceType: p.role,
      provider: [founderRef, { "@type": "Organization", "@id": ORG_ID, name: "markaizi", url: SITE_URL }],
      areaServed: [{ "@type": "City", name: "Ankara" }, { "@type": "Country", name: "Türkiye" }],
      description: p.answer,
    },
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: p.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  const digerleri = UZMAN_PAGES.filter((x) => x.path !== p.path);

  return (
    <>
      <JsonLd data={pageJsonLd} />
      <JsonLd data={faqJsonLd} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <Navbar />
      <main id="icerik" tabIndex={-1}>
        <section className="relative overflow-hidden pt-32 pb-16" style={{ background: "var(--bg)" }}>
          <div
            className="absolute top-[-200px] right-[-120px] w-[480px] h-[480px] rounded-full pointer-events-none"
            style={{ background: "radial-gradient(circle,rgba(124,58,237,0.2) 0%,transparent 70%)", filter: "blur(80px)" }}
          />
          <div className="max-w-[900px] mx-auto px-6 relative z-10">
            <Breadcrumb items={[{ name: "Ana Sayfa", path: "/" }, { name: FOUNDER.name, path: FOUNDER.path }, { name: `Ankara ${p.role}` }]} />
            <span className="section-tag !mb-3">Ankara · {p.role}</span>
            <h1 className="font-black leading-tight mb-6" style={{ fontSize: "clamp(30px,4.6vw,48px)", letterSpacing: "-1px" }}>
              {p.h1Lead} <span className="gradient-text">{p.h1Grad}</span>
            </h1>
            <p className="text-[#b4b4c4] text-[18px] leading-relaxed mb-8 max-w-[760px]">{p.answer}</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={`https://wa.me/905520772700?text=${encodeURIComponent(`Merhaba Samet Bey, ${p.role.toLowerCase()} olarak işletmem için görüşmek istiyorum.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                WhatsApp&apos;tan Ulaşın
              </a>
              <Link href="/ucretsiz-analiz" className="btn btn-outline">Ücretsiz Analiz</Link>
              <Link href={FOUNDER.path} className="btn btn-outline">Samet Sağlam Kimdir?</Link>
            </div>
          </div>
        </section>

        <section className="py-16" style={{ background: "var(--bg-alt)" }}>
          <div className="max-w-[900px] mx-auto px-6">
            <h2 className="font-black leading-tight mb-8" style={{ fontSize: "clamp(22px,3vw,30px)" }}>
              {p.role} Olarak <span className="gradient-text">Neler Yapar?</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {p.does.map((x) => (
                <div key={x.t} className="rounded-2xl p-6" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
                  <h3 className="font-bold text-white text-[16px] mb-2">{x.t}</h3>
                  <p className="text-[14px] text-[#8a8a9a] leading-relaxed">{x.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16" style={{ background: "var(--bg)" }}>
          <div className="max-w-[760px] mx-auto px-6">
            <h2 className="font-black leading-tight mb-6" style={{ fontSize: "clamp(22px,3vw,30px)" }}>
              Doğrulanabilir <span className="gradient-text">Deneyim</span>
            </h2>
            <ul className="space-y-3 mb-6">
              {ORTAK_KANIT.map((k) => (
                <li key={k} className="flex gap-3 text-[15px] text-[#b4b4c4] leading-relaxed">
                  <span className="text-[#c084fc] font-bold" aria-hidden="true">✓</span>
                  <span>{k}</span>
                </li>
              ))}
            </ul>
            <Link href="/vaka-calismalari/alitel-mobilya" className="text-[14px] font-semibold text-[#c084fc] underline underline-offset-2">
              Alitel Mobilya vaka çalışmasını okuyun →
            </Link>
          </div>
        </section>

        <section className="py-16" style={{ background: "var(--bg-alt)" }}>
          <div className="max-w-[760px] mx-auto px-6">
            <h2 className="font-black leading-tight mb-8" style={{ fontSize: "clamp(22px,3vw,30px)" }}>
              Nasıl <span className="gradient-text">Çalışılır?</span>
            </h2>
            <ol className="space-y-5">
              {p.steps.map((s, i) => (
                <li key={s.t} className="flex gap-4">
                  <span className="flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center font-black text-white text-[14px]" style={{ background: "var(--grad)" }}>
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-bold text-white text-[16px] mb-1">{s.t}</h3>
                    <p className="text-[14px] text-[#8a8a9a] leading-relaxed">{s.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="py-16" style={{ background: "var(--bg)" }}>
          <div className="max-w-[760px] mx-auto px-6">
            <h2 className="font-black leading-tight mb-3" style={{ fontSize: "clamp(22px,3vw,30px)" }}>
              Ankara&apos;da {p.role} Seçerken <span className="gradient-text">Nelere Bakmalı?</span>
            </h2>
            <p className="text-[#8a8a9a] text-[15px] mb-6">
              Kiminle çalışırsanız çalışın, görüşmeden önce şu soruları sorun:
            </p>
            <ul className="space-y-3">
              {p.checklist.map((c) => (
                <li key={c} className="rounded-xl px-5 py-4 text-[14.5px] text-[#b4b4c4] leading-relaxed" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="py-16" style={{ background: "var(--bg-alt)" }}>
          <ServiceFAQ faqs={p.faq} />
        </section>

        <section className="py-16" style={{ background: "var(--bg)" }}>
          <div className="max-w-[760px] mx-auto px-6">
            <h2 className="font-black leading-tight mb-5" style={{ fontSize: "clamp(20px,2.6vw,26px)" }}>İlgili Hizmetler</h2>
            <div className="flex flex-wrap gap-2 mb-10">
              {p.serviceLinks.map((x) => (
                <Link key={x.h} href={x.h} className="text-[13.5px] font-semibold text-[#c084fc] px-4 py-2 rounded-full transition-all hover:bg-white/[0.06]" style={{ border: "1px solid rgba(168,85,247,0.3)" }}>
                  {x.l}
                </Link>
              ))}
            </div>
            <h2 className="font-black leading-tight mb-5" style={{ fontSize: "clamp(20px,2.6vw,26px)" }}>Samet Sağlam&apos;ın Diğer Uzmanlıkları</h2>
            <div className="flex flex-wrap gap-2">
              {digerleri.map((x) => (
                <Link key={x.path} href={x.path} className="text-[13.5px] font-semibold text-white px-4 py-2 rounded-full transition-all hover:bg-white/[0.06]" style={{ border: "1px solid var(--border)" }}>
                  Ankara {x.role}
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20" style={{ background: "var(--bg-alt)", borderTop: "1px solid var(--border)" }}>
          <div className="max-w-[680px] mx-auto px-6 text-center">
            <h2 className="font-black text-[28px] sm:text-[30px] mb-4">
              Samet Sağlam ile <span className="gradient-text">Görüşün</span>
            </h2>
            <p className="text-[#8a8a9a] mb-8 leading-relaxed">
              Önce işletmenizi tanıyalım, sonra birlikte çalışmanın mantıklı olup olmadığına birlikte karar verelim.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center mb-6">
              <a href="https://wa.me/905520772700" target="_blank" rel="noopener noreferrer" className="btn btn-primary">WhatsApp: +90 552 077 27 00</a>
              <a href="mailto:markaizicom@gmail.com" className="btn btn-outline">markaizicom@gmail.com</a>
            </div>
            <p className="text-[13px] text-[#8a8a9a]">markaizi · Zübeyde Hanım Mah. Elif Sok. No:7/106, Sütçü Kemal İş Merkezi, Siteler, Ankara</p>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsApp />
    </>
  );
}
