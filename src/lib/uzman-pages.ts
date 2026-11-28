// "Ankara sosyal medya uzmanı / Meta reklam uzmanı / dijital pazarlama uzmanı" gibi KİŞİ odaklı sorgular
// için açıklama sayfaları. Ajans sayfaları ("... ajansı") kurumu anlatır; bu sayfalar işi yapan kişiyi
// (Samet Sağlam) anlatır ve Person şemasına (hasOccupation.mainEntityOfPage) bağlanır.
//
// İçerik kuralı: "Ankara'nın en iyisi" gibi doğrulanamayan üstünlük iddiası YAZILMAZ — hem yanıltıcı
// reklam riski taşır hem de Google / yapay zekâ sistemleri kendi kendini öven metni güvenilir kaynak
// saymaz. Bunun yerine doğrulanabilir olgular (yıl, işletme sayısı, isimli vaka) ve faydalı rehber içerik.

export interface UzmanPage {
  path: string;
  role: string; // "Sosyal Medya Uzmanı"
  title: string; // <title>
  description: string;
  h1Lead: string; // H1'in ilk kısmı
  h1Grad: string; // H1'in gradyanlı kısmı
  answer: string; // ilk paragraf — soruya doğrudan cevap
  does: { t: string; d: string }[];
  steps: { t: string; d: string }[];
  checklist: string[]; // "uzman seçerken neye bakılır"
  faq: { q: string; a: string }[];
  serviceLinks: { l: string; h: string }[];
}

const ORTAK_KANIT = [
  "10 yılı aşkın reklamcılık deneyimi (Siteler'de matbaa ve katalogla başlayıp dijitale geçiş)",
  "200'ün üzerinde işletmeyle çalışma geçmişi",
  "7 yıldır süren Alitel Mobilya iş birliği — Alitel her yıl İstikbal bayileri arasında Türkiye ciro birincisi",
  "İlk görüşme ve strateji toplantılarını doğrudan Samet Sağlam yapar; satış temsilcisi yoktur",
];
export { ORTAK_KANIT };

