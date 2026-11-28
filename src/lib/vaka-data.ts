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

  // Samet'in 29 Kasım 2026 bilgisi: ikisi de Ankara'da, 1 yıldır; Meta reklamları + sosyal medya yönetimi +
  // çekim/içerik üretimi. Firma adları yazılmıyor (Samet'in tercihi). Rakam yok — rakam gelirse stats'a eklenir.
  {
    slug: "ankara-dogtas-bayisi",
    published: true,
    firma: "Ankara'daki Doğtaş Bayisi",
    marka: "Doğtaş",
    sehir: "Ankara",
    kisaBaslik: "Meta Reklamları, Sosyal Medya ve Çekimle 1 Yıl",
    ozet: "Ankara'daki bir Doğtaş bayisiyle 1 yıldır çalışıyoruz: Meta reklamları, sosyal medya yönetimi ve mağazada çekim tek planda.",
    datePublished: "2026-11-29",
    stats: [
      { value: "1 Yıl", label: "Kesintisiz iş birliği" },
      { value: "Meta", label: "Ana reklam kanalı (Instagram ve Facebook)" },
      { value: "Sosyal Medya", label: "Hesap ve içerik yönetimi" },
      { value: "Yerinde Çekim", label: "Showroom, ürün ve Reels içerikleri" },
    ],
    hizmetler: ["Meta reklamları", "Sosyal medya yönetimi", "Çekim ve içerik üretimi"],
    sections: [
      {
        h2: "Kısaca",
        paragraphs: [
          "Ankara'daki bir Doğtaş bayisiyle bir yıldır birlikte çalışıyoruz. Bayinin Instagram ve Facebook hesaplarını yönetiyor, Meta reklamlarını kuruyor ve yönetiyor, içerikleri de mağazada kendimiz çekiyoruz. Üç işi ayrı ayrı değil, tek bir plan içinde yürütüyoruz: çektiğimiz içerik hem hesapta paylaşılıyor hem de reklamın kreatifi oluyor.",
          "Bayinin satış verilerini bu sayfada paylaşmıyoruz. Bu sayfa, bir mobilya bayisinde dijital çalışmanın nasıl kurulduğunu anlatıyor.",
        ],
      },
      {
        h2: "Bayi Pazarlaması Neden Farklı?",
        paragraphs: [
          "Doğtaş gibi ulusal bir markanın bayisinde ürün, görsel kimlik ve kampanya takvimi büyük ölçüde ana markadan gelir. Marka Türkiye genelinde tanınırlığı zaten sağlar; bayinin dijitaldeki işi bu tanınırlığı kendi bölgesindeki müşteriye, mesaja ve mağaza ziyaretine çevirmektir. Müşteri Doğtaş'ı tanır ama hangi mağazaya gideceğine Instagram'da gördüğü yakın ve güvenilir bayiye bakarak karar verir.",
          "Bu yüzden çalışmayı \"markayı tanıtmak\" üzerine değil, \"bu mağazayı tanıtmak\" üzerine kurduk: mağazanın kendisi, ekibi, showroom'daki gerçek ürünler ve Ankara'daki müşteriye yakınlık.",
        ],
      },
      {
        h2: "Ne Yapıyoruz?",
        paragraphs: [
          "Her ay içerik planı, çekim günü, paylaşım ve reklam aynı takvimde ilerliyor. Ana markanın kampanya dönemlerinde içerik ve reklam bütçesi bu kampanyalara yoğunlaşıyor; arada mağazanın kendi ürün ve hizmet içerikleri öne çıkıyor.",
        ],
        bullets: [
          "Showroom'da yerinde çekim: ürün tanıtımları, takım ve oda düzenleri, Reels formatında kısa videolar",
          "Sosyal medya yönetimi: içerik planı, paylaşım, öne çıkanlar ve profil düzeni",
          "Meta reklamları: Ankara'daki potansiyel müşteriye yönelik mesaj ve mağaza ziyareti odaklı kampanyalar",
          "Çalışan içeriğin reklama dönüştürülmesi: organik olarak iyi performans gösteren video reklam kreatifi olur",
          "Ana markanın görsel kimliğine ve kampanya kurallarına uyum",
        ],
      },
      {
        h2: "Bayi Çalışmasında İlkelerimiz",
        paragraphs: ["Bu ilkeler, çalıştığımız tüm mobilya bayilerinde aynı."],
        bullets: BAYI_ILKELERI,
      },
    ],
    faq: [
      { q: "markaizi Doğtaş'ın resmi ajansı mı?", a: "Hayır. markaizi, Ankara'daki bir Doğtaş bayisiyle bağımsız bir dijital reklam ajansı olarak çalışır; kampanyaları markanın kurallarına uygun şekilde kurar." },
      { q: "Bu bayiye hangi hizmetleri veriyorsunuz?", a: "Meta (Instagram ve Facebook) reklamları, sosyal medya yönetimi ve mağazada yerinde çekim ile içerik üretimi. Üçü aynı aylık plan içinde yürür." },
      { q: "Doğtaş bayileri için ne tür içerikler çalışıyor?", a: "Mağazanın kendisini gösteren, gerçek ürünlerin showroom'da çekildiği kısa videolar; ana markanın kampanya dönemlerine bağlanan içerikler ve müşterinin mağazaya nasıl ulaşacağını netleştiren paylaşımlar. En doğru karışım bayinin bölgesine ve müşterisine göre belirlenir." },
      { q: "Aynı sonuçlar benim mağazam için garanti mi?", a: "Hayır. Her bayinin bölgesi, rekabeti ve satış ekibi farklıdır; hiçbir ajans belirli bir sonucu garanti edemez." },
    ],
  },
  {
    slug: "ankara-kelebek-bayisi",
    published: true,
    firma: "Ankara'daki Kelebek Mobilya Bayisi",
    marka: "Kelebek",
    sehir: "Ankara",
    kisaBaslik: "Köklü Bir Markanın Bayisinde 1 Yıllık Dijital Çalışma",
    ozet: "Ankara'daki bir Kelebek Mobilya bayisiyle 1 yıldır: Meta reklamları, sosyal medya yönetimi ve showroom çekimiyle yerel müşteriye ulaşma.",
    datePublished: "2026-11-29",
    stats: [
      { value: "1 Yıl", label: "Kesintisiz iş birliği" },
      { value: "Meta", label: "Ana reklam kanalı (Instagram ve Facebook)" },
      { value: "Sosyal Medya", label: "Hesap ve içerik yönetimi" },
      { value: "Yerinde Çekim", label: "Showroom ve ürün içerikleri" },
    ],
    hizmetler: ["Meta reklamları", "Sosyal medya yönetimi", "Çekim ve içerik üretimi"],
    sections: [
      {
        h2: "Kısaca",
        paragraphs: [
          "Ankara'daki bir Kelebek Mobilya bayisiyle bir yıldır birlikte çalışıyoruz. Sosyal medya hesaplarını yönetiyor, Meta reklamlarını yürütüyor ve showroom'da içerik çekiyoruz.",
          "Bayinin satış verilerini bu sayfada paylaşmıyoruz. Bu sayfa, köklü bir markanın bayisinde dijital çalışmanın nasıl kurgulandığını anlatıyor.",
        ],
      },
      {
        h2: "Köklü Bir Markanın Bayisinde Dijitalin Rolü",
        paragraphs: [
          "Kelebek, 1935'ten bu yana Türkiye'nin en köklü mobilya markalarından biri. Bu köklülük güven sağlar; ama dijitalde müşterinin karşısına çıkan şey markanın geçmişi değil, Instagram'da gördüğü ürün ve mağazadır. Bayinin dijital işi, markanın güvenini bugünün müşterisine bugünün formatıyla, yani kısa video ve gerçek showroom görüntüsüyle anlatmaktır.",
          "Bu nedenle içerikleri katalog görselinden çok, mağazada çekilmiş gerçek ürün görüntülerine dayandırıyoruz: müşteri ürünü kendi gözüyle görecekmiş gibi görmeli, sonra mağazaya gelmeli.",
        ],
      },
      {
        h2: "Ne Yapıyoruz?",
        paragraphs: [
          "Aylık içerik planı ile çekim, paylaşım ve reklam birlikte planlanıyor. Reklamlar bayinin hizmet verdiği Ankara bölgesine odaklanıyor; ana markanın kampanya dönemlerinde içerik ve bütçe bu dönemlere yoğunlaşıyor.",
        ],
        bullets: [
          "Showroom çekimi: ürün detayları, oda düzenleri ve kısa tanıtım videoları",
          "Sosyal medya yönetimi: içerik planı, düzenli paylaşım ve profil düzeni",
          "Meta reklamları: Ankara'daki ev kuran, taşınan ve yenileme yapan müşteriye yönelik mesaj ve ziyaret kampanyaları",
          "Kreatif testi: farklı video ve görsellerin reklamda denenmesi, çalışanın büyütülmesi",
          "Kelebek'in görsel kimliğine ve kampanya kurallarına uyum",
        ],
      },
      {
        h2: "Bayi Çalışmasında İlkelerimiz",
        paragraphs: ["Bu ilkeler, çalıştığımız tüm mobilya bayilerinde aynı."],
        bullets: BAYI_ILKELERI,
      },
    ],
    faq: [
      { q: "markaizi Kelebek Mobilya'nın resmi ajansı mı?", a: "Hayır. markaizi, Ankara'daki bir Kelebek Mobilya bayisiyle bağımsız bir dijital reklam ajansı olarak çalışır; kampanyaları markanın kurallarına uygun şekilde kurar." },
      { q: "Bu bayiye hangi hizmetleri veriyorsunuz?", a: "Meta (Instagram ve Facebook) reklamları, sosyal medya yönetimi ve showroom'da çekim ile içerik üretimi." },
      { q: "Aynı sonuçlar benim mağazam için garanti mi?", a: "Hayır. Her bayinin bölgesi, rekabeti ve satış ekibi farklıdır; hiçbir ajans belirli bir sonucu garanti edemez." },
    ],
  },
];

export const YAYINDAKI_VAKALAR = VAKALAR.filter((v) => v.published);
export const vakaPath = (v: Vaka) => `/vaka-calismalari/${v.slug}`;
