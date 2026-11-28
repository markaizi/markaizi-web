// Vaka çalışmaları — liste sayfası (/vaka-calismalari), dinamik vaka sayfaları, site haritası ve llms.txt
// bu dosyadan beslenir. Alitel'in kendi el yazımı sayfası var (src/app/vaka-calismalari/alitel-mobilya);
// burada yalnızca liste kartı için kaydı tutulur (`customPage: true`).
//
// KURAL: Vaka sayfasındaki her rakam ve sonuç GERÇEK olmalı ve müşterinin adının kullanımına izin alınmış
// olmalı. `published: false` olan kayıtlar hiçbir yerde görünmez (sayfa üretilmez, sitemap/llms.txt'e girmez).
// Taslağı yayına almak için: TODO alanlarını doldur → published: true.

export interface VakaStat {
  value: string;
  label: string;
}

export interface Vaka {
  slug: string;
  published: boolean;
  customPage?: boolean; // kendi page.tsx dosyası olan vakalar (Alitel)
  firma: string; // "Alitel Mobilya"
  marka: string; // "İstikbal" — bağlı olduğu ana marka
  sehir: string;
  kisaBaslik: string; // kart ve H1'in gradyanlı kısmı
  ozet: string; // kart + meta açıklama (≤ 160 karakter)
  datePublished: string; // YYYY-MM-DD
  dateModified?: string;
  stats: VakaStat[];
  hizmetler: string[];
  sections: { h2: string; paragraphs: string[]; bullets?: string[] }[];
  faq: { q: string; a: string }[];
}

// Bayi vakalarında ortak, doğru olan anlatım (markaizi'nin çalışma biçimi — sonuç iddiası değil)
const BAYI_ILKELERI = [
  "Marka kurallarına uyum: ana markanın görsel kimliği, kampanya takvimi ve fiyat politikası içinde kalınır",
  "Yerel hedefleme: bayinin hizmet verdiği şehir ve ilçelere odaklanan Meta ve Google kampanyaları",
  "Markanın ulusal kampanyalarını yerel satışa çevirme: genel merkez kampanyası dönemlerinde bütçe ve içerik yoğunlaşır",
  "Ölçüm: mesaj, arama, yol tarifi ve mağaza ziyareti; mümkün olduğunca mağazada kapanan satışa kadar takip",
  "Şeffaflık: reklam bütçesi bayinin kendi hesabından harcanır, hesaplar bayiye aittir",
];

