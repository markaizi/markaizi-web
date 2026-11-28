// Mobilya sektörüne yönelik şehir ve hizmet sayfalarının içerikleri.
// Her sayfa kendi metnini taşır — şehir adı değiştirilmiş kopya içerik değil,
// o pazarın dinamiklerine göre ayrı yazılmış içeriktir.

export type LandingSection = {
  h2: string;
  paragraphs: string[];
  bullets?: string[];
};

export type LandingContent = {
  path: string; // /istanbul-mobilya-reklam-ajansi
  kind: "sehir" | "hizmet";
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  tag: string;
  h1Plain: string;
  h1Accent: string;
  lead: string[];
  sections: LandingSection[];
  faq: { q: string; a: string }[];
  related: { href: string; label: string }[];
  serviceName: string;
  areaServed: string[];
  breadcrumbLabel: string;
  waText: string;
  ctaTitle: string;
  ctaText: string;
  linkLabel: string; // ana mobilya sayfası ve footer'da görünen kısa ad
  video?: { slug: string; text: string }; // SSS'ten önce gösterilen YouTube video kartı
  // Mobilya dışındaki sektörlerde (ör. kafe & restoran) şablonun üst sayfası ve şeması
  parent?: { name: string; path: string; ctaLabel: string };
  serviceType?: string;
  audienceType?: string;
};

const CASE = { href: "/vaka-calismalari/alitel-mobilya", label: "Alitel Mobilya Vaka Çalışması" };
const MAIN = { href: "/mobilya-reklam-ajansi", label: "Mobilya Reklam Ajansı" };
const KURUMSAL = { href: "/mobilya-kurumsal-meta-google-reklam-yonetimi", label: "Mobilya Markaları İçin Kurumsal Meta & Google Yönetimi" };

// ───────────────────────── ŞEHİR SAYFALARI ─────────────────────────

export const ISTANBUL: LandingContent = {
  path: "/istanbul-mobilya-reklam-ajansi",
  kind: "sehir",
  metaTitle: "İstanbul Mobilya Reklam Ajansı — Instagram & Google Reklamları | markaizi",
  metaDescription:
    "İstanbul'daki mobilya mağazaları için ilçe bazlı Instagram, Meta ve Google reklam yönetimi. Yüksek rekabette bütçeyi koruyan, ölçülebilir reklamcılık.",
  keywords:
    "istanbul mobilya reklam ajansı, istanbul mobilya reklamı, istanbul mobilya sosyal medya yönetimi, istanbul mobilya mağazası reklam, istanbul mobilya instagram reklamı, istanbul mobilya google reklamları",
  tag: "İstanbul",
  h1Plain: "İstanbul",
  h1Accent: "Mobilya Reklam Ajansı",
  lead: [
    "İstanbul, mobilyanın en çok satıldığı şehir olduğu kadar reklamın en pahalı olduğu şehir. Aynı ilçede onlarca mağaza, AVM'lerde zincir showroomlar ve her gün yeni açılan online satıcılar aynı müşteriyi bekliyor. Burada 'reklam vereyim' demek yetmiyor; reklamı kime, hangi ilçede ve hangi ürünle gösterdiğiniz bütçenizin kaderini belirliyor.",
    "markaizi, Ankara Siteler'de 10 yılı aşkın süredir mobilyacılarla çalışan bir ajans. İstanbul'daki mağazalarla uzaktan çalışıyoruz; çekimler ve önemli toplantılar için önceden planlanmış ziyaretler yapıyoruz.",
  ],
  sections: [
    {
      h2: "İstanbul'da Mobilya Reklamı Neden Farklı Kurulur?",
      paragraphs: [
        "Ankara veya Anadolu'daki bir mobilya mağazası için 'şehir' bir hedef olabilir; İstanbul'da ise şehir tek bir pazar değil, birbirinden kopuk onlarca küçük pazar. Trafik nedeniyle müşteri, evine yarım saatten uzak bir mağazaya gitmeyi çoğu zaman göze almıyor. Yani Kadıköy'deki bir mağaza ile Esenyurt'taki bir mağazanın reklam kitlesi neredeyse hiç kesişmiyor.",
        "Bu yüzden İstanbul kampanyalarında hedefleme 'İstanbul geneli' diye başlamaz. Mağazanızın çevresindeki ilçeleri ulaşım kolaylığına göre kümeler, her kümeye ayrı bütçe ve ayrı mesaj veririz. Böylece reklamı görüp de mağazaya asla gelmeyecek kişiye para harcamazsınız.",
      ],
    },
    {
      h2: "Rekabetin Yoğun Olduğu Kelimelerde Bütçeyi Korumak",
      paragraphs: [
        "İstanbul'da 'koltuk takımı' ya da 'yatak odası' gibi geniş aramalar Google'da çok pahalı; herkes aynı kelimeye teklif veriyor. Bütçesi büyük zincirlerle o kelimede kafa kafaya yarışmak küçük ve orta ölçekli bir mağaza için çoğu zaman kaybedilmiş bir savaş.",
        "Biz bunun yerine niyeti daha net olan, daha az yarışılan aramalara yöneliriz: belirli bir ürün tipi, belirli bir ölçü veya belirli bir stil. Marka adınızla yapılan aramaları da ayrı bir kampanyada koruruz ki rakipler sizin adınızın üzerinden müşteri toplamasın.",
      ],
      bullets: [
        "Ürün tipine ve stile göre ayrılmış arama kampanyaları",
        "Marka adı aramalarını koruyan ayrı kampanya",
        "Alakasız aramaları düzenli temizleyen negatif kelime listesi",
        "Mağazanızın çevresindeki ilçe kümelerine göre bütçe dağılımı",
      ],
    },
    {
      h2: "Kiracılar, Yeni Taşınanlar ve Evlilik Hazırlığındakiler",
      paragraphs: [
        "İstanbul'da mobilya alan kitle Anadolu'dakinden biraz farklı davranıyor. Kiracı oranı yüksek olduğundan çok kişi tek seferde tüm evi almak yerine, taşınırken kolay sökülüp takılabilen, daha küçük hacimli ürünlere yöneliyor. Evlilik hazırlığındakiler ise hâlâ bütün seti tek mağazadan almak isteyen en değerli kitle.",
        "Reklam kurgusunu bu ayrıma göre yaparız: kiracıya modüler ve pratik ürünler, evlenecek çifte komple set ve taksit imkânı, ev sahibi olan orta yaşa ise kalite ve garanti vurgusu. Aynı ürün, kitleye göre farklı anlatılır.",
      ],
    },
    {
      h2: "AVM Showroom mu, Semt Mağazası mı?",
      paragraphs: [
        "AVM içindeki showroom ile mahalle arasındaki mağazanın müşterisi farklı bir yolculuk izliyor. AVM'ye giden kişi zaten alışverişe niyetli ve karşılaştırma yapıyor; onu yakalamak için harita ve yakın konum reklamları öne çıkıyor. Semt mağazasında ise güven ve tanıdıklık belirleyici; orada yorumlar, müşteri evi paylaşımları ve WhatsApp'a hızlı dönüş daha çok iş yapıyor.",
        "İlk görüşmede mağaza tipinizi, ürün gruplarınızı ve mevcut Instagram hesabınızı inceleyip hangi tarafa ağırlık vereceğimizi netleştiririz.",
      ],
    },
    {
      h2: "Nasıl Çalışıyoruz?",
      paragraphs: [
        "İlk adım ücretsiz bir analiz: hesabınızı, mevcut reklamlarınızı ve çevrenizdeki rakipleri inceliyoruz. Ardından ürün gruplarına göre kampanya planını çıkarıyor, gerekiyorsa showroom'unuzda çekim planlıyoruz. Yayına girdikten sonra size özel müşteri panelinden kampanyaları ve raporları görebilirsiniz; ay sonunda kaç mesaj, arama ve müşteri geldiğini, müşteri başına maliyetin ne olduğunu sade bir raporla sunarız.",
        "Reklama ayırdığınız para, kendi Meta ve Google hesabınıza tanımlı kartınızdan doğrudan platforma gider; bizim payımız yalnızca yönetim ücretidir.",
      ],
    },
  ],
  faq: [
    {
      q: "Ankara merkezli bir ajansla İstanbul'daki mağazam için çalışmak sorun olur mu?",
      a: "Reklam ve sosyal medya yönetimi zaten dijital ortamda yürüyor; toplantılar görüntülü yapılabiliyor, kampanya ve raporlara müşteri panelinden ulaşıyorsunuz. Çekim gibi yerinde yapılması gereken işler için ise önceden planlanmış bir ziyaret ayarlıyoruz. Yine de ilk görüşmede size uygun olup olmadığımızı açıkça konuşuruz.",
    },
    {
      q: "İstanbul'da reklam bütçesi neden daha yüksek olmalı?",
      a: "Şehirde aynı kitleyi hedefleyen çok sayıda mağaza olduğu için tıklama ve mesaj başına maliyet daha yüksek olabiliyor. Bu yüzden bütçeyi büyütmek yerine ilçe ve ürün bazında daraltarak verimi artırmayı tercih ediyoruz. Ne kadar bütçe ayıracağınız mağazanızın ölçeğine göre ücretsiz görüşmede netleşir.",
    },
    {
      q: "Hem AVM'de showroomum var hem online satış yapıyorum. İkisini birlikte yönetebilir misiniz?",
      a: "Evet. Showroom ziyareti ve online sipariş farklı hedefler olduğu için ayrı kampanyalar kurarız; böylece hangi kanalın size ne kadara müşteri getirdiğini raporda ayrı görürsünüz.",
    },
    {
      q: "Sonuçları ne zaman görürüm?",
      a: "Reklam algoritmasının öğrenmesi için ilk bir iki hafta net sonuç beklenmemeli. Genellikle 4-6 hafta içinde hangi ilçenin ve ürünün daha ucuza müşteri getirdiği belirginleşiyor ve bütçe o yöne kaydırılıyor.",
    },
    {
      q: "İstanbul dışında da mağazam varsa ne olur?",
      a: "Her şehir için kitleyi ve bütçeyi ayrı kurgulayıp tek raporda topluyoruz. Ankara, İnegöl, Kayseri ve İzmir pazarı için de ayrı sayfalarımız ve deneyimimiz var.",
    },
  ],
  related: [
    MAIN,
    { href: "/mobilya-google-reklamlari", label: "Mobilya Google Reklamları" },
    { href: "/mobilya-sosyal-medya-yonetimi", label: "Mobilya Sosyal Medya Yönetimi" },
    CASE,
  ],
  serviceName: "İstanbul Mobilya Reklam Ajansı Hizmetleri",
  areaServed: ["İstanbul"],
  breadcrumbLabel: "İstanbul Mobilya Reklam Ajansı",
  waText: "Merhaba, İstanbul'daki mobilya mağazam için reklam hizmeti almak istiyorum.",
  ctaTitle: "İstanbul Mağazanız İçin Ücretsiz Analiz",
  ctaText:
    "Mağazanızın bulunduğu ilçeyi, rakiplerinizi ve mevcut hesabınızı inceleyip size özel bir yol haritasını 24 saat içinde paylaşalım. Görüşme ücretsiz, karar sizin.",
  linkLabel: "İstanbul",
};

