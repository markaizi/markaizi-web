import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/sections/Footer";
import WhatsApp from "@/components/WhatsApp";
import ServiceFAQ from "@/components/ServiceFAQ";
import Breadcrumb from "@/components/Breadcrumb";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, SITE_URL, ORG_ID, OG_IMAGES } from "@/lib/seo";
import { founderRef } from "@/lib/founder";
import { VAKALAR, vakaPath } from "@/lib/vaka-data";

// Yalnızca yayındaki, kendi sayfası olmayan vakalar üretilir; taslaklar 404 döner.
export const dynamicParams = false;

export function generateStaticParams() {
  return VAKALAR.filter((v) => v.published && !v.customPage).map((v) => ({ slug: v.slug }));
}

function find(slug: string) {
  return VAKALAR.find((v) => v.slug === slug && v.published && !v.customPage);
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const v = find(slug);
  if (!v) return {};
  const title = `${v.firma} Vaka Çalışması — ${v.kisaBaslik} | markaizi`;
  const url = `${SITE_URL}${vakaPath(v)}`;
  return {
    title: { absolute: title },
    description: v.ozet,
    alternates: { canonical: url },
    openGraph: { images: OG_IMAGES, siteName: "markaizi", title, description: v.ozet, type: "article", locale: "tr_TR", url, publishedTime: v.datePublished },
  };
}

export default async function VakaPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const v = find(slug);
  if (!v) notFound();
  const url = `${SITE_URL}${vakaPath(v)}`;
  const name = `${v.firma} Vaka Çalışması`;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${name}: ${v.kisaBaslik}`,
    description: v.ozet,
    inLanguage: "tr",
    url,
    mainEntityOfPage: url,
    datePublished: v.datePublished,
    dateModified: v.dateModified ?? v.datePublished,
    author: founderRef,
    publisher: { "@type": "Organization", "@id": ORG_ID, name: "markaizi", logo: { "@type": "ImageObject", url: `${SITE_URL}/logo.svg` } },
    about: { "@type": "Organization", name: v.firma, description: `${v.marka} bayisi, ${v.sehir}` },
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: v.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  const crumbs = [
    { name: "Ana Sayfa", path: "/" },
    { name: "Vaka Çalışmaları", path: "/vaka-calismalari" },
    { name, path: vakaPath(v) },
  ];

  return (
    <>
      <JsonLd data={articleJsonLd} />
      {v.faq.length > 0 && <JsonLd data={faqJsonLd} />}
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <Navbar />
      <main id="icerik" tabIndex={-1}>
        <section className="relative overflow-hidden pt-32 pb-14" style={{ background: "var(--bg)" }}>
          <div className="absolute top-[-200px] right-[-100px] w-[500px] h-[500px] rounded-full pointer-events-none" style={{ background: "radial-gradient(circle,rgba(236,72,153,0.15) 0%,transparent 70%)", filter: "blur(80px)" }} />
          <div className="max-w-[1200px] mx-auto px-6 relative z-10">
            <div className="max-w-[780px]">
              <Breadcrumb items={[{ name: "Ana Sayfa", path: "/" }, { name: "Vaka Çalışmaları", path: "/vaka-calismalari" }, { name }]} />
              <span className="section-tag">Vaka Çalışması · {v.marka} Bayisi · {v.sehir}</span>
              <h1 className="font-black leading-tight mb-5 mt-2" style={{ fontSize: "clamp(30px,5vw,50px)", letterSpacing: "-1px" }}>
                {v.firma}: <span className="gradient-text">{v.kisaBaslik}</span>
              </h1>
              <p className="text-[#8a8a9a] text-[18px] leading-relaxed">{v.ozet}</p>
            </div>
          </div>
        </section>

        {v.stats.length > 0 && (
          <section className="py-10" style={{ background: "var(--bg-alt)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
            <div className="max-w-[1000px] mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
              {v.stats.map((s) => (
                <div key={s.label} className="rounded-xl p-5 text-center" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
                  <div className="text-[22px] md:text-[26px] font-black gradient-text leading-tight mb-1.5">{s.value}</div>
                  <div className="text-[12px] text-[#8a8a9a] leading-snug">{s.label}</div>
                </div>
              ))}
            </div>
          </section>
        )}

        {v.sections.map((s, i) => (
          <section key={s.h2} className="py-14" style={{ background: i % 2 === 0 ? "var(--bg)" : "var(--bg-alt)" }}>
            <div className="max-w-[760px] mx-auto px-6">
              <h2 className="font-black leading-tight mb-5" style={{ fontSize: "clamp(22px,3vw,30px)" }}>{s.h2}</h2>
              {s.paragraphs.map((p, j) => (
                <p key={j} className="text-[#8a8a9a] text-[16px] leading-[1.9] mb-4">{p}</p>
              ))}
              {s.bullets && (
                <ul className="mt-2 space-y-2">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex gap-3 text-[15px] text-[#c0c0d0] leading-relaxed">
                      <span className="mt-[9px] w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: "var(--grad)" }} />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        ))}

        {v.faq.length > 0 && (
          <section className="py-16" style={{ background: "var(--bg)" }}>
            <ServiceFAQ faqs={v.faq} />
          </section>
        )}

        <section className="py-12" style={{ background: "var(--bg-alt)" }}>
          <div className="max-w-[760px] mx-auto px-6 text-center">
            <h2 className="font-black text-[22px] mb-5">İlgili <span className="gradient-text">Sayfalar</span></h2>
            <div className="flex flex-col sm:flex-row flex-wrap gap-3 justify-center">
              {[
                { href: "/mobilya-bayi-reklam-ajansi", label: "Mobilya Bayileri İçin Reklam" },
                { href: "/mobilya-reklam-ajansi", label: "Mobilya Reklam Ajansı" },
                { href: "/vaka-calismalari", label: "Tüm Vaka Çalışmaları" },
              ].map((r) => (
                <Link key={r.href} href={r.href} className="text-[14px] font-semibold text-[#c084fc] px-5 py-2.5 rounded-full transition-all hover:bg-white/[0.06]" style={{ border: "1px solid rgba(168,85,247,0.3)" }}>
                  {r.label} →
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20" style={{ background: "var(--bg)", borderTop: "1px solid var(--border)" }}>
          <div className="max-w-[680px] mx-auto px-6 text-center">
            <h2 className="font-black text-[30px] mb-4">Mağazanız İçin <span className="gradient-text">Ücretsiz Analiz</span></h2>
            <p className="text-[#8a8a9a] mb-8 leading-relaxed">Mevcut hesabınızı ve reklamlarınızı inceleyip size özel yol haritasını paylaşalım. Görüşme ücretsiz, karar sizin.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="https://wa.me/905520772700" target="_blank" rel="noopener noreferrer" className="btn btn-primary">WhatsApp&apos;tan Yaz</a>
              <Link href="/ucretsiz-analiz" className="btn btn-outline">Ücretsiz Analiz</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsApp />
    </>
  );
}
