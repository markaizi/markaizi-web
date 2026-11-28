import { SITE_URL, ORG_ID } from "@/lib/seo";

// Kurucu bilgisi — kişi sayfası, Organization.founder, video/blog yazarı, uzman sayfaları ve llms.txt
// aynı kaynaktan beslenir.
//
// ÖNEMLİ (kişi varlığı / entity): "Samet Sağlam" adı aramalarda başka kişilerle (ör. bir akademisyen,
// İstanbul'daki farklı bir LinkedIn profili) karışıyor. Google ve yapay zekâ sistemlerinin doğru kişiyi
// markaizi ile eşleştirmesini en çok şu iki şey güçlendirir:
//   1) sameAs: kişisel LinkedIn, Instagram, YouTube vb. — her biri biyografisinde markaizi.com.tr/samet-saglam
//      linkini taşımalı (iki yönlü bağlantı).
//   2) Fotoğraf (image): aynı yüz fotoğrafı tüm profillerde ve bu sayfada.
// Hesaplar açıldıkça SAME_AS listesine, fotoğraf eklenince IMAGE alanına yaz.
export const FOUNDER = {
  name: "Samet Sağlam",
  alternateName: ["Samet Saglam", "markaizi Samet Sağlam"],
  path: "/samet-saglam",
  jobTitle: "Kurucu",
  sameAs: [] as string[],
  image: "" as string, // ör. `${SITE_URL}/samet-saglam.webp`
};

export const FOUNDER_URL = `${SITE_URL}${FOUNDER.path}`;
export const FOUNDER_ID = `${FOUNDER_URL}#person`;

// Kişinin kendini tanımladığı meslekler — "Ankara sosyal medya uzmanı" gibi sorgularda kişiyi bu
// rollerle ilişkilendirmek için Person.hasOccupation'a girer. Her birinin sitede ayrı bir açıklama sayfası var.
export const FOUNDER_ROLES = [
  { name: "Sosyal Medya Uzmanı", path: "/ankara-sosyal-medya-uzmani" },
  { name: "Meta Reklam Uzmanı", path: "/ankara-meta-reklam-uzmani" },
  { name: "Dijital Pazarlama Uzmanı", path: "/ankara-dijital-pazarlama-uzmani" },
];

// Tek cümlelik ayırt edici tanım — aynı adı taşıyan diğer kişilerden ayırmak için
export const FOUNDER_DISAMBIGUATION =
  "Ankara Siteler'deki dijital reklam ajansı markaizi'nin kurucusu; sosyal medya ve Meta reklam uzmanı.";

// Diğer şemalarda kısa referans (tam tanım kişi sayfasında)
export const founderRef = {
  "@type": "Person",
  "@id": FOUNDER_ID,
  name: FOUNDER.name,
  url: FOUNDER_URL,
};

export function founderJsonLd() {
  return {
    "@type": "Person",
    "@id": FOUNDER_ID,
    name: FOUNDER.name,
    givenName: "Samet",
    familyName: "Sağlam",
    alternateName: FOUNDER.alternateName,
    url: FOUNDER_URL,
    ...(FOUNDER.image ? { image: FOUNDER.image } : {}),
    jobTitle: ["markaizi Kurucusu", ...FOUNDER_ROLES.map((r) => r.name)],
    disambiguatingDescription: FOUNDER_DISAMBIGUATION,
    description:
      "Samet Sağlam, Ankara Siteler merkezli dijital reklam ajansı markaizi'nin kurucusu; Ankara'da sosyal medya uzmanı, Meta (Instagram ve Facebook) reklam uzmanı ve dijital pazarlama uzmanı olarak çalışır. Reklamcılığa Siteler'de matbaa ve katalog tasarımıyla başladı; on yılı aşkın deneyimle 200'ün üzerinde işletmeyle çalıştı. Mobilya sektörü ana uzmanlık alanıdır: yedi yıldır birlikte çalıştığı Alitel Mobilya her yıl İstikbal bayileri arasında Türkiye ciro birinciliğini aldı. YouTube kanalında işletme sahipleri için dijital pazarlama rehberleri anlatır.",
    worksFor: { "@type": "Organization", "@id": ORG_ID, name: "markaizi", url: SITE_URL },
    workLocation: {
      "@type": "Place",
      name: "Siteler, Altındağ, Ankara",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Ankara",
        addressRegion: "Ankara",
        addressCountry: "TR",
      },
    },
    nationality: { "@type": "Country", name: "Türkiye" },
    knowsLanguage: "tr",
    hasOccupation: FOUNDER_ROLES.map((r) => ({
      "@type": "Occupation",
      name: r.name,
      occupationLocation: { "@type": "City", name: "Ankara" },
      mainEntityOfPage: `${SITE_URL}${r.path}`,
    })),
    knowsAbout: [
      "Dijital pazarlama",
      "Sosyal medya yönetimi",
      "Meta (Instagram ve Facebook) reklamları",
      "Google reklamları",
      "TikTok reklamları",
      "Mobilya sektörü pazarlaması",
      "Reklam kreatifi ve video içerik stratejisi",
      "Dönüşüm takibi (Meta Pixel, Conversions API, Google Tag Manager)",
      "Yapay zeka arama görünürlüğü (GEO) ve ChatGPT reklamları",
    ],
    ...(FOUNDER.sameAs.length ? { sameAs: FOUNDER.sameAs } : {}),
  };
}