export const INEGOL: LandingContent = {
  path: "/inegol-mobilya-reklam-ajansi",
  kind: "sehir",
  metaTitle: "İnegöl Mobilya Reklam Ajansı — Üretici & Mağaza Dijital Pazarlama | markaizi",
  metaDescription:
    "İnegöl'deki mobilya üreticileri, toptancılar ve mağazalar için Instagram, Google reklamları ve sosyal medya. İl dışından müşteri ve bayi getiren reklamcılık.",
  keywords:
    "inegöl mobilya reklam ajansı, inegöl mobilya reklamı, inegöl mobilya sosyal medya, inegöl mobilya üreticisi dijital pazarlama, bursa mobilya reklam ajansı, inegöl mobilya google reklamları",
  tag: "İnegöl / Bursa",
  h1Plain: "İnegöl",
  h1Accent: "Mobilya Reklam Ajansı",
  lead: [
    "İnegöl'de mobilya, sadece bir sektör değil şehrin kimliği. Atölyeler, üretici firmalar, toptancılar ve perakende mağazalar aynı bölgede iç içe çalışıyor. Bu yoğunluk müşteri için güzel: seçenek çok. Sizin için ise zor: herkes aynı şehrin adını taşıyor ve müşterinin gözünde fark yaratmak gerekiyor.",
    "markaizi olarak Siteler'de yıllardır benzer bir yapının, yani üreticinin ve satıcının iç içe olduğu bir mobilya bölgesinin içinden çalışıyoruz. İnegöl'deki firmalarla uzaktan çalışıyor, çekim ve planlama için önceden ayarlanmış ziyaretler yapıyoruz.",
  ],
  sections: [
    {
      h2: "Üretici misiniz, Mağaza mı? Reklam Buna Göre Değişir",
      paragraphs: [
        "İnegöl'de aynı çatı altında hem üreten hem satan firma çok. Ama üreticinin ihtiyacı ile perakende mağazanın ihtiyacı aynı değil. Üretici çoğu zaman bayi, toptan alıcı ve proje müşterisi arıyor; mağaza ise doğrudan son kullanıcıyı.",
        "Bu yüzden reklamdan önce sorduğumuz ilk soru 'kimi getirmek istiyorsunuz' oluyor. Bayi arayan bir üretici için mesaj, ürün gamı, üretim kapasitesi ve teslim süresine odaklanır; son kullanıcıya satan bir mağaza için ise görsel, fiyat ve montaj kolaylığı öne çıkar.",
      ],
      bullets: [
        "Üreticiler için: bayi ve toptan alıcı bulmaya yönelik kampanyalar",
        "Mağazalar için: il dışından gelen son kullanıcıya yönelik kampanyalar",
        "İkisini birlikte yapanlar için: hedefi ayrı, raporu ayrı iki kampanya hattı",
      ],
    },
    {
      h2: "İl Dışı Müşteriye Güven Vermek",
      paragraphs: [
        "İnegöl'e gelen müşterinin büyük kısmı başka şehirlerden. Mağazayı görmeden karar vermesi gereken biri, kumaşın, dikişin ve ölçünün gerçek olduğuna güvenmek ister. Bu güveni en iyi atölyeden ve üretimden çekilmiş içerik verir: iskeletin kuruluşu, döşemenin geçilişi, paketleme ve sevkiyat.",
        "Kargo, nakliye ve montaj koşullarını reklamın içinde açıkça söylemek de dönüşümü artırıyor; çünkü uzaktaki müşterinin en büyük çekincesi 'ürün bana nasıl ulaşacak' sorusu.",
      ],
    },
    {
      h2: "'İnegöl Mobilya' Aramaları ve Rekabet",
      paragraphs: [
        "Google'da şehir adıyla yapılan aramalar İnegöl'ün en değerli kelimeleri, ama aynı zamanda en kalabalık olanları. Şehir adına tek başına teklif vermek pahalı ve verimsiz. Biz şehir adını ürün tipiyle ve niyetle birleştiren aramalara odaklanıyoruz; ayrıca Google Haritalar'da mağazanızın ve showroomunuzun doğru kategoride, güncel fotoğraflarla ve yorumlarla görünmesini sağlıyoruz.",
      ],
    },
    {
      h2: "Instagram'da Atölyeyi Vitrine Çevirmek",
      paragraphs: [
        "İnegöl firmalarının en büyük kozu üretimin yanı başında olması. Bunu içeriğe çeviren firma az. Hazır mobilya satan büyük zincirlerin çekemeyeceği bir içerik türü bu: ustanın elinden çıkan iş, kumaş seçim günü, sevkiyata hazırlanan bir sipariş. Bu içerikler hem organik olarak izleniyor hem de reklam olarak çalıştığında daha ucuza mesaj getiriyor.",
        "Hesabınızı düzenli, ürün gruplarına göre ayrılmış ve WhatsApp'a bağlı bir vitrine çeviriyor, içerik takvimini üretim ve sevkiyat akışınıza göre kuruyoruz.",
      ],
    },
  ],
  faq: [
    {
      q: "İnegöl'de üretici olarak bayi bulmak için reklam kullanılabilir mi?",
      a: "Evet. Bayi arayan üretici için ürün gamı, üretim kapasitesi, teslim süresi ve bayi koşullarını anlatan ayrı bir kampanya kurulur. Bu kampanyanın hedefi son kullanıcı değil, mağaza açmak veya ürün almak isteyen işletmelerdir. Sonuç mesaj ve form başvurusu üzerinden ölçülür.",
    },
    {
      q: "Mağazam İnegöl'de ama müşterilerimin çoğu başka şehirlerden. Nasıl hedefleme yapılır?",
      a: "Hedefi konumdan çok niyete göre kurarız: mobilya almayı düşünen, ev taşıyan veya evlenecek kişiler ve İnegöl'e gelebilecek mesafedeki iller. Kargo ve montaj kapasiteniz varsa hedefi Türkiye geneline genişletebiliriz.",
    },
    {
      q: "İnegöl dışındaki bir ajansla çalışmak avantaj mı, dezavantaj mı?",
      a: "Sektörü ve bölgeyi tanıyan bir ajansla çalışmak asıl avantajdır. Biz Siteler'de mobilya esnafıyla 10 yılı aşkın süredir çalışıyoruz; reklam ve içerik yönetimi dijital yürüdüğü için konum bir engel değil. Showroom veya atölye çekimi gibi yerinde işler için tarihi önceden belirleyip ziyarete geliyoruz.",
    },
    {
      q: "Fiyat listesi paylaşıyor musunuz?",
      a: "Hayır. Fiyatlandırmayı işletmenizin ölçeğine ve ihtiyaç duyduğunuz hizmetlere göre özel teklifle belirliyoruz; reklam bütçesi ise doğrudan sizin hesabınızdan harcanır.",
    },
  ],
  related: [
    MAIN,
    { href: "/mobilya-seo", label: "Mobilya SEO" },
    { href: "/mobilya-sosyal-medya-yonetimi", label: "Mobilya Sosyal Medya Yönetimi" },
    CASE,
  ],
  serviceName: "İnegöl Mobilya Reklam Ajansı Hizmetleri",
  areaServed: ["İnegöl", "Bursa"],
  breadcrumbLabel: "İnegöl Mobilya Reklam Ajansı",
  waText: "Merhaba, İnegöl'deki mobilya işletmem için reklam hizmeti almak istiyorum.",
  ctaTitle: "İnegöl İşletmeniz İçin Ücretsiz Analiz",
  ctaText:
    "Üretici, toptancı ya da mağaza olmanıza göre size özel yol haritasını 24 saat içinde çıkaralım. Görüşme ücretsiz.",
  linkLabel: "İnegöl / Bursa",
};

export const KAYSERI: LandingContent = {
  path: "/kayseri-mobilya-reklam-ajansi",
  kind: "sehir",
  metaTitle: "Kayseri Mobilya Reklam Ajansı — Mobilya Firmaları İçin Dijital Pazarlama | markaizi",
  metaDescription:
    "Kayseri'deki mobilya üreticileri ve mağazaları için Google ve Instagram reklamları, sosyal medya. Orta Anadolu müşterisini mağazaya getiren reklamcılık.",
  keywords:
    "kayseri mobilya reklam ajansı, kayseri mobilya reklamı, kayseri mobilya sosyal medya yönetimi, kayseri mobilya dijital pazarlama, kayseri mobilya mağazası reklam, kayseri mobilya instagram reklamı",
  tag: "Kayseri",
  h1Plain: "Kayseri",
  h1Accent: "Mobilya Reklam Ajansı",
  lead: [
    "Kayseri, sanayisiyle bilinen bir şehir ve mobilya bu sanayinin öne çıkan kollarından biri. Şehirde hem üretici firmalar hem de kendi markasıyla mağaza işleten işletmeler var. Ancak Kayseri müşterisinin mobilya alma şekli, başka büyük şehirlerdekinden biraz farklı: karar genellikle daha çok güvene, tavsiyeye ve tanınırlığa dayanıyor.",
    "Bu yazıda anlattığımız yaklaşım, Siteler'de yıllardır mobilyacılarla çalışırken edindiğimiz deneyimin Kayseri pazarına uyarlanmış hâli. Kayseri'deki firmalarla uzaktan çalışıyor, çekim ve toplantılar için önceden planlanmış ziyaret yapıyoruz.",
  ],
  sections: [
    {
      h2: "Güven ve Tavsiye Odaklı Bir Pazar",
      paragraphs: [
        "Orta Anadolu şehirlerinde mobilya alışverişi çoğu zaman 'kim nereden aldı, memnun kaldı mı' sorusuyla başlıyor. Bu, dijital reklam için bir engel değil, bir fırsat: memnun müşterinin sözünü dijitale taşıyabilen mağaza, reklamla ulaştığı kişiye en güçlü kanıtı gösterebiliyor.",
        "Teslim edilen ürünlerin müşteri evinde çekilmiş görselleri, kısa müşteri yorumları ve Google'daki puanınız, Kayseri'de reklamınızın en ikna edici parçası oluyor. Bu nedenle reklam kurgusuna sosyal kanıtı en başta yerleştiriyoruz.",
      ],
    },
    {
      h2: "Şehir Merkezi, İlçeler ve Çevre İller",
      paragraphs: [
        "Kayseri'de mobilya satan bir işletmenin müşterisi yalnızca şehir merkezinden gelmiyor; Develi, Yahyalı, Bünyan gibi ilçelerden ve Nevşehir, Sivas, Niğde, Yozgat gibi çevre illerden de alıcı geliyor. Reklam hedeflemesini bu coğrafyaya göre katmanlara ayırıyoruz: şehir merkezine yakın konum ve harita reklamları, çevre il ve ilçeler için ise 'Kayseri'ye gelip alışveriş yapmaya değer' mesajı.",
      ],
      bullets: [
        "Şehir içi: harita ve yakın konum odaklı kampanya",
        "İlçeler: mağazaya yolculuğu kolaylaştıran mesaj ve yol tarifi",
        "Çevre iller: seçenek zenginliği, kargo ve montaj bilgisi",
      ],
    },
    {
      h2: "Üreticiler İçin: Bayi Ağını Dijitalden Büyütmek",
      paragraphs: [
        "Kayseri'deki üretici firmaların bir kısmı kendi mağazasının yanı sıra bayi ağı da kurmak istiyor. Bu, son kullanıcıya reklam vermekten farklı bir iş: hedef kitle mağaza açmak isteyen girişimciler ve mevcut mobilya işletmeleri. Bu kitleye yönelik kampanyada üretim gücünü, ürün gamını, bayi destek koşullarını ve teslim sürelerini anlatan içerik kullanırız.",
        "Bayilik başvurularının form veya WhatsApp üzerinden ne kadar geldiğini ölçer, hangi mesajın nitelikli başvuru getirdiğini raporlarız.",
      ],
    },
    {
      h2: "Google'da Doğru Kişiye Görünmek",
      paragraphs: [
        "'Kayseri mobilya' araması yapan biri çoğu zaman ya satın almaya hazırdır ya da fiyat karşılaştırıyordur. Google İşletme Profilinizin eksiksiz olması, ürün gruplarınızın doğru kategorilerde yer alması ve yorum sayınızın düzenli artması, reklamdan bağımsız olarak size bedava trafik getirir. Bunun üstüne, satın almaya en yakın aramalara arama reklamı kurarak kısa yoldan sonuç alırız.",
      ],
    },
  ],
  faq: [
    {
      q: "Kayseri'de mobilya reklamı için Instagram mı Google mı daha iyi?",
      a: "İkisi farklı iş görür. Google, mobilya arayan ve satın almaya yakın kişiyi yakalar; Instagram ise henüz karar vermemiş ama ilgilenen kişiye ürünü gösterip mağazayı aklına yerleştirir. Genellikle ikisini dengeli kurup hangisinin size daha ucuza müşteri getirdiğini raporlarla takip ederiz.",
    },
    {
      q: "Bayi ağı kurmak isteyen bir üretici için reklam yapıyor musunuz?",
      a: "Evet. Bayi kampanyaları son kullanıcı kampanyasından ayrı kurulur; hedef kitle girişimciler ve mevcut mobilya işletmeleridir. Başvuru sayısını ve niteliğini ayrıca raporlarız.",
    },
    {
      q: "Çevre illerden müşteri getirmek mümkün mü?",
      a: "Mümkün ve Kayseri için önemli bir kaynak. Mağazaya gelmeye değer seçenek zenginliğini, kargo ve montaj imkânlarını öne çıkaran ayrı bir kampanya ile çevre il ve ilçelere ulaşıyoruz.",
    },
    {
      q: "Kayseri'de olmayan bir ajansla çalışmak sorun yaratır mı?",
      a: "Reklam yönetimi ve raporlama dijital yürüdüğü için konum bir engel değil. Fotoğraf ve video çekimi için ise gün ve saati birlikte planlayıp Kayseri'ye geliyoruz.",
    },
  ],
  related: [
    MAIN,
    { href: "/mobilya-google-reklamlari", label: "Mobilya Google Reklamları" },
    { href: "/mobilya-e-ticaret-danismanligi", label: "Mobilya E-Ticaret Danışmanlığı" },
    CASE,
  ],
  serviceName: "Kayseri Mobilya Reklam Ajansı Hizmetleri",
  areaServed: ["Kayseri"],
  breadcrumbLabel: "Kayseri Mobilya Reklam Ajansı",
  waText: "Merhaba, Kayseri'deki mobilya işletmem için reklam hizmeti almak istiyorum.",
  ctaTitle: "Kayseri İşletmeniz İçin Ücretsiz Analiz",
  ctaText:
    "Hesabınızı ve bölgenizdeki rekabeti inceleyip size özel yol haritasını 24 saat içinde paylaşalım. Görüşme ücretsiz, karar sizin.",
  linkLabel: "Kayseri",
};