export const UZMAN_PAGES: UzmanPage[] = [
  {
    path: "/ankara-sosyal-medya-uzmani",
    role: "Sosyal Medya Uzmanı",
    title: "Ankara Sosyal Medya Uzmanı — Samet Sağlam (markaizi)",
    description:
      "Ankara'da sosyal medya uzmanı arıyorsanız: markaizi kurucusu Samet Sağlam; Instagram, Facebook ve TikTok yönetimi, içerik planı ve reklamla birlikte çalışan sosyal medya stratejisi.",
    h1Lead: "Ankara Sosyal Medya Uzmanı:",
    h1Grad: "Samet Sağlam",
    answer:
      "Samet Sağlam, Ankara Siteler merkezli dijital reklam ajansı markaizi'nin kurucusu ve sosyal medya uzmanıdır. İşletmelerin Instagram, Facebook ve TikTok hesaplarını; içerik planı, video senaryosu, paylaşım takvimi ve reklamla birlikte tek bir satış sistemi olarak yönetir. Ölçtüğü şey takipçi sayısı değil; gelen mesaj, nitelikli müşteri ve satıştır.",
    does: [
      { t: "İçerik stratejisi ve plan", d: "Hangi içeriğin hangi amaçla (tanınırlık, güven, satış) paylaşılacağını; işletmenin bütçesine ve üretim kapasitesine göre belirler. Takvim doldurmak için içerik üretilmez." },
      { t: "Video ve Reels senaryosu", d: "İlk üç saniyede dikkat çeken kanca, ürünü ya da hizmeti anlatan akış ve harekete geçiren kapanış. Ekibiniz çekecekse senaryo ve çekim yönlendirmesi verilir." },
      { t: "Hesap ve profil düzeni", d: "Biyografi, öne çıkanlar, bağlantılar, WhatsApp ve konum bilgileri — profili ziyaret eden kişinin üç saniyede ne yaptığınızı anlaması için." },
      { t: "Reklamla birlikte çalışma", d: "Organik içerik ile Meta reklamları ayrı düşünülmez; iyi performans gösteren içerik reklama dönüştürülür, reklamdan gelen mesajlar takip edilir." },
      { t: "Topluluk ve mesaj yönetimi", d: "Yorum ve DM'lere hızlı, satışa yönlendiren cevap akışları; gerektiğinde otomatik mesaj kurulumu." },
      { t: "Aylık rapor", d: "Erişim ve etkileşimin yanında mesaj, müşteri adayı ve (paylaşılırsa) satış verisi; neyin işe yaradığı ve bir sonraki ay ne değişeceği açıkça yazılır." },
    ],
    steps: [
      { t: "Tanışma ve analiz", d: "Mevcut hesaplar, rakipler, hedef müşteri ve satış süreci incelenir. Ücretsiz analizle başlanabilir." },
      { t: "Strateji ve içerik planı", d: "İçerik sütunları, paylaşım sıklığı, video fikirleri ve reklam bütçesi önerisi yazılı olarak sunulur." },
      { t: "Üretim ve yayın", d: "İçerikler üretilir ya da ekibinize senaryo verilir; onayla yayına alınır." },
      { t: "Ölçüm ve iyileştirme", d: "Her ay sonuçlar müşteri panelinden ve raporla paylaşılır; çalışmayan içerik türü bırakılır, çalışan büyütülür." },
    ],
    checklist: [
      "Takipçi ve beğeni yerine mesaj, müşteri adayı ve satışla ölçüm yapıyor mu?",
      "Kendi sektörünüze yakın, isimli ve doğrulanabilir bir referansı var mı?",
      "Reklam hesapları ve sayfalar sizin adınıza mı açılıyor (hesap sahipliği sizde mi)?",
      "Hesabınızı kim yönetecek — görüştüğünüz kişi mi, başka biri mi?",
      "Raporlar ne sıklıkla ve hangi metriklerle paylaşılıyor?",
      "Koşulsuz \"satış garantisi\" veriyorsa dikkat: dürüst bir uzman süreci garanti eder, sonucu değil.",
    ],
    faq: [
      { q: "Ankara'da sosyal medya uzmanı olarak kimlerle çalışıyorsunuz?", a: "Ağırlıklı olarak mobilya mağazaları, üreticileri ve bayileri; bunun yanında kafe ve restoranlar, sağlık ve güzellik işletmeleri, takviye ve e-ticaret markalarıyla çalışılır. Ankara merkezlidir; Türkiye genelindeki işletmelere uzaktan da hizmet verilir." },
      { q: "Sosyal medya uzmanı mı, ajans mı tercih etmeliyim?", a: "Tek kişilik bir uzman genellikle daha ulaşılabilirdir ama çekim, tasarım ve reklam yönetimini aynı anda yürütmekte zorlanabilir. markaizi'de strateji ve ilk görüşmeleri kurucu Samet Sağlam yürütür; üretim ve günlük yönetimde ekip çalışır — böylece hem tek muhatap hem de ekip kapasitesi olur." },
      { q: "Sosyal medya yönetimi ücreti ne kadar?", a: "Fiyatlar sitede yayınlanmaz; içerik sayısı, video üretimi, reklam yönetimi olup olmadığı ve sektöre göre işletmeye özel teklif hazırlanır. Reklam bütçesi doğrudan platforma (Meta) ödenir ve yönetim ücretinden ayrıdır." },
      { q: "Sonuç ne zaman görülür?", a: "Hesap düzeni ve ilk içeriklerin etkisi birkaç hafta içinde görülür; reklamla desteklenen düzenli bir sistemin oturması genellikle ilk üç ayı alır. Standart çalışma süresi bu nedenle üç aydır." },
      { q: "Samet Sağlam'a nasıl ulaşırım?", a: "WhatsApp ve telefon: +90 552 077 27 00, e-posta: markaizicom@gmail.com. Ofis: Zübeyde Hanım Mah. Elif Sok. No:7/106, Sütçü Kemal İş Merkezi, Siteler, Ankara." },
    ],
    serviceLinks: [
      { l: "Sosyal Medya Yönetimi", h: "/hizmetler/sosyal-medya-yonetimi" },
      { l: "İçerik Üretimi", h: "/hizmetler/icerik-uretimi" },
      { l: "Meta Reklamları", h: "/hizmetler/meta-reklamlari" },
      { l: "Mobilya Sosyal Medya Yönetimi", h: "/mobilya-sosyal-medya-yonetimi" },
      { l: "Ankara Kafe & Restoran", h: "/ankara-kafe-restoran-reklam-ajansi" },
    ],
  },
  {
    path: "/ankara-meta-reklam-uzmani",
    role: "Meta Reklam Uzmanı",
    title: "Ankara Meta Reklam Uzmanı — Samet Sağlam (markaizi)",
    description:
      "Ankara'da Meta (Instagram ve Facebook) reklam uzmanı: markaizi kurucusu Samet Sağlam. Kampanya kurgusu, kreatif, Pixel ve Conversions API, mesaj yerine satış odaklı ölçüm.",
    h1Lead: "Ankara Meta Reklam Uzmanı:",
    h1Grad: "Samet Sağlam",
    answer:
      "Samet Sağlam, Ankara Siteler merkezli markaizi'nin kurucusu ve Meta (Instagram ve Facebook) reklam uzmanıdır. Mobilya başta olmak üzere işletmelerin Meta reklamlarını; doğru kampanya hedefi, ölçüm altyapısı (Pixel ve Conversions API), kreatif testi ve satış verisiyle yönetir. Yönettiği reklam bütçesi 10 milyon TL'nin üzerindedir; Alitel Mobilya ile yedi yıldır çalışmaktadır.",
    does: [
      { t: "Kampanya kurgusu", d: "Mesaj, potansiyel müşteri formu, web sitesi satışı ya da mağaza ziyareti — işletmenin gerçek satış yoluna göre doğru hedef ve yapı seçilir." },
      { t: "Kreatif ve test disiplini", d: "Meta'nın yapay zekâ odaklı reklam sisteminde hedeflemeden çok kreatif belirleyicidir. Video ve görsel varyasyonları planlı şekilde test edilir." },
      { t: "Ölçüm altyapısı", d: "Meta Pixel, Conversions API (CAPI), olay eşleştirme ve WhatsApp/telefon dönüşümlerinin ölçülmesi; çerez onayına ve KVKK'ya uygun kurgu." },
      { t: "Bütçe ve ölçekleme", d: "Test, büyüme ve ölçekleme aşamalarına göre bütçe dağılımı; çalışan reklam setleri kontrollü şekilde büyütülür." },
      { t: "Hesap denetimi", d: "Mevcut reklam hesabı inceleme: israf edilen bütçe, yanlış hedef, eksik ölçüm ve kreatif yorgunluğu raporlanır." },
      { t: "Satış verisiyle raporlama", d: "Mesaj başı maliyet yerine nitelikli müşteri ve satış maliyeti; mağazada kapanan satışlar mümkün olduğunca reklama bağlanır." },
    ],
    steps: [
      { t: "Hesap denetimi", d: "Mevcut Meta reklam hesabı ücretsiz incelenir; ilk görüşmede bulgular paylaşılır." },
      { t: "Ölçüm kurulumu", d: "Pixel, Conversions API ve dönüşüm olayları doğru çalışmadan bütçe artırılmaz." },
      { t: "Test dönemi", d: "Farklı kreatif ve teklifler kontrollü bütçeyle denenir; kazananlar belirlenir." },
      { t: "Büyütme", d: "Çalışan kampanyalar ölçeklenir; her ay rapor ve bir sonraki ayın planı paylaşılır." },
    ],
    checklist: [
      "Reklam hesabı ve Business Manager sizin adınıza mı, yetkiler sizde mi?",
      "Pixel ve Conversions API kurulu mu, olaylar doğru mu tetikleniyor?",
      "Rapor \"mesaj\" ve \"tıklama\" ile mi bitiyor, yoksa müşteri ve satışa kadar iniyor mu?",
      "Kreatifleri kim üretiyor, ne sıklıkla yenileniyor?",
      "Reklam bütçesi platforma doğrudan sizin kartınızdan mı ödeniyor?",
      "Sektörünüzde isimli bir başarı örneği gösterebiliyor mu?",
    ],
    faq: [
      { q: "Ankara'da Meta reklam uzmanı olarak hangi sektörlerde deneyiminiz var?", a: "Ana uzmanlık mobilyadır (mağazalar, üreticiler, İstikbal, Doğtaş ve Kelebek bayileri). Bunun yanında kafe ve restoran, sağlık ve güzellik, takviye ve e-ticaret işletmelerinin Meta reklamları yönetilir." },
      { q: "Meta reklamı için aylık ne kadar bütçe gerekir?", a: "Sabit bir rakam yoktur; ürünün fiyatı, satış döngüsü ve hedef bölgeye göre değişir. Sitedeki reklam bütçesi hesaplayıcı ile kabaca bir aralık görebilir, ücretsiz analizde işletmenize özel öneri alabilirsiniz." },
      { q: "Reklamdan mesaj geliyor ama satış olmuyor, neden?", a: "Genellikle sorun reklamın tek başına değil, zincirin bir halkasındadır: yanlış kampanya hedefi, teklifin zayıflığı, mesajlara geç dönüş ya da satış sürecindeki bir kopukluk. Hesap denetiminde bu halkalar tek tek incelenir." },
      { q: "Mevcut ajansımdan hesap devri nasıl olur?", a: "Reklam hesabı ve sayfalar size aitse devir genellikle birkaç gün içinde, veri kaybı olmadan yapılır. Hesap ajansın adınaysa önce sahipliğin size geçmesi gerekir; süreç adım adım anlatılır." },
      { q: "Samet Sağlam'a nasıl ulaşırım?", a: "WhatsApp ve telefon: +90 552 077 27 00, e-posta: markaizicom@gmail.com. Ofis: Siteler, Ankara." },
    ],
    serviceLinks: [
      { l: "Meta Reklamları", h: "/hizmetler/meta-reklamlari" },
      { l: "Reklam Hesabı Denetimi", h: "/reklam-hesabi-denetimi" },
      { l: "Dönüşüm Takibi Kurulumu", h: "/hizmetler/donusum-takibi-kurulumu" },
      { l: "Mobilya Meta Reklamları", h: "/mobilya-meta-reklamlari" },
      { l: "Reklam Bütçesi Hesaplayıcı", h: "/araclar/reklam-butcesi-hesaplayici" },
    ],
  },
  {
    path: "/ankara-dijital-pazarlama-uzmani",
    role: "Dijital Pazarlama Uzmanı",
    title: "Ankara Dijital Pazarlama Uzmanı — Samet Sağlam (markaizi)",
    description:
      "Ankara'da dijital pazarlama uzmanı ve danışmanı: markaizi kurucusu Samet Sağlam. Sosyal medya, Meta ve Google reklamları, web sitesi ve yapay zekâ görünürlüğünü tek stratejide birleştirir.",
    h1Lead: "Ankara Dijital Pazarlama Uzmanı:",
    h1Grad: "Samet Sağlam",
    answer:
      "Samet Sağlam, Ankara Siteler merkezli dijital reklam ajansı markaizi'nin kurucusu ve dijital pazarlama uzmanıdır. Sosyal medya, Meta ve Google reklamları, web sitesi, dönüşüm takibi ve yapay zekâ arama görünürlüğünü ayrı ayrı işler olarak değil; işletmenin satış hedefine bağlı tek bir strateji olarak kurar. Kendi ekibiyle çalışan markalara danışmanlık ve kurumsal eğitim de verir.",
    does: [
      { t: "Dijital pazarlama stratejisi", d: "Hangi kanalın (Instagram, Google, TikTok, web, Haritalar) hangi işi yapacağı, bütçenin nasıl bölüneceği ve başarının nasıl ölçüleceği yazılı bir plana dönüşür." },
      { t: "Reklam yönetimi", d: "Meta, Google ve TikTok reklamlarının kurulumu ve yönetimi; kanallar arası bütçe dağılımı satış verisine göre yapılır." },
      { t: "Danışmanlık", d: "Kendi ekibi olan firmalara uzaktan yönlendirme: paylaşım planı, çalışanların çekeceği video senaryoları, reklam stratejisi ve aylık değerlendirme." },
      { t: "Kurumsal eğitim", d: "Çalışanlara telefonla video çekimi, kanca ve senaryo yazımı, kurgu ve reklam yönetimi eğitimi — yüz yüze veya çevrim içi." },
      { t: "Web ve ölçüm", d: "Hızlı, mobil uyumlu web sitesi; GA4, Google Tag Manager, Meta Pixel ve Conversions API ile uçtan uca ölçüm." },
      { t: "Yapay zekâ görünürlüğü", d: "ChatGPT, Gemini, Perplexity ve Google yapay zekâ özetlerinde işletmenin doğru anlatılması için içerik, yapılandırılmış veri ve marka bahsi çalışması." },
    ],
    steps: [
      { t: "Mevcut durum analizi", d: "Hesaplar, web sitesi, reklamlar ve rakipler incelenir; en büyük kayıp noktası belirlenir." },
      { t: "Strateji", d: "Kanal, bütçe ve içerik planı; 90 günlük hedeflerle birlikte yazılı olarak sunulur." },
      { t: "Uygulama ya da danışmanlık", d: "İşi markaizi ekibi yapar ya da sizin ekibiniz yapar, Samet Sağlam yönlendirir." },
      { t: "Ölçüm", d: "Aylık rapor, müşteri paneli ve düzenli strateji toplantısı." },
    ],
    checklist: [
      "Tek bir kanalı değil, işletmenizin bütün satış yolunu görebiliyor mu?",
      "Önerdiği bütçe ve kanal dağılımının gerekçesini açıklayabiliyor mu?",
      "Ölçüm altyapısı (GA4, Pixel, dönüşüm olayları) kurmadan bütçe artırmayı mı öneriyor?",
      "Ekibinizi eğitip bağımsızlaştırmaya açık mı, yoksa sizi kendine bağımlı mı bırakıyor?",
      "İsimli ve doğrulanabilir referansları var mı?",
    ],
    faq: [
      { q: "Dijital pazarlama uzmanı ile reklam ajansı arasındaki fark nedir?", a: "Ajans genellikle uygulamayı (içerik, reklam) üstlenir; dijital pazarlama uzmanı ise kanalların hangisinin neden kullanılacağına karar veren stratejiyi kurar. markaizi'de ikisi birlikte sunulur: strateji Samet Sağlam'dan, uygulama ekipten." },
      { q: "Sadece danışmanlık alabilir miyim?", a: "Evet. Kendi sosyal medya ya da reklam ekibi olan firmalara Türkiye genelinde uzaktan danışmanlık verilir; plan, senaryo ve reklam stratejisi sağlanır, uygulamayı sizin ekibiniz yapar." },
      { q: "Ankara dışındaki işletmelerle çalışıyor musunuz?", a: "Evet. Merkez Ankara Siteler'dir; İstanbul, İzmir, Kayseri ve İnegöl başta olmak üzere Türkiye genelindeki işletmelerle uzaktan çalışılır. Video çekimi gereken işlerde yerinde çekim planlanır." },
      { q: "Ücretler nasıl belirleniyor?", a: "Fiyatlar yayınlanmaz; kapsam, kanal sayısı ve üretim ihtiyacına göre işletmeye özel teklif hazırlanır. Reklam bütçeleri her zaman doğrudan platforma ödenir." },
      { q: "Samet Sağlam'a nasıl ulaşırım?", a: "WhatsApp ve telefon: +90 552 077 27 00, e-posta: markaizicom@gmail.com. Ofis: Siteler, Ankara." },
    ],
    serviceLinks: [
      { l: "Dijital Pazarlama Danışmanlığı", h: "/hizmetler/dijital-pazarlama-danismanligi" },
      { l: "Kurumsal Dijital Pazarlama Eğitimi", h: "/hizmetler/dijital-pazarlama-egitimi" },
      { l: "Google Reklamları", h: "/hizmetler/google-reklamlari" },
      { l: "Yapay Zekâ Arama Görünürlüğü", h: "/hizmetler/yapay-zeka-arama-gorunurlugu" },
      { l: "Web Tasarım", h: "/hizmetler/web-tasarim-hosting" },
    ],
  },
];

export function getUzmanPage(path: string): UzmanPage {
  const p = UZMAN_PAGES.find((x) => x.path === path);
  if (!p) throw new Error(`Uzman sayfası yok: ${path}`);
  return p;
}