export const VAKALAR: Vaka[] = [
  {
    slug: "alitel-mobilya",
    published: true,
    customPage: true,
    firma: "Alitel Mobilya",
    marka: "İstikbal",
    sehir: "Ankara",
    kisaBaslik: "7 Yıllık Dijital Reklam Ortaklığı",
    ozet: "7 yıl, her yıl İstikbal bayileri arasında Türkiye ciro birinciliği, 10 milyon TL üzeri yönetilen reklam bütçesi; ağırlık Google reklamları.",
    datePublished: "2026-09-26",
    stats: [],
    hizmetler: ["Google reklamları", "Meta reklamları", "Sosyal medya yönetimi"],
    sections: [],
    faq: [],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  // TASLAK — Samet'ten gelecek bilgiler: bayi firma adı, şehir, kaç yıldır, hizmetler, gerçek sonuçlar.
  // ─────────────────────────────────────────────────────────────────────────────
  {
    slug: "dogtas-bayi", // firma adı gelince ör. "xyz-mobilya-dogtas"
    published: false,
    firma: "TODO Firma Adı", // ör. "XYZ Mobilya"
    marka: "Doğtaş",
    sehir: "TODO Şehir",
    kisaBaslik: "Doğtaş Bayisinde Yerel Dijital Büyüme",
    ozet: "TODO — gerçek sonuçla tek cümle (ör. 'X yıldır Meta ve Google reklamları; mağaza ziyaretleri ve mesajlarda ölçülebilir artış').",
    datePublished: "2026-11-29",
    stats: [
      // Yalnızca gerçek rakamlar: { value: "3 Yıl", label: "Kesintisiz iş birliği" }, ...
    ],
    hizmetler: [], // ör. ["Meta reklamları", "Google reklamları", "Sosyal medya yönetimi", "Ürün çekimi"]
    sections: [
      {
        h2: "Kısaca Ne Oldu?",
        paragraphs: [
          "TODO — firma, şehir, iş birliği süresi ve öne çıkan gerçek sonuç (2-3 cümle).",
        ],
      },
      {
        h2: "Başlangıçtaki Durum",
        paragraphs: [
          "TODO — çalışmaya başlamadan önceki sorun: ör. reklamdan mesaj geliyor ama mağazaya dönmüyordu / Doğtaş'ın ulusal kampanyaları yerelde satışa çevrilemiyordu / sosyal medya düzensizdi.",
        ],
      },
      {
        h2: "Ne Yaptık?",
        paragraphs: [
          "Doğtaş gibi ulusal bir markanın bayisinde dijital pazarlama, bağımsız bir mağazadan farklı yürür: ürün, görsel kimlik ve kampanya takvimi ana markadan gelir; bayinin işi bu gücü kendi bölgesindeki müşteriye ve mağaza ziyaretine çevirmektir. Çalışmayı bu ayrım üzerine kurduk.",
        ],
        bullets: BAYI_ILKELERI,
      },
      {
        h2: "Sonuçlar",
        paragraphs: ["TODO — yalnızca gerçek ve paylaşılmasına izin verilen sonuçlar."],
      },
    ],
    faq: [
      { q: "markaizi Doğtaş'ın resmi ajansı mı?", a: "Hayır. markaizi, Doğtaş bayileriyle bağımsız bir dijital reklam ajansı olarak çalışır ve kampanyaları markanın kurallarına uygun şekilde kurar." },
      { q: "Doğtaş bayileri için ne tür reklamlar çalışıyor?", a: "Bayinin bölgesine odaklanan Meta (Instagram ve Facebook) ve Google reklamları; özellikle ana markanın kampanya dönemlerinde yerel mağaza ziyaretine ve mesaja yönelik kampanyalar. En doğru karışım bayinin şehri, rekabeti ve bütçesine göre belirlenir." },
      { q: "Aynı sonuçlar benim mağazam için garanti mi?", a: "Hayır. Her bayinin bölgesi, rekabeti ve satış ekibi farklıdır; hiçbir ajans belirli bir sonucu garanti edemez. Bu vaka, düzenli ve ölçüm odaklı bir çalışmanın örneğidir." },
    ],
  },
  {
    slug: "kelebek-bayi",
    published: false,
    firma: "TODO Firma Adı",
    marka: "Kelebek",
    sehir: "TODO Şehir",
    kisaBaslik: "Kelebek Mobilya Bayisinde Dijital Pazarlama",
    ozet: "TODO — gerçek sonuçla tek cümle.",
    datePublished: "2026-11-29",
    stats: [],
    hizmetler: [],
    sections: [
      { h2: "Kısaca Ne Oldu?", paragraphs: ["TODO — firma, şehir, süre, öne çıkan gerçek sonuç."] },
      { h2: "Başlangıçtaki Durum", paragraphs: ["TODO — başlangıçtaki sorun."] },
      {
        h2: "Ne Yaptık?",
        paragraphs: [
          "Kelebek Mobilya, Türkiye'nin köklü mobilya markalarından biri; bayisinde dijital pazarlamanın işi, bu tanınırlığı bayinin kendi bölgesinde mağaza ziyaretine ve satışa çevirmektir. Çalışmayı ana markanın kuralları ve kampanya takvimi içinde, yerel müşteriye odaklanarak kurduk.",
        ],
        bullets: BAYI_ILKELERI,
      },
      { h2: "Sonuçlar", paragraphs: ["TODO — yalnızca gerçek ve izinli sonuçlar."] },
    ],
    faq: [
      { q: "markaizi Kelebek Mobilya'nın resmi ajansı mı?", a: "Hayır. markaizi, Kelebek bayileriyle bağımsız bir dijital reklam ajansı olarak çalışır ve kampanyaları markanın kurallarına uygun şekilde kurar." },
      { q: "Aynı sonuçlar benim mağazam için garanti mi?", a: "Hayır. Her bayinin bölgesi, rekabeti ve satış ekibi farklıdır; hiçbir ajans belirli bir sonucu garanti edemez." },
    ],
  },
];

export const YAYINDAKI_VAKALAR = VAKALAR.filter((v) => v.published);
export const vakaPath = (v: Vaka) => `/vaka-calismalari/${v.slug}`;