export const IZMIR: LandingContent = {
  path: "/izmir-mobilya-reklam-ajansi",
  kind: "sehir",
  metaTitle: "İzmir Mobilya Reklam Ajansı — Ege Mobilya Mağazaları İçin Dijital Pazarlama | markaizi",
  metaDescription:
    "İzmir ve Ege'deki mobilya mağazaları için Instagram ve Google reklamları, sosyal medya yönetimi. Yazlık, dekorasyon ve yeni ev sezonlarına göre planlanır.",
  keywords:
    "izmir mobilya reklam ajansı, izmir mobilya reklamı, izmir mobilya sosyal medya yönetimi, izmir mobilya mağazası reklam, ege mobilya reklam ajansı, izmir mobilya instagram reklamı",
  tag: "İzmir / Ege",
  h1Plain: "İzmir",
  h1Accent: "Mobilya Reklam Ajansı",
  lead: [
    "İzmir'de mobilya müşterisi dekorasyona ve tasarıma düşkün, görsele çok önem veriyor ve Instagram'da geçirdiği süre yüksek. Aynı zamanda şehrin ve Ege kıyılarının yazlık ev, ikinci konut ve yaz sezonu gibi kendine has talepleri var. Bu, mobilya reklamının takvimini ve mesajını başka şehirlerden ayırıyor.",
    "Merkezimiz Ankara Siteler; on yılı aşkın süredir aynı sektörde çalışıyoruz. İzmir ve Ege'deki mağazalarla uzaktan çalışıyor, çekim ve planlama için önceden ayarlanmış ziyaretler yapıyoruz.",
  ],
  sections: [
    {
      h2: "Tasarım Odaklı Müşteri, Görsel Odaklı Reklam",
      paragraphs: [
        "İzmir'de müşteri, ürünü tek başına değil bir mekânın parçası olarak görmek istiyor. 'Bu koltuk benim salonuma nasıl durur' sorusuna görsel cevap veren reklamlar daha fazla ilgi görüyor. Bu yüzden ürünü izole bir fotoğrafla değil, yaşam alanı kurgusu içinde, doğal ışıkla ve renk uyumunu gösterecek şekilde çekmeyi öneriyoruz.",
        "Reels ve karusel formatları bu kitlede iyi çalışıyor; aynı ürünün farklı odada, farklı ışıkta nasıl göründüğünü göstermek hem kaydetme hem paylaşma getiriyor.",
      ],
    },
    {
      h2: "Yazlık Sezonu ve İkinci Konut Alıcıları",
      paragraphs: [
        "Çeşme, Urla, Alaçatı gibi bölgelerde yazlık ve ikinci konut sahibi olanlar, sezon başlamadan önce ev döşeme işini bitirmek istiyor. Bu kitle için reklam takvimi ilkbahar başında yoğunlaşıyor ve mesaj dayanıklılık, rutubete uygun kumaş ile hızlı teslimat üzerine kuruluyor.",
        "Şehir içinde ise yeni ev ve taşınma dönemleri ile evlilik sezonu talebi belirliyor. Bütçeyi yıl boyunca sabit tutmak yerine bu dalgalara göre kaydırmak, aynı harcamayla daha fazla müşteri getiriyor.",
      ],
      bullets: [
        "İlkbahar: yazlık ve ikinci konut kampanyaları",
        "Yaz sonu ve sonbahar: taşınma, yeni ev ve genç odası",
        "Yıl içi: evlilik hazırlığındakilere komple set kampanyası",
      ],
    },
    {
      h2: "Şehir İçi Semt Farkları ve Ege Çevresi",
      paragraphs: [
        "Karşıyaka, Bornova, Buca ve Bayraklı gibi bölgeler hem ulaşım hem müşteri profili açısından farklı. Mağazanızın bulunduğu bölgeye ve müşterinizin gelebileceği mesafeye göre hedeflemeyi daraltırız. Manisa, Aydın, Denizli ve Muğla gibi Ege illerinde de alıcı bulunduğundan, uygun ürün gruplarında hedefi bu illere genişletmeyi de test ederiz.",
      ],
    },
    {
      h2: "Ölçtüğümüz Şey: Mesaj ve Ziyaret",
      paragraphs: [
        "Beğeni sayısı değil, kaç kişinin mesaj attığı, aradığı ve mağazaya geldiği bizim için sonuç. WhatsApp mesajlarını, telefon aramalarını ve yol tarifi isteklerini ayrı dönüşüm olarak izliyor, aylık raporla müşteri başına maliyeti gösteriyoruz.",
      ],
    },
  ],
  faq: [
    {
      q: "İzmir'de mobilya reklamı için en verimli dönem hangisi?",
      a: "Yazlık ve ikinci konut talebi ilkbahar başında, taşınma ve genç odası talebi yaz sonu ve sonbaharda, evlilik hazırlığı ise yıl boyunca yoğun. Bütçeyi bu dalgalara göre planlıyoruz; kesin takvimi mağazanızın ürün gruplarına göre ilk görüşmede çıkarırız.",
    },
    {
      q: "Ege'nin diğer illerinden müşteri getirmek mümkün mü?",
      a: "Ürün grubuna ve teslimat kapasitenize bağlı olarak evet. Manisa, Aydın, Denizli ve Muğla gibi illere küçük bütçeli test kampanyaları kurup verimli çıkanları büyütüyoruz.",
    },
    {
      q: "Ürün çekimini nasıl yapıyorsunuz?",
      a: "İzmir'deki mağazanız için çekim tarihini önceden planlayıp showroom'da fotoğraf ve Reels çekimi yapıyoruz. Çekim öncesinde hangi ürünlerin ve hangi açıların önceliklendirileceğini birlikte belirliyoruz.",
    },
    {
      q: "Reklam bütçesi nasıl ödeniyor?",
      a: "Reklam harcaması kendi reklam hesaplarınızdan yapılır ve her kuruşu hesabınızdan görebilirsiniz; bizim kalemimiz ayrı bir yönetim ücretidir, harcamanızdan pay almayız.",
    },
  ],
  related: [
    MAIN,
    { href: "/mobilya-sosyal-medya-yonetimi", label: "Mobilya Sosyal Medya Yönetimi" },
    { href: "/mobilya-google-reklamlari", label: "Mobilya Google Reklamları" },
    CASE,
  ],
  serviceName: "İzmir Mobilya Reklam Ajansı Hizmetleri",
  areaServed: ["İzmir", "Ege Bölgesi"],
  breadcrumbLabel: "İzmir Mobilya Reklam Ajansı",
  waText: "Merhaba, İzmir'deki mobilya mağazam için reklam hizmeti almak istiyorum.",
  ctaTitle: "İzmir Mağazanız İçin Ücretsiz Analiz",
  ctaText:
    "Mağazanızı ve bölgenizi inceleyip sezona göre yol haritanızı 24 saat içinde paylaşalım. Görüşme ücretsiz.",
  linkLabel: "İzmir / Ege",
};

// ───────────────────────── HİZMET SAYFALARI ─────────────────────────

export const MOBILYA_SEO: LandingContent = {
  path: "/mobilya-seo",
  kind: "hizmet",
  metaTitle: "Mobilya SEO Hizmeti — Mobilya Mağazası ve Üreticisi İçin SEO | markaizi",
  metaDescription:
    "Mobilya web siteniz ve Google Haritalar profiliniz için SEO: kategori ve ürün sayfaları, yerel arama görünürlüğü, ürün görselleri ve içerik.",
  keywords:
    "mobilya seo, mobilya seo hizmeti, mobilya sitesi seo, mobilya mağazası seo, mobilya yerel seo, mobilya web sitesi seo, mobilya google sıralama",
  tag: "Mobilya SEO",
  h1Plain: "Mobilya",
  h1Accent: "SEO Hizmeti",
  lead: [
    "Reklam durduğunda müşteri de durur; SEO ise siz uyurken bile çalışan bir müşteri kaynağıdır. Mobilyada bu daha da önemli, çünkü müşteri karar vermeden önce uzun uzun arama yapar: ürün tipi, ölçü, kumaş, fiyat aralığı, mağaza yorumları. Bu aramaların yanıtında sizin sayfanızın çıkması, en ucuz ve en kalıcı müşteri kaynağıdır.",
    "Bu sayfada mobilya sitelerinin SEO'sunun genel sitelerden nerede ayrıldığını ve bizim nasıl çalıştığımızı anlatıyoruz.",
  ],
  sections: [
    {
      h2: "Mobilya SEO'su Neden Diğer Sektörlerden Farklı?",
      paragraphs: [
        "Mobilya arayan kişi çok değişkenli düşünür: üç kişilik mi köşe mi, gri mi bej mi, kumaş mı deri mi, kaç bin liraya kadar. Bu her kombinasyon ayrı bir arama demektir ve hepsinin tek sayfada karşılanması mümkün değildir. Mobilya sitelerinde kazanan, ürün kategorilerini ve filtre sayfalarını arama niyetine göre doğru kuran sitedir.",
        "Ayrıca mobilya görselle satıldığı için ürün fotoğraflarının boyutu, formatı ve açıklaması hem sayfa hızını hem Google Görseller'den gelen trafiği doğrudan etkiler.",
      ],
    },
    {
      h2: "Neleri Yapıyoruz?",
      paragraphs: [
        "SEO çalışmamız üç ayak üzerine kurulu: sitenizin teknik altyapısı, sayfa içeriği ve yerel görünürlük. Her mağaza aynı sırayla ilerlemez; mevcut durumunuza bakıp önce en hızlı kazanım getirecek alanı seçeriz.",
      ],
      bullets: [
        "Kategori ve ürün sayfası yapısının arama niyetine göre düzenlenmesi",
        "Ürün sayfalarına özgün açıklama ve doğru yapılandırılmış veri",
        "Görsellerin boyut, format ve alternatif metin düzeni",
        "Sayfa hızı ve mobil deneyim düzeltmeleri",
        "Google İşletme Profili, yorumlar ve yerel arama görünürlüğü",
        "Sitenizin kendi verisinden çıkan blog ve rehber içerikleri",
      ],
    },
    {
      h2: "Yerel SEO: Mağazanızın Haritadaki Yeri",
      paragraphs: [
        "'Yakınımdaki mobilya mağazası' ya da 'şehir adı + mobilya' araması yapan kişi önce harita sonuçlarını görür. Bu sonuçlarda ilk üçe girmek telefonların ve ziyaretlerin büyük kısmını alır. İşletme profilinin eksiksiz doldurulması, düzenli fotoğraf ve yorum akışı ile web sitesindeki bilgilerin profille tutarlı olması burada belirleyicidir.",
      ],
    },
    {
      h2: "Sonuç Ne Zaman Gelir, Neyi Ölçeriz?",
      paragraphs: [
        "SEO reklam gibi ilk hafta sonuç vermez. Yerel arama tarafında iyileşmeler genellikle birkaç hafta ile birkaç ay arasında görünür; içerik ve teknik çalışmaların etkisi daha yavaş ama daha kalıcıdır. Ölçtüğümüz şey sıralamanın kendisi değil, sıralamadan gelen sonuçtur: organik trafik, mesaj, arama ve yol tarifi istekleri.",
        "Reklamla birlikte kurgulandığında SEO da reklam da birbirini güçlendirir: reklamdan öğrendiğimiz hangi ürünün ve mesajın çalıştığı bilgisi, SEO içeriğinin önceliğini belirler.",
      ],
    },
  ],
  faq: [
    {
      q: "Mobilya SEO çalışması ne kadar sürede sonuç verir?",
      a: "Yerel arama ve profil düzeltmeleri genellikle birkaç hafta içinde etki göstermeye başlar; yeni içerik ve teknik iyileştirmelerin etkisi ise birkaç ay içinde oturur. Kesin süre sitenizin mevcut durumuna ve bölgedeki rekabete bağlıdır, garanti verilecek bir rakam yoktur.",
    },
    {
      q: "Web sitem yok, sadece Instagram'ım var. SEO yapılabilir mi?",
      a: "Web sitesi olmadan da Google İşletme Profili üzerinden yerel SEO yapılabilir ve bu çoğu mağaza için ilk adımdır. Kategori ve ürün sayfası SEO'su için ise sitenizin olması gerekir; ihtiyaç halinde mobilya sitesi kurulumunu da birlikte planlarız.",
    },
    {
      q: "Google'da 1. sıra garantisi veriyor musunuz?",
      a: "Hayır. Hiçbir ajans sıralamayı garanti edemez; garanti veren bir ajansa temkinli yaklaşmanızı öneririz. Biz ne yapacağımızı, neyi ölçeceğimizi ve ilk aylarda neyi test ettiğimizi baştan yazılı olarak anlatırız.",
    },
    {
      q: "SEO ile Google reklamı arasında nasıl karar vermeliyim?",
      a: "Hızlı sonuç istiyorsanız reklam, kalıcı ve düşük maliyetli trafik istiyorsanız SEO daha uygundur. Çoğu mobilya mağazası için ikisi birlikte en iyi sonucu verir; bütçenize göre dağılımı ücretsiz görüşmede birlikte belirleriz.",
    },
    {
      q: "Yapay zeka aramalarında (ChatGPT, Gemini) görünmek için ne yapıyorsunuz?",
      a: "Sitenizin net, doğru ve yapılandırılmış bilgi vermesini, sık sorulan soruların cevaplanmasını ve markanızın dışarıda da tutarlı şekilde anılmasını sağlıyoruz. Bunlar hem Google hem yapay zeka cevapları için aynı zeminde çalışır. Yapay zeka sonuçlarında yer almayı garanti edemeyiz.",
    },
  ],
  related: [
    MAIN,
    { href: "/hizmetler/web-tasarim-hosting", label: "Web Tasarım & Hosting" },
    { href: "/blog/mobilya-yerel-seo-rehberi", label: "Mobilya Yerel SEO Rehberi (Blog)" },
    CASE,
  ],
  serviceName: "Mobilya SEO Hizmeti",
  areaServed: ["Türkiye"],
  breadcrumbLabel: "Mobilya SEO",
  waText: "Merhaba, mobilya web sitem ve Google profilim için SEO hizmeti hakkında bilgi almak istiyorum.",
  ctaTitle: "Sitenizin Ücretsiz SEO Kontrolü",
  ctaText:
    "Web sitenizi ve Google profilinizi inceleyip en hızlı kazanım getirecek 5 alanı yazılı olarak paylaşalım.",
  linkLabel: "Mobilya SEO",
};

