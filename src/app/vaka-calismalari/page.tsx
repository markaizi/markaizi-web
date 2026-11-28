import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/sections/Footer";
import WhatsApp from "@/components/WhatsApp";
import Breadcrumb from "@/components/Breadcrumb";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, SITE_URL, ORG_ID, OG_IMAGES } from "@/lib/seo";
import { YAYINDAKI_VAKALAR, vakaPath } from "@/lib/vaka-data";

const PATH = "/vaka-calismalari";
const TITLE = "Vaka Çalışmaları — Mobilya Bayileri ve İşletmelerle Gerçek İş Birlikleri | markaizi";
const DESC =
  "markaizi'nin gerçek müşteri vakaları: İstikbal, Doğtaş ve Kelebek bayileri başta olmak üzere mobilya ve yerel işletmelerde Meta, Google ve sosyal medya çalışmaları.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: `${SITE_URL}${PATH}` },
  openGraph: { images: OG_IMAGES, siteName: "markaizi", title: TITLE, description: DESC, type: "website", locale: "tr_TR", url: `${SITE_URL}${PATH}` },
};

const collectionJsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "markaizi Vaka Çalışmaları",
  url: `${SITE_URL}${PATH}`,
  description: DESC,
  inLanguage: "tr",
  publisher: { "@id": ORG_ID },
  mainEntity: {
    "@type": "ItemList",
    itemListElement: YAYINDAKI_VAKALAR.map((v, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${SITE_URL}${vakaPath(v)}`,
      name: `${v.firma} — ${v.kisaBaslik}`,
    })),
  },
};

export default function VakaListPage() {
  return (
    <>
      <JsonLd data={collectionJsonLd} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Ana Sayfa", path: "/" }, { name: "Vaka Çalışmaları", path: PATH }])} />
      <Navbar />
      <main id="icerik" tabIndex={-1}>
        <section className="relative overflow-hidden pt-32 pb-14" style={{ background: "var(--bg)" }}>
          <div className="max-w-[1000px] mx-auto px-6 relative z-10">
            <Breadcrumb items={[{ name: "Ana Sayfa", path: "/" }, { name: "Vaka Çalışmaları" }]} />
            <span className="section-tag">Gerçek İş Birlikleri</span>
            <h1 className="font-black leading-tight mb-5 mt-2" style={{ fontSize: "clamp(30px,5vw,50px)", letterSpacing: "-1px" }}>
              Vaka <span className="gradient-text">Çalışmaları</span>
            </h1>
            <p className="text-[#8a8a9a] text-[18px] leading-relaxed max-w-[760px]">
              Müşterilerimizin izniyle paylaştığımız gerçek çalışmalar. Her vakada ne yaptığımızı ve ne olduğunu anlatıyoruz;
              rakamlar gerçektir, sonuçlar garanti değil örnektir.
            </p>
          </div>
        </section>

        <section className="py-14" style={{ background: "var(--bg-alt)" }}>
          <div className="max-w-[1000px] mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-5">
            {YAYINDAKI_VAKALAR.map((v) => (
              <Link
                key={v.slug}
                href={vakaPath(v)}
                className="block rounded-2xl p-7 transition-all hover:-translate-y-0.5"
                style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
              >
                <span className="text-[12px] font-semibold uppercase tracking-wider text-[#c084fc]">
                  {v.marka} Bayisi · {v.sehir}
                </span>
                <h2 className="font-black text-white text-[22px] leading-tight mt-2 mb-3">{v.firma}</h2>
                <p className="text-[14.5px] text-[#8a8a9a] leading-relaxed mb-4">{v.ozet}</p>
                {v.hizmetler.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {v.hizmetler.map((h) => (
                      <span key={h} className="text-[12px] text-[#c0c0d0] px-3 py-1 rounded-full" style={{ border: "1px solid var(--border)" }}>{h}</span>
                    ))}
                  </div>
                )}
                <span className="text-[14px] font-semibold text-[#c084fc]">Vakayı oku →</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="py-20" style={{ background: "var(--bg)", borderTop: "1px solid var(--border)" }}>
          <div className="max-w-[680px] mx-auto px-6 text-center">
            <h2 className="font-black text-[28px] mb-4">Sıradaki Vaka <span className="gradient-text">Sizin İşletmeniz Olsun</span></h2>
            <p className="text-[#8a8a9a] mb-8 leading-relaxed">Önce mevcut durumunuzu ücretsiz inceleyelim, sonra birlikte karar verelim.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/ucretsiz-analiz" className="btn btn-primary">Ücretsiz Analiz</Link>
              <Link href="/mobilya-reklam-ajansi" className="btn btn-outline">Mobilya Reklam Ajansı</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsApp />
    </>
  );
}