export const MOBILYA_GOOGLE: LandingContent = {
  path: "/mobilya-google-reklamlari",
  kind: "hizmet",
  metaTitle: "Mobilya Google Reklamları — Mobilya Mağazası ve Üreticisi İçin Google Ads | markaizi",
  metaDescription:
    "Mobilya mağazaları ve üreticileri için Google arama, harita, alışveriş ve görüntülü reklam yönetimi. Mobilya sektöründe yıllardır Google Ads yöneten ajans.",
  keywords:
    "mobilya google reklamları, mobilya google ads, mobilya reklam yönetimi, mobilya arama reklamı, mobilya google alışveriş reklamı, mobilya google ads ajansı",
  tag: "Mobilya Google Ads",
  h1Plain: "Mobilya",
  h1Accent: "Google Reklamları",
  lead: [
    "Google'da mobilya arayan kişi, çoğu zaman satın almaya en yakın kişidir. 'Şehir adı + koltuk takımı' diye arayan biri genellikle ilham aramıyor, mağaza arıyor. Google reklamları bu anı yakalar; doğru kurulmadığında ise en hızlı bütçe kaybettiren kanaldır.",
    "Mobilya sektöründe Google Ads yönetiminde yıllardır aynı işi yapıyoruz. Bu sayfada mobilya için hangi reklam türlerinin ne iş gördüğünü ve nasıl çalıştığımızı anlatıyoruz. Uzun dönemli bir örnek için Alitel Mobilya vaka çalışmamıza da göz atabilirsiniz.",
  ],
  sections: [
    {
      h2: "Mobilyada Dört Farklı Google Reklam Türü",
      paragraphs: [
        "Google'da tek bir 'reklam' yoktur. Mobilya için birbirinden farklı iş gören dört ana tür kullanırız ve bütçeyi mağazanızın hedefine göre bunlar arasında paylaştırırız.",
      ],
      bullets: [
        "Arama reklamları: 'koltuk takımı fiyatları' gibi aktif arayan kişiyi yakalar",
        "Harita reklamları: mağazanıza yakın konumdaki kişiyi yol tarifine ve aramaya yönlendirir",
        "Alışveriş reklamları: ürün fotoğrafı ve fiyatıyla arama sonuçlarında görünür (ürün listesi gerektirir)",
        "Görüntülü ve video reklamlar: ürünü daha önce görmüş kişiyi geri getirir",
      ],
    },
    {
      h2: "Arama Niyetine Göre Kampanya Ayırmak",
      paragraphs: [
        "'Koltuk takımı fiyatları' diyen kişi ile 'salon dekorasyon fikirleri' diyen kişi aynı kişi değildir. İlki satın almaya yakın, ikincisi ilham arıyor. Hepsini aynı kampanyaya koymak, ilham arayana da pahalı teklif vermeniz anlamına gelir.",
        "Biz kampanyaları satın alma niyetine göre katmanlara ayırırız: yüksek niyetli aramalara güçlü teklif, ilham ve araştırma aramalarına düşük teklif veya tamamen Instagram tarafına bırakma. Bu ayrım, aynı bütçeyle daha fazla nitelikli mesaj getirir.",
      ],
    },
    {
      h2: "Negatif Kelimeler ve Bütçe Sızıntısı",
      paragraphs: [
        "Mobilya aramaları geniştir: 'ikinci el', 'ucuz', 'nasıl yapılır', 'çizimi', 'ahşap işleme' gibi kelimeler sizin müşterinizin araması değildir. Bunlar için tıklama ödemek bütçenin sessizce erimesidir. Arama terimleri raporunu düzenli inceleyip alakasızları negatif listeye ekler, bu listeyi kampanya boyunca güncel tutarız.",
      ],
    },
    {
      h2: "Neyi Dönüşüm Sayıyoruz?",
      paragraphs: [
        "Mobilyada satışın büyük kısmı mağazada kapanır. Bu yüzden 'satın alma' yerine, satışa giden adımları dönüşüm olarak izleriz: WhatsApp'a tıklama, telefon araması, yol tarifi isteği ve form doldurma. Böylece hangi anahtar kelimenin ve hangi ürün grubunun size gerçekten konuşan müşteri getirdiğini görürüz ve bütçeyi oraya kaydırırız.",
        "Raporda ise beğeni ya da gösterim değil, kaç mesaj, kaç arama ve müşteri başına maliyet yer alır.",
      ],
    },
    {
      h2: "Bütçe Sizin Hesabınızdan, Kontrol Sizde",
      paragraphs: [
        "Google Ads hesabının sahibi sizsiniz ve harcamalar doğrudan hesabınızdan yapılır. Yönetim ücreti ile reklam bütçesi iki ayrı kalemdir. Bizimle yolları ayırmanız hâlinde hesabınız, verileriniz ve kampanya yapınız sizde kalır.",
      ],
    },
    {
      h2: "Büyük Bütçede Google Ads: Mobilya Markaları ve Çok Şubeli Firmalar",
      paragraphs: [
        "Aylık bütçe büyüdükçe Google Ads hesabında küçük hatalar da büyür: alakasız bir arama terimi, yanlış eşleşme türü ya da ürün grubuna ayrılmamış bir kampanya binlerce lirayı sessizce harcar. Bu yüzden büyük bütçeli mobilya firmalarında hesap yapısını ürün grubuna, şubeye ve sezona göre kurar, arama terimlerini düzenli temizler ve bütçeyi haftalık verilere göre kaydırırız.",
        "Bu düzeni 7 yıldır bir İstikbal bayisinde, 10 milyon TL'yi aşan reklam bütçesi boyunca uyguladık; ana performans kanalı Google reklamları oldu. Marka, üretici veya çok şubeli bir firmaysanız ayrıntıları kurumsal yönetim sayfamızda anlattık.",
      ],
      bullets: [
        "Ürün grubu bazlı kampanya ve bütçe yapısı",
        "Şube ve bölge bazlı hedefleme, harita reklamları",
        "Arama terimi temizliği ve negatif anahtar kelime disiplini",
        "Sezona göre bütçe: evlilik, taşınma ve kampanya dönemleri",
        "Satış verisine bağlı dönüşüm takibi ve aylık yönetici raporu",
      ],
    },
  ],
  faq: [
    {
      q: "Mobilya için Google reklamına aylık ne kadar bütçe ayırmalıyım?",
      a: "Bütçe mağazanızın ölçeğine, bölgenizdeki rekabete ve hedefinize göre değişir. Genellikle ilk 4-6 haftada hangi ürün grubunun ve aramanın verimli olduğu test edilir, sonra bütçe kazanan alanlara kaydırılır. Rakamı ücretsiz görüşmede işletmenize göre netleştiririz.",
    },
    {
      q: "Google reklamı mı Instagram reklamı mı vermeliyim?",
      a: "Google, aktif arayan ve satın almaya yakın müşteriyi yakalar; Instagram ise henüz karar vermemiş kişiye ürünü gösterir. Mobilyada ikisi birbirini tamamlar. Bütçeniz kısıtlıysa genellikle Google ile başlayıp Instagram'ı sonra eklemeyi öneririz; kesin öneri mağazanıza göre değişir.",
    },
    {
      q: "Alışveriş reklamları mobilya için uygun mu?",
      a: "Ürünlerinizin fotoğrafı, fiyatı ve stok bilgisi düzenli bir ürün listesinde tutulabiliyorsa evet. Özellikle standart ürün satan mağazalarda iyi çalışır. Özel ölçü üretim yapan firmalarda arama ve harita reklamları genellikle daha uygundur.",
    },
    {
      q: "Reklamı ne kadar süre yayınlamalıyım?",
      a: "Google'ın ve kampanyanın öğrenmesi için en az 4-6 hafta gerekir. Bir iki günde kapatılan reklam hiçbir zaman gerçek performansını göstermez. Sonuçları haftalık takip eder, aylık raporla değerlendiririz.",
    },
    {
      q: "Şu an kendi reklamımı veriyorum, sizinle devam edebilir miyiz?",
      a: "Evet. Mevcut hesabınızı ücretsiz inceleyip nerede bütçe kaybettiğinizi ve neyin çalıştığını gösteririz. Hesap sizde kalır, kampanya yapısını düzenleyerek devam ederiz.",
    },
  ],
  related: [
    MAIN,
    { href: "/hizmetler/google-reklamlari", label: "Google Reklamları (Genel)" },
    { href: "/blog/mobilya-reklami-nasil-verilir", label: "Mobilya Reklamı Nasıl Verilir? (Blog)" },
    KURUMSAL,
    CASE,
  ],
  serviceName: "Mobilya Google Reklamları Yönetimi",
  areaServed: ["Türkiye"],
  breadcrumbLabel: "Mobilya Google Reklamları",
  waText: "Merhaba, mobilya mağazam için Google reklamı hizmeti almak istiyorum.",
  ctaTitle: "Google Reklam Hesabınız İçin Ücretsiz İnceleme",
  ctaText:
    "Mevcut reklamlarınızı inceleyip bütçenizi nerede kaybettiğinizi ve neyi değiştirmeniz gerektiğini yazılı olarak paylaşalım.",
  linkLabel: "Mobilya Google Reklamları",
};

export const MOBILYA_SOSYAL: LandingContent = {
  path: "/mobilya-sosyal-medya-yonetimi",
  kind: "hizmet",
  metaTitle: "Mobilya Sosyal Medya Yönetimi — Instagram, Facebook, TikTok | markaizi",
  metaDescription:
    "Mobilya mağazaları ve üreticileri için sosyal medya yönetimi: showroom çekimi, içerik takvimi, Reels, müşteri mesajı yönetimi ve aylık rapor.",
  keywords:
    "mobilya sosyal medya yönetimi, mobilya instagram yönetimi, mobilya sosyal medya ajansı, mobilya tiktok, mobilya facebook yönetimi, mobilya içerik üretimi",
  tag: "Mobilya Sosyal Medya",
  h1Plain: "Mobilya",
  h1Accent: "Sosyal Medya Yönetimi",
  lead: [
    "Mobilya mağazasının sosyal medya hesabı, bir tabela değil bir showroomdur: müşteri mağazaya gelmeden önce orada gezer, ürünü orada beğenir, fiyatı orada sorar. Hesap düzenliyse güven duyar; düzensiz ve sessizse başka bir mağazaya geçer.",
    "Bu sayfada mobilya için sosyal medya yönetiminin bizde nasıl işlediğini, hangi işi kimin yaptığını ve ne bekleyebileceğinizi adım adım anlatıyoruz.",
  ],
  sections: [
    {
      h2: "Bir Ayın Akışı Nasıl İşler?",
      paragraphs: [
        "Ay başında içerik takvimini ürün gruplarınıza, sezona ve kampanyalarınıza göre çıkarırız. Onayınızdan sonra paylaşımlar planlanır; ay içinde çekim, montaj ve müşteri evi içerikleri eklenir. Ay sonunda ne yayınlandığını, neyin çalıştığını ve gelen mesajları raporlarız.",
      ],
      bullets: [
        "Ay başı: içerik takvimi ve öncelikli ürün grupları",
        "Ay içi: paylaşım, Reels, story ve topluluk yönetimi",
        "Çekim günü: showroom'da fotoğraf ve video çekimi",
        "Ay sonu: sade rapor — ulaşım, mesaj, arama, öne çıkan içerik",
      ],
    },
    {
      h2: "Showroom Çekimi: İçeriğin Hammaddesi",
      paragraphs: [
        "Sosyal medya yönetiminin kalitesi çoğu zaman çekimin kalitesidir. Karanlık ve dağınık bir showroomdan çıkan içerik ne kadar iyi kurgulansa da satmaz. Çekimde ışığı, ürün yerleşimini, kumaş ve dikiş detayını ve ürünün yaşam alanı içindeki görünümünü birlikte planlarız.",
        "Bir çekim gününden bir ay boyunca kullanılabilecek yeterli fotoğraf ve video çıkarmayı hedefleriz.",
      ],
    },
    {
      h2: "'Fiyat?' Yorumları ve DM'ler",
      paragraphs: [
        "Mobilya paylaşımlarının altına en çok gelen yorum 'fiyat' sorusudur ve bu soruya nasıl cevap verildiği satışı belirler. Yorumu yanıtsız bırakmak müşteri kaybettirir; herkese aynı kopyala-yapıştır cevabı vermek de samimiyetsiz durur.",
        "Yönetimimizde bu mesajlar için kısa ve kibar yanıt akışı kurarız: yorumda nazikçe karşılık verip, fiyat ve ölçü konuşmasını WhatsApp'a taşırız. Mağaza tarafının mesajlara hızlı dönmesi için de birlikte bir süreç belirleriz.",
      ],
    },
    {
      h2: "Aynı Koltuk Takımı, Altı Farklı Video",
      paragraphs: [
        "Bir ürün için tek video çekip aylarca döndürmek, mobilyada en sık gördüğümüz hatalardan biri. Oysa herkes aynı sebeple satın almıyor: biri fiyata, biri konfora, biri kumaşın dayanıklılığına bakıyor. Aynı koltuk takımını farklı açılardan anlatan kısa videolar, farklı müşterilerin ilgisini çeker.",
      ],
      bullets: [
        "Fiyat ve ödeme seçeneklerini anlatan video",
        "Konforu ve oturumu gösteren video",
        "Kumaş ve dikiş detayına odaklanan video",
        "'Çocuklu aileler koltuk seçerken buna dikkat etsin' gibi bir kitleye seslenen video",
        "'Salona köşe takımı mı, klasik takım mı?' gibi bir soruya cevap veren video",
        "Müşterinin ya da satış danışmanının anlattığı video",
      ],
    },
    {
      h2: "Organik ve Reklam Birlikte",
      paragraphs: [
        "Instagram'ın organik erişimi zamanla daralıyor. En iyi performans gösteren içerikleri küçük bütçelerle reklama çevirmek, hesabınızı yalnızca takipçilerinize değil mobilya almayı düşünen yeni kitlelere de ulaştırır. Bu nedenle sosyal medya yönetimi ile reklam yönetimini birbirini besleyecek şekilde kurgularız: organikte çalışan içerik reklama gider, reklamda çalışan mesaj organik içeriğe yansır.",
      ],
    },
    {
      h2: "Hangi Platformlarda?",
      paragraphs: [
        "Mobilyada ana platform Instagram; ürün görseli ve Reels için en güçlü kanal. Facebook, özellikle 35 yaş üstü ve aile alışverişi yapan kitle için hâlâ etkili. TikTok ise daha genç ve ilk evini kuran kitleyi yakalamak için değerlendirilebilir. Hangi platformlara ne kadar emek harcanacağını mağazanızın müşteri profiline göre birlikte belirleriz.",
      ],
    },
  ],
  faq: [
    {
      q: "Sosyal medya yönetimine dahil olanlar neler?",
      a: "Genel olarak içerik takvimi, paylaşım, Reels ve story üretimi ve yönetimi, topluluk yönetimi (yorum ve mesajlar) ve aylık rapor. Showroom çekimi, reklam yönetimi ve Google Haritalar gibi ek işler paketinize göre ayrıca planlanır; kapsamı teklifte yazılı olarak netleştiririz.",
    },
    {
      q: "Çekimi siz mi yapıyorsunuz?",
      a: "Evet. Showroom'unuza gelip ürün fotoğrafı ve Reels çekimi yapıyoruz. Bir çekim gününden bir ay boyunca kullanılabilecek içerik çıkarmayı hedefliyoruz.",
    },
    {
      q: "Hesabıma erişimi ve içeriğin mülkiyetini nasıl yönetiyorsunuz?",
      a: "Hesap ve içerikler size aittir. Yolları ayırmanız durumunda hesabınıza erişim, yayınlanan içerikler ve verileriniz sizde kalır.",
    },
    {
      q: "Ne kadar sürede takipçi ve mesaj artışı görürüm?",
      a: "Sosyal medyada büyüme sabır ister; genellikle 2-3 aylık düzenli çalışmada ölçülebilir bir hareket görülür. Sonucu garanti etmiyoruz, ne yaptığımızı ve neyi ölçtüğümüzü aylık raporlarla gösteriyoruz.",
    },
    {
      q: "Sadece reklam yönetimi, sadece sosyal medya hizmeti alabilir miyim?",
      a: "Evet. İhtiyacınıza göre ikisini ayrı ayrı ya da birlikte alabilirsiniz. Birlikte kurgulandığında genellikle daha iyi sonuç verdiği için, ilk görüşmede mevcut durumunuza göre bir öneri sunarız.",
    },
  ],
  related: [
    MAIN,
    { href: "/hizmetler/sosyal-medya-yonetimi", label: "Sosyal Medya Yönetimi (Genel)" },
    { href: "/blog/mobilya-magazalari-icin-instagram", label: "Mobilya Mağazaları İçin Instagram (Blog)" },
    CASE,
  ],
  serviceName: "Mobilya Sosyal Medya Yönetimi",
  areaServed: ["Türkiye"],
  breadcrumbLabel: "Mobilya Sosyal Medya Yönetimi",
  waText: "Merhaba, mobilya mağazam için sosyal medya yönetimi hizmeti almak istiyorum.",
  ctaTitle: "Hesabınız İçin Ücretsiz Analiz",
  ctaText:
    "Instagram hesabınızı inceleyip neyin çalıştığını ve nerede fırsat kaçırdığınızı 24 saat içinde paylaşalım.",
  linkLabel: "Mobilya Sosyal Medya Yönetimi",
  video: { slug: "isletmeler-icin-dijital-pazarlama-ve-reklam-rehberi", text: "Her gün paylaşım, takipçi sayısı ve kreatif konularını videoda anlattık." },
};

export const MOBILYA_ETICARET: LandingContent = {
  path: "/mobilya-e-ticaret-danismanligi",
  kind: "hizmet",
  metaTitle: "Mobilya E-Ticaret Danışmanlığı — Online Mobilya Satışı İçin | markaizi",
  metaDescription:
    "Mobilyayı online satmak isteyen mağaza ve üreticilere e-ticaret sitesi, ürün listesi, reklam ve satış danışmanlığı. Ölçü, nakliye, montaj ve iade dahil.",
  keywords:
    "mobilya e-ticaret, mobilya e-ticaret danışmanlığı, online mobilya satışı, mobilya e-ticaret sitesi, mobilya online satış reklam, mobilya pazaryeri",
  tag: "Mobilya E-Ticaret",
  h1Plain: "Mobilya",
  h1Accent: "E-Ticaret Danışmanlığı",
  lead: [
    "Mobilyayı internette satmak, tişört satmaya benzemez. Ürün büyük, pahalı ve genellikle 'dokunmadan alınmaz' diye düşünülen bir kategoride. Nakliye, montaj, ölçü uyumu, iade gibi her adımda mobilyaya özgü sorunlar var ve bunları önceden çözmeyen mağaza reklama harcadığı parayı iadelerde kaybediyor.",
    "Bu sayfada online mobilya satışında nelerin farklı olduğunu ve bu süreçte nasıl destek verdiğimizi anlatıyoruz.",
  ],
  sections: [
    {
      h2: "Online Mobilya Satışında Asıl Zorluklar",
      paragraphs: [
        "Müşteri ürünü ekranda görüp kararını veriyor, ama ürün eve geldiğinde renk, kumaş ve ölçü beklentisine uymayabiliyor. Bu tür hayal kırıklığı hem iade hem olumsuz yorum getiriyor. Bu yüzden e-ticarette ürün sayfasının işi, satmaktan önce doğru beklenti oluşturmaktır.",
      ],
      bullets: [
        "Gerçek ürün fotoğrafı: aynı ürünün farklı ışıkta ve odada görünümü",
        "Net ölçü tabloları ve odaya yerleşim örnekleri",
        "Kumaş ve renk seçeneklerinin gerçek numunelerle gösterimi",
        "Nakliye süresi, montaj ve iade koşullarının açık yazılması",
      ],
    },
    {
      h2: "Kendi Siteniz mi, Pazaryeri mi?",
      paragraphs: [
        "Pazaryerleri hazır trafik verir ama komisyon alır ve müşteri sizin değil pazaryerinin müşterisi olur. Kendi siteniz ise ilk başta trafik getirmeyi zorlaştırır ama müşteri verisi ve marka sizde kalır. Çoğu mobilya işletmesi için doğru yol ikisini birlikte kurmak: pazaryerini talep yakalamak için, kendi sitesini marka ve müşteri sadakati için kullanmak.",
        "Danışmanlıkta önce hangi ürün grubunun online satışa uygun olduğunu, hangisinin showroom'da kalması gerektiğini belirleriz. Örneğin standart üretim ürünler genellikle online'a daha uygunken, özel ölçü ve yüksek tutarlı setlerde WhatsApp ve showroom ziyareti daha iyi çalışır.",
      ],
    },
    {
      h2: "Reklamın E-Ticarette Rolü",
      paragraphs: [
        "Online satışta reklamın amacı doğrudan siparişe ulaşmaktır ve ölçümü daha nettir: hangi reklamın hangi siparişi getirdiğini görebiliriz. Bu yüzden ürün listesi kurulur, Google alışveriş ve Meta katalog reklamları için ürün verisi düzenlenir, sepeti terk edenler ve ürünü inceleyenler yeniden hedeflenir.",
        "Reklam harcamasının getirisini sipariş bazında raporlarız; kâr etmeyen ürünleri reklamdan çıkarıp verimli olanlara odaklanırız.",
      ],
    },
    {
      h2: "Süreci Nasıl İlerletiyoruz?",
      paragraphs: [
        "İlk adımda mevcut satış kanallarınızı, ürün gruplarınızı ve lojistik kapasitenizi inceliyoruz. Ardından hangi ürünle başlanacağını, hangi kanalda satılacağını ve hangi bütçeyle test edileceğini yazılı bir plana döküyoruz. Küçük bir ürün grubuyla başlayıp sonuçlara göre büyütüyoruz; böylece tüm kataloğu online'a taşımadan önce neyin çalıştığını görüyoruz.",
      ],
    },
  ],
  faq: [
    {
      q: "Mobilya online satışta iade riskini nasıl azaltırım?",
      a: "Gerçek fotoğraf ve video, net ölçü bilgisi, kumaş ve renk numune imkânı ve açık teslimat koşulları iade oranını belirgin şekilde düşürür. Ürün sayfalarında beklentiyi doğru kurmak ilk adımdır; rakamsal bir düşüş garantisi vermiyoruz.",
    },
    {
      q: "Pazaryerinde mi satmalıyım, kendi sitemde mi?",
      a: "İkisinin de rolü farklı. Pazaryeri hazır trafik verir ama komisyon alır ve müşteri verisini vermez; kendi siteniz marka ve müşteri verisi sağlar ama trafik kurmak zaman alır. Çoğu işletme için ikisini birlikte kurmak daha sağlıklıdır.",
    },
    {
      q: "Tüm ürünlerimi online satmalı mıyım?",
      a: "Genellikle hayır. Standart üretim ve daha düşük tutarlı ürünler online'a daha uygundur; özel ölçü ve yüksek tutarlı setlerde showroom ziyareti ve WhatsApp görüşmesi daha iyi çalışır. Danışmanlığın ilk adımı bu ayrımı yapmaktır.",
    },
    {
      q: "E-ticaret sitesini de sizin yapmanız gerekiyor mu?",
      a: "Zorunlu değil. Mevcut sitenizi inceleyip uygunsa üzerinde çalışırız; gerekliyse web sitesi kurulumunu da web tasarım hizmetimizle birlikte planlarız.",
    },
  ],
  related: [
    MAIN,
    { href: "/hizmetler/web-tasarim-hosting", label: "Web Tasarım & Hosting" },
    { href: "/mobilya-google-reklamlari", label: "Mobilya Google Reklamları" },
    CASE,
  ],
  serviceName: "Mobilya E-Ticaret Danışmanlığı",
  areaServed: ["Türkiye"],
  breadcrumbLabel: "Mobilya E-Ticaret Danışmanlığı",
  waText: "Merhaba, mobilya ürünlerimi online satmak için e-ticaret danışmanlığı hakkında bilgi almak istiyorum.",
  ctaTitle: "Online Satış Planınız İçin Ücretsiz Görüşme",
  ctaText:
    "Ürün gruplarınızı ve lojistiğinizi inceleyip hangi ürünle online'a başlamanın mantıklı olduğunu yazılı olarak paylaşalım.",
  linkLabel: "Mobilya E-Ticaret",
};

export const MOBILYA_META: LandingContent = {
  path: "/mobilya-meta-reklamlari",
  kind: "hizmet",
  metaTitle: "Mobilya Meta Reklamları — Instagram & Facebook Reklam Yönetimi | markaizi",
  metaDescription:
    "Mobilya mağazaları ve üreticileri için Instagram ve Facebook reklamı: ürün grubu bazlı kampanya, WhatsApp'a mesaj reklamı, katalog ve yeniden hedefleme.",
  keywords:
    "mobilya meta reklamları, mobilya instagram reklamı, mobilya facebook reklamı, mobilya meta ads, mobilya reklam yönetimi, mobilya whatsapp reklamı, instagram mobilya reklamı nasıl verilir",
  tag: "Mobilya Meta Ads",
  h1Plain: "Mobilya",
  h1Accent: "Instagram & Facebook Reklamları",
  lead: [
    "Mobilya müşterisinin büyük kısmı, ihtiyacını fark etmeden önce ürünü Instagram'da görür. Yeni evine taşınacak biri, evlilik hazırlığı yapan bir çift ya da salonunu yenilemeyi düşünen bir aile henüz Google'da arama yapmadan akışında bir koltuk takımına denk gelir ve kaydeder. Meta reklamları, mobilyada talebi yaratan kanaldır.",
    "Bu sayfada Instagram ve Facebook reklamlarının mobilya için nasıl kurulduğunu, neden 'gönderiyi öne çıkar' butonunun yetmediğini ve sonucu nasıl ölçtüğümüzü anlatıyoruz.",
  ],
  sections: [
    {
      h2: "'Öne Çıkar' Butonu ile Reklam Yöneticisi Arasındaki Fark",
      paragraphs: [
        "Çoğu mobilya mağazası reklama Instagram'daki 'Gönderiyi öne çıkar' butonuyla başlıyor. Bu buton hızlıdır ama hedefleme, bütçe dağılımı, test ve ölçüm seçeneklerinin çok küçük bir kısmını sunar. Sonuç genellikle beğeni ve takipçi artışıdır; mesaj ve mağaza ziyareti değil.",
        "Reklam Yöneticisi'nden kurulan kampanyada ise hedef baştan 'WhatsApp mesajı' ya da 'form başvurusu' olarak seçilir, farklı kitle ve görseller birbirine karşı test edilir ve bütçe otomatik olarak en çok mesaj getiren kombinasyona akar.",
      ],
    },
    {
      h2: "Mobilyada En Çok Çalışan Kampanya Türü: WhatsApp'a Mesaj",
      paragraphs: [
        "Türkiye'de mobilya müşterisi ilk teması genellikle 'fiyatı nedir' mesajıyla kurar. Bu yüzden mobilyada en verimli Meta kampanyası, reklamı gören kişiyi tek dokunuşla WhatsApp'ınıza yönlendiren mesaj kampanyasıdır. Formla karşılaştırıldığında hem daha sıcak hem daha hızlı bir görüşme başlatır.",
        "Bu kampanyanın başarısı reklamın kendisi kadar mesajlara ne kadar hızlı dönüldüğüne de bağlıdır. Bu nedenle kampanyayı kurarken mağaza tarafında mesajlara kimin, hangi hızda ve hangi hazır yanıtlarla döneceğini de birlikte planlarız.",
      ],
    },
    {
      h2: "Hedefleme: İlgi Alanı Değil, Hayat Olayı",
      paragraphs: [
        "Mobilya almanın en güçlü tetikleyicisi bir hayat olayıdır: taşınma, evlilik, çocuğun büyümesi, yeni ev. Meta'nın sunduğu hedefleme seçenekleri zamanla daralsa da bu olaylara yakın sinyaller ve mevcut müşteri listelerinizden oluşturulan benzer kitleler hâlâ en verimli yoldur.",
      ],
      bullets: [
        "Evlilik hazırlığındakiler için yatak odası ve komple set kampanyaları",
        "Yeni taşınanlar için koltuk takımı ve yemek odası kampanyaları",
        "Ebeveynler için genç odası ve çocuk odası kampanyaları",
        "Mağaza müşteri listenizden oluşturulan benzer kitleler",
      ],
    },
    {
      h2: "Aynı Yaş, Aynı Şehir, Bambaşka Müşteri",
      paragraphs: [
        "Ankara'da yaşayan, 35 yaşında iki erkek düşünün. Demografik olarak neredeyse aynılar; reklam panelinde aynı kutuya düşerler. Ama biri üç ay sonra evleniyor, yeni ev tutmuş ve salonundan yatak odasına bütün evi döşeyecek. Diğeri geçen yıl evini komple döşemiş. Bir mobilya mağazası için bu ikisi aynı müşteri değil.",
        "Bu yüzden mobilya reklamında asıl soru 'kaç yaşında, nerede yaşıyor' değil, 'şu anda hangi ihtiyacın içinde'. Meta'nın yapay zekası bu kişiyi bulmakta giderek daha iyi, ama ona yol gösteren şey reklamın kendisi: 'Yeni evlenecekler, mobilya alırken bu hatayı yapmayın' diye başlayan bir video, kime konuştuğunu ilk saniyede söyler ve doğru kişiyi kendine çeker.",
      ],
    },
    {
      h2: "Görsel: Reklamın Maliyetini Belirleyen Şey",
      paragraphs: [
        "Meta'nın reklam sistemi, kullanıcıların ilgisini çeken reklama daha ucuz gösterim verir. Loş ışıkta telefonla çekilmiş bir koltuk fotoğrafı ile aydınlık, yaşam alanı kurgusuyla çekilmiş bir görsel arasında mesaj başına maliyet ciddi fark edebilir. Bu yüzden kampanyada birden fazla görsel ve video türünü aynı anda başlatır, en verimliyi büyütür, zayıf olanı kapatırız.",
        "Kısa Reels videoları, karusel ürün tanıtımları ve müşteri evi kurulum görüntüleri mobilyada en iyi sonuç veren formatlardır.",
      ],
    },
    {
      h2: "Yeniden Hedefleme: Karar Süresi Uzun Olan Müşteriyi Kaçırmamak",
      paragraphs: [
        "Mobilya bir günde alınmaz. Reklamınızı görüp profilinize giren, videonuzu izleyen ya da web sitenizde ürün inceleyen kişi haftalarca karar verebilir. Bu kişileri ayrı bir kampanyada, farklı bir mesajla yeniden hedefleriz: önce ürünün faydası, sonra müşteri yorumları ve teslimat örnekleri, en son da dönemsel kampanya.",
      ],
    },
    {
      h2: "Büyük Bütçede Meta Reklamları: Mobilya Markaları ve Çok Şubeli Firmalar",
      paragraphs: [
        "Büyük bir mobilya markasında Meta reklamı yalnızca 'daha fazla bütçe' demek değildir. Aynı kreatifin yorulduğu, aynı kitlenin tekrar tekrar gördüğü ve mesajların satış ekibine yetişemediği noktada bütçe verimini kaybeder. Bu yüzden kreatif akışını düzenli yeniler, ürün grubuna göre kitleleri ayırır, yeniden hedeflemeyi ve katalog reklamlarını kurar ve mesajdan satışa kadar olan zinciri ölçeriz.",
        "Mobilyada Meta, talebi yaratan kanaldır; Google ise o talebi toplar. İkisini aynı ölçüm mantığıyla yönettiğimizde hangi kanalın hangi ürün için daha ucuza müşteri getirdiğini veriyle görürüz. Marka ve çok şubeli yapılar için ayrıntılar kurumsal yönetim sayfamızda.",
      ],
      bullets: [
        "Kreatif yenileme takvimi: yorulan reklamı fark edip değiştirmek",
        "Katalog ve yeniden hedefleme: ürüne bakıp gidenleri geri çağırmak",
        "Şube ve bayi bazlı konum hedefleme, merkezden yönetilen kreatif",
        "WhatsApp'a mesaj reklamlarında yanıt süresi ve satış dönüşümü takibi",
        "Conversions API ile iOS ve çerez kayıplarını azaltan ölçüm",
      ],
    },
  ],
  faq: [
    {
      q: "Mobilya için Instagram reklamına ne kadar bütçe ayırmalıyım?",
      a: "Bütçe mağazanızın ölçeğine, bölgenize ve hedefinize göre değişir. İlk 4-6 hafta hangi ürün grubunun, kitlenin ve görselin daha ucuza mesaj getirdiği test edilir; sonra bütçe kazanan tarafa kaydırılır. Rakamı ücretsiz görüşmede işletmenize göre netleştiririz.",
    },
    {
      q: "Facebook reklamı hâlâ işe yarıyor mu?",
      a: "Evet, özellikle 35 yaş üstü ve aile alışverişi yapan kitlede. Meta reklamlarında Instagram ve Facebook aynı kampanyadan yönetilir; sistem bütçeyi hangi platformda daha iyi sonuç alıyorsa oraya yönlendirir.",
    },
    {
      q: "Reklamdan gelen mesajları kim yanıtlıyor?",
      a: "Fiyat, stok ve teslimat bilgisi mağazaya ait olduğu için mesajları genellikle mağaza ekibi yanıtlar. Biz hazır yanıt şablonlarını, mesai dışı otomatik yanıtı ve mesaj akışını kurarız; mesajlara hızlı dönüş dönüşümün en kritik parçasıdır.",
    },
    {
      q: "Reklam ne kadar sürede sonuç verir?",
      a: "Meta'nın öğrenme süreci için en az 5-7 gün gerekir; iki üç günde kapatılan reklam gerçek performansını göstermez. Genellikle 4-6 hafta içinde hangi kombinasyonun verimli olduğu netleşir.",
    },
    {
      q: "Reklam hesabı kimde kalır?",
      a: "Reklam hesabı ve sayfanız size aittir; harcama doğrudan sizin hesabınızdan yapılır. Bizimle yolları ayırdığınızda hesap, kitle ve verileriniz sizde kalır.",
    },
  ],
  related: [
    MAIN,
    { href: "/hizmetler/meta-reklamlari", label: "Meta Reklamları (Genel)" },
    { href: "/mobilya-sosyal-medya-yonetimi", label: "Mobilya Sosyal Medya Yönetimi" },
    KURUMSAL,
    CASE,
  ],
  serviceName: "Mobilya Meta (Instagram & Facebook) Reklam Yönetimi",
  areaServed: ["Türkiye"],
  breadcrumbLabel: "Mobilya Meta Reklamları",
  waText: "Merhaba, mobilya mağazam için Instagram ve Facebook reklamı hizmeti almak istiyorum.",
  ctaTitle: "Instagram Reklamlarınız İçin Ücretsiz İnceleme",
  ctaText:
    "Mevcut reklamlarınızı ve hesabınızı inceleyip mesaj başına maliyetinizi nerede düşürebileceğinizi yazılı olarak paylaşalım.",
  linkLabel: "Mobilya Instagram & Facebook Reklamları",
  video: { slug: "isletmeler-icin-dijital-pazarlama-ve-reklam-rehberi", text: "Hedef kitle, Meta'nın yapay zekası ve kreatif ilişkisini videoda anlattık." },
};

export const MOBILYA_WEB: LandingContent = {
  path: "/mobilya-web-sitesi",
  kind: "hizmet",
  metaTitle: "Mobilya Web Sitesi — Mobilya Mağazası ve Üreticisi İçin Web Tasarım | markaizi",
  metaDescription:
    "Mobilya mağazaları ve üreticileri için ürün kataloglu, WhatsApp entegreli, mobilde hızlı web sitesi. Reklamdan gelen müşteriyi karşılayan, bulunabilir site.",
  keywords:
    "mobilya web sitesi, mobilya web tasarım, mobilya sitesi yaptırmak, mobilya katalog sitesi, mobilya mağazası web sitesi, mobilya firması web sitesi, mobilya üreticisi web sitesi",
  tag: "Mobilya Web Sitesi",
  h1Plain: "Mobilya",
  h1Accent: "Web Sitesi Tasarımı",
  lead: [
    "Bir mobilya mağazasının web sitesi, bugün çoğu zaman müşterinin mağazaya gelmeden önce son durağıdır. Reklamı görüp tıklayan, Google'da mağaza adınızı arayan ya da bir arkadaşının tavsiyesiyle sizi araştıran kişi siteye girdiğinde ürünleri, adresi ve size nasıl ulaşacağını birkaç saniyede görmek ister.",
    "Bu sayfada mobilya firmaları için web sitesinin neden sıradan bir kurumsal siteden farklı olması gerektiğini ve nasıl bir süreçle ilerlediğimizi anlatıyoruz.",
  ],
  sections: [
    {
      h2: "Mobilya Sitesinde Olması Gerekenler",
      paragraphs: [
        "Mobilya sitesi bir broşür değil, bir kataloğun ve showroom'un dijital hâlidir. Ziyaretçinin ürünleri kategori bazında gezebilmesi, her ürünün ölçü ve kumaş seçeneklerini görebilmesi ve tek dokunuşla size yazabilmesi gerekir.",
      ],
      bullets: [
        "Kategori bazlı ürün kataloğu: koltuk takımı, yatak odası, yemek odası, genç odası",
        "Her ürün için ölçü, kumaş ve renk seçenekleri",
        "Her sayfada görünen WhatsApp ve arama butonu",
        "Showroom adresi, harita ve çalışma saatleri",
        "Müşteri evinden fotoğraflar ve yorumlar",
      ],
    },
    {
      h2: "Hız ve Mobil: Müşterinin Çoğu Telefondan Geliyor",
      paragraphs: [
        "Mobilya aramalarının ve reklam tıklamalarının büyük kısmı telefondan geliyor. Ürün fotoğrafları büyük olduğu için mobilya siteleri çoğu zaman yavaş açılır; yavaş açılan site hem reklam bütçesini boşa harcatır hem Google sıralamasını düşürür. Sitelerimizde görselleri otomatik olarak boyutlandıran ve modern formata çeviren bir altyapı kullanıyoruz; bu sitenin kendisi de aynı altyapıyla çalışıyor.",
      ],
    },
    {
      h2: "Reklamla Birlikte Çalışan Site",
      paragraphs: [
        "Reklamdan gelen ziyaretçi, reklamda gördüğü ürünün sayfasına inmelidir; ana sayfaya düşüp aramak zorunda kalmamalıdır. Bu yüzden sitenin ürün sayfalarını reklam kampanyalarının yapısına uygun kurar, WhatsApp tıklamalarını, aramaları ve form doldurmayı ölçülecek şekilde işaretleriz. Böylece hangi reklamın hangi ürüne ilgi getirdiğini görebilirsiniz.",
      ],
    },
    {
      h2: "Google'da Bulunabilirlik",
      paragraphs: [
        "Site yayına girdiği gün Google'da görünür olacak şekilde hazırlanır: her sayfanın başlığı ve açıklaması, ürün ve işletme bilgilerinin yapılandırılmış verisi, site haritası ve Google İşletme Profili ile tutarlı iletişim bilgileri. Sonrasında isterseniz mobilya SEO çalışmasıyla kategori sayfalarını satın alma niyetli aramalara göre geliştiririz.",
      ],
    },
    {
      h2: "Süreç Nasıl İlerliyor?",
      paragraphs: [
        "Önce ürün gruplarınızı, mevcut fotoğraflarınızı ve hedef müşterinizi konuşuyoruz. Ardından site yapısını ve tasarımı onayınıza sunuyor, ürünleri ve içerikleri yerleştiriyoruz. Ürün fotoğrafınız yetersizse showroom çekimini de planlıyoruz. Yayından sonra ürün eklemeyi ve güncellemeyi nasıl yapacağınızı gösteriyoruz; alan adı ve barındırma işlerini de üstleniyoruz.",
      ],
    },
  ],
  faq: [
    {
      q: "Mobilya sitemde online satış olmalı mı?",
      a: "Şart değil. Özel ölçü üretim yapan ve yüksek tutarlı set satan mağazaların çoğu için katalog + WhatsApp yapısı daha iyi çalışır. Standart ürünleri online satmak istiyorsanız e-ticaret altyapısını da birlikte planlarız.",
    },
    {
      q: "Ürünleri sonradan kendim ekleyebilir miyim?",
      a: "Evet. Yayından sonra ürün ekleme ve güncelleme işlemlerini nasıl yapacağınızı gösteriyoruz; isterseniz güncellemeleri bizim yapmamızı da tercih edebilirsiniz.",
    },
    {
      q: "Instagram hesabım varken web sitesine ihtiyacım var mı?",
      a: "Instagram keşif ve ilham için güçlü, ama Google'da aranınca çıkmak, reklamdan gelen kişiyi doğru ürüne indirmek ve güven vermek için web sitesi gerekir. İkisi birbirinin yerine değil, birbirini tamamlayacak şekilde çalışır.",
    },
    {
      q: "Alan adı ve hosting dahil mi?",
      a: "Alan adı ve barındırma kurulumunu biz yapıyoruz. Kapsam ve yenileme koşullarını size özel teklifte yazılı olarak paylaşıyoruz.",
    },
    {
      q: "Türkiye'nin farklı şehirlerindeki firmalara site yapıyor musunuz?",
      a: "Evet. Web sitesi süreci tamamen uzaktan yürütülebiliyor; toplantıları görüntülü yapıyor, tasarım ve içerik onaylarını çevrim içi alıyoruz. Çekim gerekiyorsa ziyaret planlıyoruz.",
    },
  ],
  related: [
    MAIN,
    { href: "/hizmetler/web-tasarim-hosting", label: "Web Tasarım & Hosting (Genel)" },
    { href: "/mobilya-e-ticaret-danismanligi", label: "Mobilya E-Ticaret Danışmanlığı" },
    { href: "/mobilya-seo", label: "Mobilya SEO" },
  ],
  serviceName: "Mobilya Web Sitesi Tasarımı",
  areaServed: ["Türkiye"],
  breadcrumbLabel: "Mobilya Web Sitesi",
  waText: "Merhaba, mobilya firmam için web sitesi yaptırmak istiyorum.",
  ctaTitle: "Mobilya Siteniz İçin Ücretsiz Görüşme",
  ctaText:
    "Ürün gruplarınızı ve hedeflerinizi konuşup size uygun site yapısını ve teklifi 24 saat içinde paylaşalım.",
  linkLabel: "Mobilya Web Sitesi",
};

export const MOBILYA_BAYI: LandingContent = {
  path: "/mobilya-bayi-reklam-ajansi",
  kind: "hizmet",
  metaTitle: "Mobilya Bayileri İçin Reklam Ajansı — İstikbal, Bellona, Doğtaş, Kelebek Bayi Pazarlaması | markaizi",
  metaDescription:
    "İstikbal, Bellona, Doğtaş ve Kelebek bayileri için yerel Instagram, Meta ve Google reklamı. Alitel: 7 yıl, her yıl İstikbal bayileri arasında ciro birincisi.",
  keywords:
    "mobilya bayi reklam ajansı, istikbal bayi reklam, bellona bayi reklam, doğtaş bayi reklam, kelebek bayi reklam, mobilya bayisi sosyal medya yönetimi, mobilya bayi google reklamları, bayi pazarlaması, mobilya bayisi instagram reklamı",
  tag: "Mobilya Bayileri",
  h1Plain: "Mobilya Bayileri İçin",
  h1Accent: "Dijital Pazarlama ve Reklam",
  lead: [
    "Bir mobilya markasının bayisi olmak hem büyük bir avantaj hem de özel bir zorluk. Avantaj, tanınan bir markanın güveni ve ulusal kampanyaların yarattığı talep. Zorluk ise aynı ürünleri satan başka bayilerle aynı şehirde, hatta aynı caddede aynı müşteriyi beklemek. Müşteri markaya karar verdiğinde sorusu artık 'hangi marka' değil, 'hangi mağaza' oluyor.",
    "markaizi olarak Ankara Siteler'den başlayıp Türkiye geneline uzanan on yılı aşkın mobilya deneyimimiz boyunca İstikbal, Doğtaş ve Kelebek bayileriyle çalıştık. Yedi yıldır birlikte çalıştığımız Alitel Mobilya, her yıl İstikbal bayileri arasında Türkiye ciro birinciliğini aldı. Bu sayfada bayi pazarlamasının bağımsız mağaza pazarlamasından nerede ayrıldığını ve bunu nasıl kurguladığımızı anlatıyoruz.",
  ],
  sections: [
    {
      h2: "Bayi Pazarlaması Neden Farklı Kurulur?",
      paragraphs: [
        "Bağımsız bir mobilya mağazası ürününü, tasarımını ve fiyatını öne çıkararak ayrışabilir. Bayide ise ürün kataloğu, fiyat politikası ve kurumsal kimlik büyük ölçüde ana markadan gelir; şehirdeki diğer bayiler de aynı koltuk takımını, aynı kampanyayla satar. Bu durumda reklamın görevi markayı tanıtmak değil, markaya zaten ısınmış müşteriyi sizin mağazanıza getirmektir.",
        "Ayrışma bu yüzden mağazanın kendisinden gelir: konumunuz ve ulaşım kolaylığı, teslimat ve montaj hızınız, taksit ve ödeme seçenekleriniz, showroomunuzun büyüklüğü, satış ekibinizin ilgisi ve yıllar içinde biriktirdiğiniz müşteri memnuniyeti. Reklam metinlerini, videoları ve Google profilini bu farkları anlatacak şekilde kuruyoruz.",
      ],
    },
    {
      h2: "Ana Markanın Kampanyasını Yerelde Satışa Çevirmek",
      paragraphs: [
        "Mobilya markaları yıl içinde ulusal kampanyalar, sezon indirimleri ve televizyon-dijital reklamlarıyla geniş bir talep yaratıyor. Bu talebin önemli kısmı 'en yakın mağaza' sorusuyla sonuçlanıyor. Bayi olarak yapılacak en verimli iş, ana markanın kampanya takvimini önceden bilip o dönemlerde kendi bölgenizde görünürlüğü artırmaktır.",
        "Kampanya dönemlerinde reklamı mağazanızın gerçekten hizmet verdiği bölgeye yoğunlaştırıyor, mesajı 'kampanya [semt adı] mağazamızda' netliğinde kuruyor ve WhatsApp, arama ve yol tarifi gibi mağazaya getiren eylemleri hedefliyoruz. Böylece markanın yarattığı ilgi, şehrin öbür ucundaki bayiye değil size akıyor.",
      ],
      bullets: [
        "Ana markanın kampanya takvimine göre önceden planlanmış bütçe",
        "Mağazanızın hizmet bölgesine göre daraltılmış hedefleme",
        "Kampanya döneminde mağaza ziyaretine yönlendiren mesaj ve teklif",
        "Kampanya sonrası yeniden hedefleme ile karar vermeyenlere ikinci temas",
      ],
    },
    {
      h2: "Marka Adıyla Yapılan Aramaları Kaçırmayın",
      paragraphs: [
        "Bayi müşterisinin önemli bir kısmı Google'da markanın adını semt ya da şehirle birlikte arar: '[marka] Siteler', '[marka] Etimesgut', '[marka] mağazası yakınımda' gibi. Bu aramalarda Google Haritalar'da ve arama sonuçlarında ilk görünen bayi, müşterinin ilk uğradığı mağaza olur.",
        "Google İşletme Profilinizi markanın bayi isimlendirme kurallarına uygun, eksiksiz ve güncel tutuyor; fotoğraf, yorum ve ürün güncellemeleriyle profili canlı tutuyoruz. Google reklamlarında marka adının kullanımı ise bayi sözleşmenize ve Google'ın ticari marka kurallarına bağlıdır; kampanyaları bu sınırlar içinde, ana markayla çatışmayacak şekilde kuruyoruz.",
      ],
    },
    {
      h2: "Aynı Müşteriye Başka Bayilerle Birlikte Para Harcamamak",
      paragraphs: [
        "Aynı markanın birden fazla bayisi aynı şehre reklam verdiğinde, aynı kişiye aynı ürünün reklamı farklı mağazalardan defalarca gösterilir ve tıklama maliyetleri yükselir. Çözüm, bütçeyi şehrin geneline değil, müşterinin mağazanıza gerçekten gelebileceği yarıçapa ve ulaşım akslarına göre dağıtmaktır.",
        "Birden fazla mağazası olan bayilerde her mağaza için ayrı kampanya ve ayrı hedef bölge kuruyor, raporu tek ekranda topluyoruz. Böylece hangi mağazanın hangi bütçeyle kaç müşteri getirdiğini ayrı ayrı görebiliyorsunuz.",
      ],
    },
    {
      h2: "Mağazada Kapanan Satışı Ölçmek",
      paragraphs: [
        "Bayide satış neredeyse her zaman mağazada kapanır. Reklam panelinde görünen mesaj ve arama sayısı tek başına başarıyı göstermez; asıl soru, bu temasların kaçının mağazaya gelip satın aldığıdır. Kurulumda WhatsApp, arama ve yol tarifi eylemlerini ayrı ayrı ölçüyor, mümkün olduğunda mağaza satış kayıtlarınızı reklam verisiyle eşleştiriyoruz.",
        "Bu sayede bütçeyi 'en ucuz mesajı getiren' değil, 'en çok satışa dönen müşteriyi getiren' kampanyaya kaydırabiliyoruz. Yedi yıllık Alitel çalışmasında bütçenin sürekli verimli alanlara kaydırılabilmesinin temeli de bu ölçüm disipliniydi.",
      ],
    },
    {
      h2: "Alitel Mobilya: Bayi Pazarlamasında Yedi Yıl",
      paragraphs: [
        "Alitel Mobilya ile yedi yıldır birlikte çalışıyoruz. Bu sürede Alitel her yıl İstikbal bayileri arasında Türkiye ciro birinciliğini aldı; bugün Türkiye'nin en büyük ve en hızlı büyüyen İstikbal bayilerinden biri olarak anılıyor. İş birliği boyunca 10 milyon TL'nin üzerinde reklam bütçesi yönettik ve ana performans kanalı Google reklamları oldu.",
        "Bu başarının ana unsurları Alitel'in kendi ürün ve hizmet anlayışı ile satış ekibidir; biz dijital kanallardan destek olan taraf olduk. Ama bir bayinin dijitalde nasıl uzun soluklu ve ölçülebilir biçimde büyüyebileceğine dair elimizdeki en somut örnek bu.",
      ],
    },
    {
      h2: "Doğtaş ve Kelebek Bayileriyle Çalışmalarımız",
      paragraphs: [
        "Ankara'da bir Doğtaş bayisi ve bir Kelebek Mobilya bayisiyle bir yıldır çalışıyoruz. İkisinde de Meta reklamlarını, sosyal medya yönetimini ve showroom'da yerinde çekimi tek bir aylık plan içinde yürütüyoruz: çektiğimiz içerik hem hesapta paylaşılıyor hem de reklamın kreatifi oluyor. Ayrıntılar vaka çalışmalarımızda.",
      ],
    },
  ],
  faq: [
    {
      q: "Ana marka zaten reklam veriyor, bayi olarak ayrıca reklam vermeli miyim?",
      a: "Ana markanın reklamı markaya talep yaratır ama müşteriyi hangi mağazaya gideceği konusunda yönlendirmez. Bayi reklamı bu talebi kendi bölgenizde yakalayıp mağazanıza getirmek içindir. Özellikle aynı şehirde birden fazla bayi varsa, yerel görünürlüğü olmayan bayi markanın yarattığı ilgiden payını alamaz.",
    },
    {
      q: "Reklamlarımda ve Google profilimde marka adını kullanabilir miyim?",
      a: "Genellikle evet, ama kuralları ana markanın bayi sözleşmesi ve kurumsal kimlik kılavuzu belirler. Google reklamlarında marka adının kullanımı ayrıca Google'ın ticari marka politikalarına tabidir. Kampanyaları kurmadan önce sözleşmenizdeki marka kullanım kurallarını birlikte gözden geçiriyoruz.",
    },
    {
      q: "Aynı şehirde aynı markanın başka bayileri de var. Nasıl ayrışırım?",
      a: "Ürün aynı olduğu için ayrışma mağazanızdan gelir: konum ve ulaşım, teslimat ve montaj hızı, ödeme seçenekleri, showroom deneyimi ve satış ekibinin ilgisi. Reklamı hizmet verdiğiniz bölgeye yoğunlaştırıp mesajı bu farklar üzerine kurduğumuzda, şehir genelinde diğer bayilerle aynı müşteriye para harcamaktan da kurtulursunuz.",
    },
    {
      q: "Birden fazla mağazam var. Hepsini tek ajansla yönetebilir miyim?",
      a: "Evet. Her mağaza için ayrı hedef bölge ve ayrı kampanya kuruyor, sonuçları tek raporda topluyoruz. Böylece hangi mağazanın ne kadar bütçeyle kaç müşteri getirdiğini ayrı ayrı görebilir, bütçeyi mağazalar arasında veriyle paylaştırabilirsiniz.",
    },
    {
      q: "Hangi markaların bayileriyle çalıştınız? Markaların resmi ajansı mısınız?",
      a: "İstikbal, Doğtaş ve Kelebek bayileriyle çalışma geçmişimiz var; en uzun soluklu iş birliğimiz yedi yıldır sürdürdüğümüz Alitel Mobilya. markaizi bu markaların resmi ajansı değildir; bayilerle bağımsız bir dijital reklam ajansı olarak çalışır ve kampanyaları markanın kurallarına uygun şekilde kurar.",
    },
  ],
  related: [
    MAIN,
    CASE,
    { href: "/vaka-calismalari/ankara-dogtas-bayisi", label: "Doğtaş Bayisi Vaka Çalışması" },
    { href: "/vaka-calismalari/ankara-kelebek-bayisi", label: "Kelebek Bayisi Vaka Çalışması" },
    { href: "/mobilya-google-reklamlari", label: "Mobilya Google Reklamları" },
    { href: "/hizmetler/donusum-takibi-kurulumu", label: "Dönüşüm Takibi Kurulumu" },
  ],
  serviceName: "Mobilya Bayileri İçin Dijital Pazarlama ve Reklam Yönetimi",
  areaServed: ["Türkiye"],
  breadcrumbLabel: "Mobilya Bayi Reklam Ajansı",
  waText: "Merhaba, mobilya bayimiz için reklam ve sosyal medya hizmeti almak istiyorum.",
  ctaTitle: "Bayiniz İçin Ücretsiz Analiz",
  ctaText:
    "Mağazanızın bölgesini, şehirdeki diğer bayileri ve mevcut reklam hesabınızı inceleyip size özel bir yol haritasını 24 saat içinde paylaşalım. Görüşme ücretsiz, karar sizin.",
  linkLabel: "Mobilya Bayileri",
  audienceType: "İstikbal, Bellona, Doğtaş, Kelebek ve diğer mobilya markalarının bayileri",
};

export const MOBILYA_KURUMSAL: LandingContent = {
  path: "/mobilya-kurumsal-meta-google-reklam-yonetimi",
  kind: "hizmet",
  metaTitle: "Mobilya Markaları İçin Meta & Google Reklam Yönetimi — Büyük Bütçe, Çok Şubeli Firmalar | markaizi",
  metaDescription:
    "Büyük mobilya markaları, üreticiler ve çok şubeli firmalar için Meta ve Google Ads yönetimi. 7 yılda bir İstikbal bayisinde 10 milyon TL+ bütçe yöneten ajans.",
  keywords:
    "mobilya markası reklam yönetimi, mobilya firması google ads, çok şubeli mobilya reklam, büyük mobilya firması meta reklam, mobilya zincir reklam ajansı, mobilya üretici marka dijital reklam, kurumsal mobilya reklamı, mobilya meta google reklam ajansı",
  tag: "Kurumsal Mobilya Reklamı",
  h1Plain: "Mobilya Markaları İçin",
  h1Accent: "Meta & Google Reklam Yönetimi",
  lead: [
    "Büyük bir mobilya firmasında reklam, 'bir ajans bulup bütçeyi vermek' değildir. Birden fazla ürün grubu, birden fazla şube ya da bayi, mevsimsel talep ve satış ekibinin yetişme kapasitesi aynı anda yönetilmek zorundadır. Bütçe büyüdükçe verimsizliğin maliyeti de büyür.",
    "markaizi, mobilya sektöründe Meta ve Google reklamlarını en çok yönettiğimiz alan. Alitel Mobilya ile 7 yıldır aralıksız çalışıyoruz: Alitel her yıl İstikbal bayileri arasında Türkiye ciro birinciliğine ulaştı ve bu sürede 10 milyon TL'nin üzerinde reklam bütçesi yönettik. Bu sayfa, bu tecrübeyi büyük firmalara nasıl taşıdığımızı anlatıyor.",
  ],
  sections: [
    {
      h2: "Büyük Bütçede Reklam Neden Farklı Yönetilir?",
      paragraphs: [
        "Küçük bütçede reklamın en büyük riski hiç sonuç alamamaktır. Büyük bütçede risk daha sinsidir: sonuç gelir ama verimli gelmez. Reklam çalışıyor gibi görünür; oysa bütçenin bir kısmı alakasız aramalara, yorulmuş kreatiflere ve aynı kişiye tekrar tekrar gösterilen reklama gider. Bu kaybı küçük bir bütçede fark etmek zordur, büyük bütçede ise doğrudan kâr marjına yansır.",
        "Bu yüzden büyük firmalarda iş iki parçadan oluşur: kampanyayı kurmak ve onu aylar boyunca disiplinle işletmek. İkincisi çoğu zaman daha önemlidir.",
      ],
    },
    {
      h2: "7 Yıl, 10 Milyon TL ve Türkiye Birinciliği",
      paragraphs: [
        "Alitel Mobilya, Türkiye'nin en büyük ve en hızlı büyüyen İstikbal bayilerinden biri. 7 yıldır reklam ve dijital kanal yönetimini birlikte yürütüyoruz; ana performans kanalı Google reklamları, yanında Meta reklamları ve sosyal medya yönetimi var. İş birliği boyunca 10 milyon TL'nin üzerinde reklam bütçesi yönettik.",
        "Bir firmanın satış başarısında ürün, hizmet ve satış ekibi belirleyicidir; reklam bu başarıya destek olan kanaldır. Bu yaklaşımı da bilerek anlatıyoruz: reklamın tek başına satış yapmadığını bilen bir ajansla çalışmak, büyük bütçede de yanlış beklentiye girmemenizi sağlar. Ayrıntılar vaka çalışmamızda.",
      ],
    },
    {
      h2: "Google Ads'te Ne Yapıyoruz?",
      paragraphs: [
        "Mobilyada Google, satın almaya en yakın müşteriyi yakalayan kanaldır. Büyük hesaplarda hedefimiz bu niyeti en az kayıpla toplamak.",
      ],
      bullets: [
        "Ürün grubu, şube ve bölge bazlı kampanya yapısı",
        "Arama, harita, alışveriş ve YouTube kampanyalarının hedefe göre dağılımı",
        "Arama terimi raporlarının düzenli taranması, negatif anahtar kelime listesi",
        "Marka aramasının korunması ve rakip aramalarında kontrollü görünürlük",
        "Sezon ve kampanya takvimine göre bütçe kaydırma",
      ],
    },
    {
      h2: "Meta Reklamlarında Ne Yapıyoruz?",
      paragraphs: [
        "Meta, mobilyada talebi yaratan kanaldır: yeni eve taşınacak, evlenecek ya da salonunu yenilemeyi düşünen kişi henüz aramaya başlamadan ürünü akışında görür.",
      ],
      bullets: [
        "Ürün grubuna göre ayrı kitle ve ayrı kreatif akışı",
        "Kreatif yenileme takvimi: yorulan reklamın fark edilip değiştirilmesi",
        "Katalog reklamları ve yeniden hedefleme",
        "WhatsApp'a mesaj reklamları ve yanıt süresi takibi",
        "Şube ve bayi bazlı konum hedefleme",
      ],
    },
    {
      h2: "Ölçüm: Mesajdan Mağaza Satışına",
      paragraphs: [
        "Büyük bütçede 'kaç tıklama geldi' yeterli bir cevap değildir. Meta Pixel, Conversions API, Google Etiket Yöneticisi ve GA4 ile mesaj, arama, form ve mümkünse mağazada kapanan satışı reklama bağlamaya çalışırız. Böylece bütçe, en çok satışa dönüşen ürün grubuna ve kanala kayar; en çok mesaj getirene değil.",
        "Aylık yönetici raporunda harcama, mesaj ve arama sayısı, müşteri başına maliyet ve kanal karşılaştırması sade bir dille yer alır.",
      ],
    },
    {
      h2: "Çalışma Düzeni: İlk 30 Gün ve Sonrası",
      paragraphs: [
        "İlk ay sonuçtan çok teşhis ayıdır: mevcut hesap yazılı olarak denetlenir, ölçüm kurulumu kontrol edilir, öncelik sırasıyla bir yol haritası çıkarılır. Sonrasında kampanyalar kademeli olarak yeniden yapılandırılır; çalışan kampanyaya ilk hafta dokunulmaz.",
        "Reklam hesapları, sayfalar ve veriler her zaman sizindir; reklam bütçesi sizin ödeme yönteminizle doğrudan platforma ödenir, bütçenizden komisyon almayız. Standart sözleşme süremiz 3 aydır. Satış sonucunu koşulsuz garanti etmeyiz; şeffaf raporlama, test disiplini ve dürüst iletişimi taahhüt ederiz.",
      ],
    },
    {
      h2: "Çekim Yapmadan da Çalışabiliriz",
      paragraphs: [
        "Ana işimiz reklam yönetimi. Reklam kreatifleri için kendi ürün fotoğraflarınızı, katalog görsellerinizi ve üretim materyalinizi kullanır, gerekirse yapay zeka destekli içerik üretimiyle destekleriz. Showroom veya fabrika çekimi istiyorsanız bu ayrı bir anlaşmayla yapılır; reklam yönetimi için şart değildir.",
      ],
    },
  ],
  faq: [
    {
      q: "Hangi büyüklükteki firmalarla çalışıyorsunuz?",
      a: "Tek mağazadan çok şubeli firmalara, yerel üreticilerden marka ve bayi ağlarına kadar. Büyük bütçeli firmalar için hesap yapısı, ölçüm ve raporlama disiplini daha da önemli hale geliyor ve çalışma düzenimizi ona göre kuruyoruz. Ölçeğiniz için ücretsiz görüşmede netleştiririz.",
    },
    {
      q: "Mevcut ajansımızla çalışıyoruz, ikinci görüş alabilir miyiz?",
      a: "Evet. Ücretsiz reklam hesabı denetimimiz yalnızca görüntüleme yetkisiyle yapılır, şifre istemez ve bağlayıcı değildir. Ölçüm kurulumunu, kampanya yapısını ve harcama verimini yazılı raporlarız.",
    },
    {
      q: "Reklam bütçesini siz mi yönetiyorsunuz, nasıl ödeniyor?",
      a: "Kampanyaları ve bütçe dağılımını biz yönetiriz; bütçe sizin hesabınızdan doğrudan Meta ve Google'a ödenir. Yönetim ücreti ayrıdır ve bütçenizden komisyon almayız.",
    },
    {
      q: "Alitel'e sağladığınız sonuçları bize de garanti eder misiniz?",
      a: "Hayır. Her firmanın ürünü, bölgesi, rekabeti ve satış ekibi farklıdır; hiçbir ajans belirli bir sonucu garanti edemez. Alitel, uzun soluklu ve ölçüm odaklı bir ortaklığın neler getirebileceğine gerçek bir örnektir.",
    },
    {
      q: "Üreticiyiz ve bayi ağımız var, bu sizin işiniz mi?",
      a: "Evet. Bayi bazlı konum hedefleme ve merkezden yönetilen kreatifle çalışabiliriz. Bayi kazanımı ve bayilerin yerel reklamı için bayi sayfamıza bakabilirsiniz.",
    },
    {
      q: "Reklam için çekim yapmak zorunda mıyız?",
      a: "Hayır. Mevcut ürün görsellerinizle ve katalog materyalinizle çalışabiliriz. Çekim isterseniz ayrı bir anlaşmayla yaparız.",
    },
  ],
  related: [
    MAIN,
    { href: "/hizmetler/meta-reklamlari", label: "Meta Reklamları (Genel)" },
    { href: "/hizmetler/google-reklamlari", label: "Google Reklamları (Genel)" },
    { href: "/mobilya-meta-reklamlari", label: "Mobilya Meta Reklamları" },
    { href: "/mobilya-google-reklamlari", label: "Mobilya Google Reklamları" },
    { href: "/mobilya-bayi-reklam-ajansi", label: "Mobilya Bayi Reklam Ajansı" },
    { href: "/reklam-hesabi-denetimi", label: "Ücretsiz Reklam Hesabı Denetimi" },
    CASE,
  ],
  serviceName: "Mobilya Markaları İçin Kurumsal Meta ve Google Reklam Yönetimi",
  areaServed: ["Türkiye"],
  breadcrumbLabel: "Kurumsal Meta & Google Yönetimi",
  waText: "Merhaba, firmamız için kurumsal Meta ve Google reklam yönetimi hakkında görüşmek istiyorum.",
  ctaTitle: "Firmanız İçin Kurumsal Görüşme",
  ctaText:
    "Mevcut Meta ve Google hesaplarınızı ücretsiz inceleyip harcama verimini ve ölçüm kurulumunu yazılı olarak paylaşalım. Bağlayıcı değildir.",
  linkLabel: "Mobilya Markaları İçin Kurumsal Meta & Google Yönetimi",
};

export const CITY_PAGES = [ISTANBUL, INEGOL, KAYSERI, IZMIR];
export const SERVICE_PAGES = [MOBILYA_KURUMSAL, MOBILYA_META, MOBILYA_GOOGLE, MOBILYA_SOSYAL, MOBILYA_WEB, MOBILYA_SEO, MOBILYA_ETICARET, MOBILYA_BAYI];
export const ALL_MOBILYA_PAGES = [...CITY_PAGES, ...SERVICE_PAGES];
