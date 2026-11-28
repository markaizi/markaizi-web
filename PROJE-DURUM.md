# PROJE DURUM — markaizi.com.tr

Son güncelleme: 26 Kasım 2026

Bu dosya projenin güncel durumunu, alınmış kararları ve bekleyen işleri özetler.
Kod ayrıntıları için kaynak dosyalara, veritabanı için `prisma/schema.prisma`'ya bakın.

---

## 1. Genel Bakış

| | |
|---|---|
| Canlı site | https://markaizi.com.tr |
| Kaynak | GitHub `markaizi/markaizi-web`, `main` dalı |
| Deploy | `git push origin main` → Vercel otomatik deploy |
| Framework | Next.js 16.3.x (App Router), React 19, TypeScript |
| Stil | Tailwind CSS v4 + `src/app/globals.css` değişkenleri |
| Veritabanı | Neon Postgres + Prisma 6 |
| Kimlik doğrulama | jose JWT, httpOnly cookie `mkz_session` |
| E-posta | Gmail SMTP (nodemailer) |

Site iki parçadan oluşur:
1. **Kamuya açık site** — ajansın tanıtımı, SEO ve yapay zeka görünürlüğü (60 sayfa).
2. **Müşteri / ajans paneli** — `/musteri/**`, admin + çalışan + müşteri rolleriyle iş takip platformu.

---

## 2. Kamuya Açık Site — Sayfa Envanteri

Sitemap'te 84 URL var (30 Eki 2026). Yeni sabit sayfalar `llms.txt`'de de listeli (kontrol: build sonrası `/llms.txt`).

### Ana sayfa (`/`)
Hero → Ücretsiz Analiz barı → Hizmetler (9 kart, 3×3) → **Sektöre Özel Uzmanlık** (kafe & restoran,
mobilya, sağlık, doğal ürün) → **Nasıl Çalışıyoruz** ("Reklam tek başına satış yapmaz" + son video) →
Hakkımızda (kurucu kartı) → Portföy (sektör etiketleri linkli) → İletişim.

### Hizmet sayfaları (`/hizmetler/*`) — `ServicePageTemplate`
Sosyal Medya Yönetimi, Meta Reklamları, Google Reklamları, TikTok Reklamları, Yapay Zeka & Otomasyon,
Web Tasarım & Hosting (+ `/teklif` formu), Dijital Pazarlama Danışmanlığı, Kurumsal Dijital Pazarlama
Eğitimi, Video Çekimi & Drone, **Dönüşüm Takibi Kurulumu** (`/hizmetler/donusum-takibi-kurulumu` —
Meta Pixel, CAPI, GTM, mağaza satışı eşleştirme), **Yapay Zeka Arama Görünürlüğü** (`/hizmetler/yapay-zeka-arama-gorunurlugu`
— GEO + ChatGPT reklamları).
- Çoğunda "Yaklaşımımız" bölümü (YouTube rehber videosundan uyarlanmış) + video kartı + SSS.
- `/hizmetler/icerik-uretimi` → Sosyal Medya Yönetimi'ne kalıcı yönlendirme (bilerek sitemap dışında).

### Mobilya sektörü (ana uzmanlık)
- `/mobilya-reklam-ajansi` — ana sayfa (85 bin TL senaryosu, vaka, hizmet ve şehir linkleri)
- Hizmet: `/mobilya-meta-reklamlari`, `/mobilya-google-reklamlari`, `/mobilya-sosyal-medya-yonetimi`,
  `/mobilya-web-sitesi`, `/mobilya-seo`, `/mobilya-e-ticaret-danismanligi`,
  `/mobilya-bayi-reklam-ajansi` (İstikbal/Bellona/Doğtaş/Kelebek bayileri; "resmi ajansı değiliz" notu SSS'te)
- Bölge: `/istanbul-`, `/inegol-`, `/kayseri-`, `/izmir-mobilya-reklam-ajansi`
- Vaka: `/vaka-calismalari/alitel-mobilya` — 7 yıl, her yıl İstikbal bayileri arasında Türkiye ciro
  birinciliği, 10M TL+ yönetilen reklam bütçesi, ana kanal Google reklamları
- İçerik kaynağı: `src/lib/mobilya-pages.ts`, şablon: `src/components/MobilyaLanding.tsx`

### Kafe & Restoran (Ankara)
- `/ankara-kafe-restoran-reklam-ajansi` — ana sayfa, 25 ilçenin tamamı listeli
- İlçe sayfaları: Çankaya, Gölbaşı, Yenimahalle, Etimesgut, Keçiören, Altındağ, Beypazarı
  (`/<ilce>-kafe-restoran-reklam-ajansi`)
- İçerik kaynağı: `src/lib/kafe-pages.ts` (aynı `MobilyaLanding` şablonu, `parent` alanıyla)

### Diğer sektör sayfaları
`/saglik-klinik-reklam-ajansi`, `/dogal-urun-takviye-reklam-ajansi` (ikisine 30 Eki 2026'da mevzuat bölümü eklendi:
12 Kasım 2025 Sağlıkta Tanıtım Yönetmeliği ve 1 Ağustos 2026 Ticari Reklam Yönetmeliği değişiklikleri).
Yeni (30 Eki 2026, `src/lib/sektor-pages.ts`, `MobilyaLanding` şablonu): `/guzellik-merkezi-reklam-ajansi`,
`/e-ticaret-reklam-ajansi`, `/getat-merkezi-dijital-pazarlama`. Sektör sayfalarının altında ortak
"Diğer Sektörler" bloğu: `src/components/SektorLinkleri.tsx` (yeni sektör eklenince listeye ekle).

### Büyük firmalar için Meta & Google (30 Eki 2026)
Hedef: büyük bütçeli firmalara Meta ve Google yönetimi, özellikle mobilya. Çekim ikinci planda.
- Yeni sayfa: `/mobilya-kurumsal-meta-google-reklam-yonetimi` (`mobilya-pages.ts` → `MOBILYA_KURUMSAL`)
- `src/components/KurumsalReklam.tsx`: "Büyük Firmalar İçin" bölümü; `/hizmetler/meta-reklamlari`,
  `/hizmetler/google-reklamlari` (ServicePageTemplate `kurumsal` prop) ve mobilya ana sayfasında
- `src/components/HizmetBolgesi.tsx`: sosyal medya/Meta/Google sayfalarında Ankara hizmet bölgesi + sektör linkleri
- Yalnızca teyitli iddialar kullanıldı: 7 yıl Alitel, 10 milyon TL+ bütçe, her yıl İstikbal bayileri arasında
  Türkiye ciro birinciliği, 200+ işletme. Garanti yok.

### YouTube (`/videolar`)
- Liste + detay (`/videolar/[slug]`): video (tıklanınca yüklenen oynatıcı), kısa özet, içindekiler,
  tam metin, SSS, ilgili sayfalar.
- İlk video yayında (3 Kas 2026): `isletmeler-icin-dijital-pazarlama-ve-reklam-rehberi`, YouTube ID `_kt_IL7GQio`, kanal
  https://www.youtube.com/@Markaizi (YouTube adı "Marka İzi"). Kapak görseli: `public/videolar/<slug>.webp`
  (`VideoPost.cover`; yoksa YouTube küçük resmi kullanılır). Süre: 30:17 (`PT30M17S`).
- Veri: `src/lib/video-data.ts`, metin: `src/content/videolar/<slug>.txt`,
  ayrıştırıcı: `src/lib/video-transcript.ts`.
- Navbar'da kırmızı YouTube butonu (masaüstü, mobil başlık, mobil menü).

### Kurucu (`/samet-saglam`)
ProfilePage + Person şeması; Organization şemalarında `founder`, video sayfalarında yazar olarak bağlı.
Veri: `src/lib/founder.ts` (kişisel hesaplar `sameAs` listesine eklenecek).
Uzman sayfaları (v4.2.0): `/ankara-sosyal-medya-uzmani`, `/ankara-meta-reklam-uzmani`, `/ankara-dijital-pazarlama-uzmani`
(`src/lib/uzman-pages.ts`, `UzmanLanding`). Site dışı plan: `docs/kisisel-marka-gorunurluk-plani.md`.

### Vaka çalışmaları (`/vaka-calismalari`)
Veri: `src/lib/vaka-data.ts`. Yayında: Alitel (kendi sayfası), Ankara Doğtaş bayisi, Ankara Kelebek bayisi (1 yıl; Meta + sosyal medya + çekim; isimsiz, rakamsız).
IndexNow: `npm run indexnow` (deploy sonrası).

### Blog (`/blog`) — 28 yazı
Genel: Instagram algoritması, Google Ads bütçe, Meta ROAS, TikTok, yapay zeka içerik, Core Web Vitals.
Mobilya: reklam nasıl verilir, Instagram, Siteler'de müşteri çekme, yerel SEO, Ankara sosyal medya büyüme,
Ankara mobilya ajansı nasıl seçilir.
Reklam stratejisi: reklam neden satış getirmiyor, reklam bütçesi nasıl belirlenir.
Kafe & restoran: kafe açılışı ilk 90 gün, Google Haritalar rehberi.
Ölçümleme / yapay zeka / ajans (1 Eki 2026): Meta Pixel & Conversions API rehberi, ChatGPT reklamları Türkiye
rehberi, yapay zeka işletme önerirken neye bakar, ajans değiştirirken hesap devri. Bütçe ve ROAS yazılarına
rakamlı bölümler eklendi (dateModified 1 Eki).
Veri: `src/lib/blog-data.ts` (opsiyonel `dateModifiedISO`, `faq`, `videoSlug`; bölümlerde opsiyonel `link`).
Mevzuat (30 Eki 2026, kategori "Mevzuat"): sağlıkta tanıtım yönetmeliği, takviye reklam kuralları, influencer
reklam etiketi, e-ticarette indirim/yorum/yapay zeka kuralları. Ayrıca: güzellik merkezi Google Haritalar+Instagram,
restoranlar için Google Ads, mobilya üreticileri ihracat, büyük mobilya firmalarında Meta/Google bütçe dağılımı.
Yazar şeması: kurucu (Person, `/samet-saglam`); yazı sonunda yazar kutusu.

### Diğer
`/sss` (Ajansla Çalışmak, Ajans Değiştirmek & Hesap Devri, Ölçüm & Yapay Zeka kategorileri),
`/ucretsiz-analiz` (İlk Görüşme bölümü + denetim yönlendirmesi), `/reklam-hesabi-denetimi` (ücretsiz Meta/Google
hesap denetimi; aynı form `variant="reklam"`, panelde "Reklam Hesabı Denetimi" etiketiyle düşer),
`/araclar/reklam-butcesi-hesaplayici` (bütçe/ROAS/başabaş hesaplayıcı, tamamen tarayıcıda), `/cv` (kariyer),
KVKK / gizlilik / çerez / kullanım şartları. Ana sayfa iletişim formunda sektör alanı var.

### Rakip takibi
N-Kreatif Lab (nkreatif.com.tr) — Ankara, mobilya nişinde doğrudan rakip (1 Eki 2026 analizi). Onların
güçlü yanlarına karşılık eklenenler: reklam hesabı denetimi, Pixel/CAPI hizmeti, GEO + ChatGPT reklamları,
bayi sayfası, hesaplayıcı, ajans değiştirme SSS'leri. Ayda bir sitemap'lerine bakılabilir.

---

## 3. SEO ve Yapay Zeka Görünürlüğü Altyapısı

- **`sitemap.xml`** — `src/app/sitemap.ts`; blog, video, mobilya ve kafe sayfaları veriden otomatik.
  Sabit sayfalar `SITE_UPDATED` tarihini kullanır.
- **`llms.txt`** — `src/app/llms.txt/route.ts` (statik dosya değil, build'de veriden üretilir).
  Yeni blog/video/mobilya/kafe sayfası otomatik girer; yeni **sabit** hizmet/sektör sayfası eklenirse
  dosyadaki `HIZMETLER` / `SEKTORLER` listesine elle eklenmeli.
- **Şemalar** — WebSite + Organization (founder, sameAs), ProfessionalService (areaServed Türkiye +
  Ankara ilçeleri, OfferCatalog), Service, FAQPage, BreadcrumbList, BlogPosting, Article, ProfilePage,
  CollectionPage; video ID girilince VideoObject.
- **Video kartı** — `src/components/VideoCallout.tsx`; video metninin tamamı yalnızca video sayfasında,
  diğer sayfalar fikri kendi cümleleriyle anlatıp buraya bağlanır.
- **Ölçüm** — `docs/ai-gorunurluk-olcum.md`: ayda bir ChatGPT / Gemini / Perplexity / Google'da
  12 sorgu, sonuç tablosu.

### İçerik kuralları (alınmış kararlar)
- **Fiyat yok:** Sitenin hiçbir yerinde markaizi'nin kendi ücreti/paket fiyatı yazılmaz (2 Ağu 2026).
  `/fiyatlar` ve eski paket satışı kaldırıldı. PayTR yalnızca **ödeme linki** olarak geri geldi
  (29 Eyl 2026): tutar sadece linki alan kişiye görünür, sayfa arama motorlarına kapalı.
- **Reklam bütçesi tavsiyeleri:** TikTok sayfasındaki sabit rakam, videodaki "önce aşama belirlenir"
  yaklaşımıyla değiştirildi. SSS'teki Meta (100-200 ₺) / Google (150-300 ₺) rakamları Samet'in isteğiyle
  duruyor.
- **Kopya içerik yok:** Şehir/ilçe sayfaları yalnızca o yere özgü farklı bir hikâye varsa açılır;
  25 ilçenin hepsine sayfa açılmadı.
- **Başlıklar:** Ana sayfa başlığı ve H1'lere dokunulmuyor (mevcut sıralamaların kaynağı).
- **Satış garantisi verilmez** — sayfalarda süreç taahhüdü (şeffaf rapor, test disiplini) anlatılır.
- Samet, sitedeki iddiaların (Alitel, 200+ işletme, 3,2× ROAS, −%38, çekime gelme, drone/SHGM,
  manken, komisyon almama, matbaa ile başlangıç hikâyesi) doğru olduğunu teyit etti (27 Eyl 2026).

---

## 4. PayTR Ödeme Linkleri (29 Eyl 2026)

Admin, panelden tutar + açıklama (+ opsiyonel firma) ile link oluşturur, linki WhatsApp'tan gönderir;
alıcı `/odeme/<kod>` sayfasında bilgilerini girip PayTR iFrame ile kartla öder. Taksit açık.

- Admin ekranı: `/musteri/admin/odeme-linkleri` (link oluştur, kopyala, WhatsApp, önizle, iptal)
- Ödeme sayfası: `src/app/odeme/[code]/` — noindex, `robots.txt`'de kapalı
- Token (1. adım): `POST /api/odeme/[code]` → `src/lib/paytr.ts` `fetchIframeToken`
- Bildirim URL (2. adım): `POST /api/paytr/callback` — hash doğrulaması, tekrar eden bildirimde
  yalnızca ilki işlenir, yanıt düz metin `OK`
- Başarılı ödemede: link "Ödendi", **Ekonomi'ye GELİR kaydı** (test modunda yazılmaz), admin'e e-posta
- Veritabanı: `PaymentLink`, `PaymentAttempt` (migration `20260929120000_paytr_payment_links`)
- CSP: `frame-src` ve `script-src`'ye `https://www.paytr.com` eklendi

**Canlıya almak için (Samet):**
1. Vercel → Environment Variables: `PAYTR_MERCHANT_ID`, `PAYTR_MERCHANT_KEY`, `PAYTR_MERCHANT_SALT`,
   ilk denemeler için `PAYTR_TEST_MODE=1`. Sonra redeploy.
2. PayTR Mağaza Paneli → Destek & Kurulum → Ayarlar → **Bildirim URL**:
   `https://markaizi.com.tr/api/paytr/callback`
3. Test ödemesi başarılı olunca `PAYTR_TEST_MODE`'u kaldırıp redeploy.
4. ✅ Test ödemesi başarılı (29 Eyl 2026), `PAYTR_TEST_MODE` kaldırıldı; PayTR canlı mod onayı bekleniyor.

**Kısıtlı erişim (PayTR inceleme hesabı):** Çalışan yetkisi "Ödeme Linklerini Yönetme"
(`User.adminCanManagePaymentLinks`). Bu yetkili çalışan yalnızca Ödeme Linkleri ekranına girer, sadece
kendi linklerini görür/iptal eder, firma listesi görmez. İnceleme hesabında **İş Akışına Erişim kapatılmalı**
(yeni çalışanlarda varsayılan açık ve tüm kartları gösteriyor), firma ataması yapılmamalı.
Guard: `src/lib/paymentLinkGuard.ts`.

**Yasal sayfalar (29 Eyl 2026):** `/mesafeli-satis-sozlesmesi`, `/on-bilgilendirme-formu`,
`/iptal-ve-iade-kosullari`. Satıcı bilgisi tek kaynaktan: `src/lib/company.ts` (Sevim Sağlam — şahıs
işletmesi, Sincan VD). Vergi no (TCKN ile aynı) bilerek herkese açık sayfalarda gösterilmiyor.
İade politikası: hizmete başlanmadan iptalde tam iade; başladıktan sonra ödenen dönem iade edilmez.
Tutarlar KDV dahil. Ödeme sayfasında sözleşme onay kutusu zorunlu (sunucuda da kontrol ediliyor).
KVKK/gizlilik/kullanım şartları PayTR'yi kapsayacak şekilde güncellendi; footer'da tam adres ve yasal linkler.

---

## 5. Müşteri / Ajans Paneli (`/musteri/**`)

### Roller
| Rol | Erişim |
|---|---|
| `ADMIN` | Her şey |
| `EMPLOYEE` | Atandığı firmalar + yetkisine göre ek ekranlar (iş akışı, ekonomi görüntüleme vb.) |
| `CLIENT` | Kendi firmasının paneli |

### Admin ekranları
Firmalar (`/admin/[slug]`), yeni firma, çalışanlar (liste/detay, yetkiler), İş Akışı (kanban),
takvim, ödemeler/faturalar, istekler, gelen talepler (form başvuruları, CV tutarlılık uyarıları dahil),
çalışan mesajları, **Finans** (`/admin/finans`, v3.5.0: eski Ekonomi + Ödemeler + Kasa — tek kaynak Kasa; müşteri ödemeleri
`src/lib/clientPayments.ts`, aylık alacaklar otomatik), profil,
**Ajanda** (`/admin/ajanda`: ziyaret planı liste/ay, 14 gün takibi, işler, notlar/hafıza), **Çöp Kutusu** (`/admin/cop-kutusu`).
Kasa, Finans'ın "Genel Durum" sekmesidir. Yazma mantığı `src/lib/agenda.ts`, Kasa formülleri `src/lib/kasaCalc.ts`.
**Yatırım** (v3.16.0) aynı sekmede ayrı bir kutudur: `KasaEntry` + `category: "yatirim"`; gider sayılmaz, "Kasadan düş" işaretliyse (ODENDI) nakitten düşer.
**Kart / ek hesap limiti** (v3.17.0): `KasaEntry.creditLimit`; kalan limit = limit − borç (`cardLimit`). Kart ekleme `createDebtCard`, limit `setCardLimit`.
Asistan (`/api/agent`) kart ekler, limit değiştirir, yatırım ekler / günceller; hepsi işlem kaydına düşer.
**Altın (gram) borcu** (v3.18.0): `GoldDebt` + `GoldDebtPayment`, `src/lib/gold.ts`. Gram olarak izlenir, TL borç toplamına girmez.
Otomatik kural: eşleşen gider ödenince payı güncel gram altın kuruyla grama çevrilip düşülür (kur alınamazsa "kur bekliyor").

### Çalışan ekranları
Dashboard, firmalarım, iş akışı, ödemelerim (salt okunur, Finans'tan), takvim, profil. (v3.6.0: iş kaydı / ücret girişi kaldırıldı.)

### Müşteri ekranı
Firma paneli (içerik takvimi, faturalar, raporlar, bildirimler, istekler, **Ziyaret & İşler**), profil.
Müşteri yalnızca "müşteri görsün" işaretli ziyaret/işleri görür; admin açıklamaları ve notlar hiç gönderilmez.

### Öne çıkan özellikler
- Trello tarzı iş akışı; kart → iş kaydı ve içerik takvimi otomasyonu
- Tekrarlayan faturalar, vade durumuna göre otomatik durum (Günü gelmedi / Bekliyor / Gecikmede)
- Müşteri bildirimleri (önem derecesi, popup, yanıt), çalışan bildirimleri
- Aylık reklam raporları, PDF iş kaydı raporu
- PWA desteği
- **Tema:** KOYU (varsayılan) / AYDINLIK (iOS tarzı) — her kullanıcı Profilim'den seçer,
  `User.panelTheme` alanında tutulur
- **Bakım modu:** `src/app/api/musteri/auth/login/route.ts` içinde `MAINTENANCE_MODE` (şu an `false`)

### Veritabanı modelleri
User, PasswordResetToken, Client, Assignment, ContentItem, Update, Invoice, Note, NoteRead,
WorkflowColumn, WorkflowCard, AdReport, ClientNotification, WorkLog, Transaction, RecurringExpense,
PayrollPayment, Submission, StaffNotification, StaffFeedback, PaymentLink, PaymentAttempt.
**Ajanda + Kasa (v3.3.0, Mİ Asistan'dan taşınıyor):** AgendaEvent, AgendaTask, AgendaNote, KasaEntry,
KasaCardTransaction + Client ziyaret alanları. **v3.18.0:** GoldDebt, GoldDebtPayment. Kasa yalnızca ADMIN'e açık, ajans Ekonomi'sinden ayrı.
Tek seferlik veri scriptleri `scripts/ozel/` altında (git dışı). Ayrıntı: `prisma/schema.prisma`.

---

## 6. Nasıl Yapılır

**Yeni blog yazısı:** `src/lib/blog-data.ts`'e kayıt ekle. Sitemap ve llms.txt otomatik güncellenir.
Kategori "Mobilya Sektörü" ise mobilya sayfasına, `CATEGORY_SERVICE`'teki kategorilerde ilgili hizmet
sayfasına otomatik link çıkar. Konuyla ilgili video varsa `videoSlug` ekle.

**Yeni YouTube videosu:**
1. Metni `src/content/videolar/<slug>.txt` olarak kaydet (bölümler `⸻` ile, başlıklar BÜYÜK HARFLE).
2. `src/lib/video-data.ts`'teki `VIDEOS` listesinin **en başına** kayıt ekle (özet, SSS, ilgili linkler).
3. Video yüklenince `youtubeId` (ve biliniyorsa `durationISO`) alanını doldur.
`YOUTUBE_CHANNEL_URL` dolu (Abone Ol butonları ve sameAs otomatik).

**Yeni mobilya bölge/hizmet sayfası:** `src/lib/mobilya-pages.ts`'e içerik + `src/app/<yol>/page.tsx`.
**Yeni kafe ilçe sayfası:** `src/lib/kafe-pages.ts`'e `district(...)` kaydı + `KAFE_DISTRICT_PAGES`'e ekle
+ route dosyası. Yalnızca ilçeye özgü farklı bir hikâye varsa.

**Veritabanı migration:** `prisma migrate dev` etkileşimsiz ortamda çalışmıyor. Migration klasörünü
`prisma/migrations/<zaman>_<ad>/migration.sql` olarak elle yaz, sonra:

> ⚠️ **ASLA** canlı veritabanı adresini `--shadow-database-url`'e ya da `migrate dev`, `migrate reset`,
> `db push --force-reset` gibi sıfırlayabilen komutlara verme. 29 Eyl 2026'da bu hata canlı veriyi sildi,
> Neon point-in-time restore ile geri getirildi. Önce salt okunur `migrate status`, sonra `migrate deploy`.

```bash
npx dotenv -e .env.local -- prisma migrate deploy
npx prisma generate
```

---

## 7. Bekleyenler

### Samet'in yapması gerekenler
- [ ] **Denetim (25 Kas 2026) sonrası:** repoyu GitHub'da özel yapmak (`musteri-data/` geçmişte duruyor); DNS'e SPF + DMARC
      (`v=spf1 -all` / `v=DMARC1; p=reject` ya da kurumsal posta açılırsa sağlayıcının kayıtları); kurumsal e-posta
      (info@markaizi.com.tr); Google İşletme Profili iğne koordinatını `src/app/page.tsx` `geo` alanına yazdırmak;
      LinkedIn şirket + kişisel profil, Facebook sayfası, GBP kalıcı adresi → `SAME_AS` / `FOUNDER.sameAs`;
      Armut, Clutch, Sortlist, Semrush Agency Partners profilleri; GA4 ve Meta Events Manager'da `generate_lead`/`Lead`
      olayını dönüşüm olarak işaretlemek (Google Ads'e aktarmak); KVKK/çerez metinlerinin avukat teyidi.
- [ ] İlk videonun gerçek yayın tarihini iletmek (şimdilik 3 Kas 2026 varsayıldı)
- [ ] YouTube açıklamasına bölüm zaman damgaları eklemek (sitedeki içindekiler videoya bağlanabilir)
- [ ] Kişi sayfası için fotoğraf; LinkedIn ve kişisel sosyal hesap linkleri (`FOUNDER.sameAs`)
- [ ] Hesap biyografilerinde `markaizi.com.tr/samet-saglam` linki
- [ ] Search Console'da yeni sayfaları "Dizine eklenmesini iste" ile göndermek
      (kafe & restoran, mobilya hizmet/şehir, Alitel vaka, danışmanlık/eğitim/video, /samet-saglam)
- [ ] Google İşletme Profili: hizmet bölgelerine Ankara ilçelerini eklemek, yorum sayısını artırmak
- [ ] Kafe/restoran vaka çalışması için isimli bir örnek (varsa)
- [ ] Sektör sitelerinde (ör. Mobilya Haber) Alitel başarısını anlatan haber/yazı
- [ ] Ayda bir `docs/ai-gorunurluk-olcum.md` ölçümü
- [ ] PayTR ortam değişkenleri + Bildirim URL + test ödemesi (bkz. bölüm 4)
- [ ] Search Console'a 1 Eki sayfalarını göndermek: /reklam-hesabi-denetimi, /araclar/reklam-butcesi-hesaplayici,
      /hizmetler/donusum-takibi-kurulumu, /hizmetler/yapay-zeka-arama-gorunurlugu, /mobilya-bayi-reklam-ajansi, 4 yeni blog
- [ ] İsimli ve rakamlı yeni mobilya vakaları (ROAS / müşteri başına maliyet / süre) — rakiplerin en güçlü kozu
- [ ] ChatGPT reklam hizmetini gerçekten sunmak istiyor musun? (GEO sayfasında anlatılıyor; istemezsen kaldırılır)

### 30 Ekim 2026 rakip analizi sonrası bekleyenler
Plan ve kaynaklar: `docs/rakip-analizi-2026-10.md`.
- [ ] **Hukuki teyit:** Sağlık sayfasındaki mevzuat anlatımı ve "sponsorlu tanıtım genel olarak yasak" bilgisi
      hukuk kaynaklarının özetine dayanıyor; resmî metinden (RG 12.11.2025, 33075) ve bir avukattan teyit edilmeli.
      GETAT sayfası da aynı şekilde. Gerekirse sağlık sayfasındaki "Meta Kampanyaları" vaadi daha da daraltılır.
- [ ] Search Console'a yeni sayfaları kademeli göndermek (önce 2-3 sayfa, kontrol, sonra kalanı): guzellik, e-ticaret,
      getat, mobilya-kurumsal, 8 yeni blog.
- [ ] Site dışı (yapılmadı, Samet istemedi/sonraya): Armut + dizin profilleri, yerel basın, partner rozetleri, GİP.
- [ ] Mobilya sayfalarındaki "showroom çekimi" anlatımı SEO için bozulmadı; çekimden uzaklaşma kararı netleşirse
      meta açıklamaları ve hizmet kartları gözden geçirilebilir.
- [ ] Rakamlı/isimli yeni vakalar (mobilya, kafe, klinik) hâlâ en güçlü eksik.

### Teknik
- [ ] `npm audit` (25 Kas 2026, v3.15.0 sonrası): kritik 0; 4 "yüksek" yalnızca Prisma CLI zincirinde
      (`deepmerge-ts`, `effect`); düzeltmesi Prisma 7'ye geçiş gerektiriyor.
- [ ] Form hız sınırı bellek içi (Vercel'de örnek başına). Kalıcı sınır için küçük bir DB tablosu + migration (Samet onayı).
- [ ] Panel için iki adımlı doğrulama (ADMIN) — tasarım kararı bekliyor.
- [ ] Büyük sürüm geçişleri (Prisma 7, TypeScript 7, ESLint 10) yapılmadı.
- [ ] İki `<option>` öğesinde sabit `#0f0f14` arka plan (aydınlık temada açılır menü rengi).

---

## 8. Deploy ve Ortam Değişkenleri

| Değişken | Açıklama |
|---|---|
| `DATABASE_URL` | Neon pooled bağlantı (uygulama) |
| `DIRECT_URL` | Neon direct bağlantı (migration, lokal) |
| `AUTH_SECRET` | JWT imzalama anahtarı |
| `GMAIL_USER` / `GMAIL_APP_PASSWORD` | Form ve bildirim e-postaları |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Google Analytics (çerez onayından sonra) |
| `NEXT_PUBLIC_META_PIXEL_ID` | Meta Pixel (çerez onayından sonra) |
| `PAYTR_MERCHANT_ID` / `PAYTR_MERCHANT_KEY` / `PAYTR_MERCHANT_SALT` | PayTR mağaza bilgileri |
| `PAYTR_TEST_MODE` | `1` ise test modu (gerçek çekim yok, Ekonomi'ye yazılmaz) |

---

## 9. Değişiklik Geçmişi (Özet)

- **26 Kasım 2026** — v4.0.0: tam sürüm (Samet'in kararı); sürüm admin panelinin altında gösteriliyor (`PanelVersion`, tek kaynak `package.json`).
- **26 Kasım 2026** — v3.18.0: altın (gram) cinsinden borç, ödeme defteri, gidere bağlı otomatik düşme kuralı, asistanda altın borcu işlemleri (migration uygulandı).
- **26 Kasım 2026** — v3.17.0: kart / ek hesap limitleri (`creditLimit`, migration uygulandı), kart ekleme formu, asistanda kart + limit + yatırım işlemleri.
- **26 Kasım 2026** — v3.16.0: Finans → Genel Durum'a Yatırım bölümü (şema değişmeden, `category: "yatirim"`; gider sayılmaz).
- **25 Kasım 2026** — v3.15.0: kapsamlı denetim düzeltmeleri (güvenlik yamaları, `musteri-data/` repodan çıkarıldı, www/vercel.app,
  OG ve meta açıklamaları, şema konumu, dönüşüm olayları + izin modu, KVKK notları, bot koruması, mobil CTA, erişilebilirlik,
  lint 0 hata, CI). Rapor yerelde `docs/ozel/DENETIM-2026-11-25.md`.

- **Temmuz 2026** — Mobilya SEO paketi (iniş sayfası + 4 blog), site denetimi.
- **Ağustos 2026** — Panel: Trello tarzı iş akışı, çalışan iş kayıtları ve ödemeleri, ekonomi modülü,
  PWA, tekrarlayan faturalar, müşteri bildirimleri, raporlar, granüler çalışan yetkileri.
  Site: fiyatların ve ödeme altyapısının kaldırılması, ücretsiz analiz sayfası, sağlık ve doğal ürün
  sektör sayfaları, CV formunda 13 beceri kaydırıcısı, Next.js 16.3, şema altyapısı, tasarım denetimi.
- **6 Eylül 2026** — Ekonomi geliştirmeleri, panel aydınlık teması, Ankara mobilya blog yazısı.
- **26 Eylül 2026** — Ajans seçimi blog yazısı, rakip analizi sonrası mobilya şehir/hizmet sayfaları ve
  Alitel vaka çalışması, Türkiye geneli sinyalleri, güvenlik güncellemeleri (Next 16.3.6),
  CV tutarlılık uyarısı, danışmanlık/eğitim/video-drone hizmetleri, YouTube bölümü ve ilk video,
  videodan beslenen içerikler (ana sayfa, hizmetler, mobilya, SSS, ücretsiz analiz, 2 blog),
  otomatik llms.txt, kurucu sayfası.
- **27 Eylül 2026** — Ankara kafe & restoran sayfaları (ana + 7 ilçe + 2 blog), ana sayfaya
  "Sektöre Özel Uzmanlık" bölümü, sitemap/llms.txt tam tutarlılık kontrolü (60/60).
- **29 Eylül 2026** — PayTR ödeme linkleri. Aynı gün yanlış bir Prisma komutu canlı veritabanını sildi;
  Neon point-in-time restore ile 13:30 anına geri yüklendi, veri kaybı yok.
- **1 Ekim 2026** — N-Kreatif rakip analizi sonrası: reklam hesabı denetimi sayfası, reklam bütçesi
  hesaplayıcı, Dönüşüm Takibi ve Yapay Zeka Arama Görünürlüğü hizmetleri, mobilya bayi sayfası, 4 blog +
  2 blog güncellemesi, SSS'e 8 soru, blog yazarı Person şeması, iletişim formuna sektör, 31 sayfada
  "markaizi — markaizi" başlık tekrarı düzeltildi (`title: { absolute }`).
- **30 Ekim 2026** — Rakip analizi (Ankara, ilçeler, nişler) ve uygulama: sağlık ve takviye sayfalarına mevzuat
  güncellemesi, "alternatif tıp" ve hasta yorumu ifadeleri düzeltildi; güzellik merkezi, e-ticaret ve GETAT
  sayfaları; büyük firmalar için Meta & Google bölümü ve mobilya kurumsal sayfası; kafe sayfasına restoran
  bölümü; hizmet sayfalarına bölge/sektör bloğu; 8 yeni blog; sitemap, llms.txt ve footer güncellendi.
- **30 Ekim 2026 (ek)** — Search Console'da "işletmemin yapay zekadaki görünürlüğünü ölçüp iyileştirecek bir ajans var mı"
  sorgusunda gösterim var, tıklama yoktu. Çözüm: yeni ücretsiz `/yapay-zeka-gorunurluk-olcumu` sayfası (form:
  `UcretsizAnalizForm variant="yz"`, panelde "Yapay Zeka Görünürlük Ölçümü" etiketiyle düşer), GEO hizmet sayfasına
  soruya birebir cevap veren ilk SSS ve yeni meta açıklama (başlık/H1 aynı), blog yazısı
  `isletmenizin-chatgpt-de-gorunup-gorunmedigini-nasil-olcersiniz`. 3-4 hafta sonra o sorgunun tıklama oranına bak.
  **Bekleyen:** markaizi.com (düz) Vercel projesine eklenip markaizi.com.tr'ye 308 yönlendirilecek (şu an projede yok).
- **24 Kasım 2026** — v3.13.0: **Markaizi Asistan (Claude botu) devrede.** VPS'te `mkzbot` kullanıcısı, `mkzbot.service` ile otomatik başlar.
  Samet Claude uygulamasından (Code → "Markaizi Asistan", Remote Control) yazıyor; test edildi, çalışıyor. Telegram: eklenti açık,
  Telegram botlara sürekli 429 döndüğü için eşleştirme bekliyor. **Bekleyen:** Telegram açılınca eşleştirme (`bot/KURULUM.md` 7. adım)
  ya da kalıcı bildirim kanalı olarak Discord; botun kendiliğinden bildirim göndermesi (ödeme günü, 14 gün ziyaret uyarısı).
- **23 Kasım 2026** — v3.12.0: VPS'e taşıma altyapısı (`deploy/`) hazır. **Taşıma ertelendi (Samet: şimdilik Vercel'de kalsın)** — canlı Vercel + Neon.
  VPS'te durum: `markaizi-web` servisi durduruldu ve devre dışı; gece yedeği cron'u kapalı (`/var/www/markaizi/bin/cron-markaizi-yedek.kapali`);
  `markaizi_web` veritabanında 23 Kasım tarihli ESKİ kopya var (geçişte Neon'dan yeniden kopyalanacak). Devam: veri kopyala → `env-doldur.sh` →
  tünelle panel testi → DNS + certbot (sıra CHANGELOG v3.12.0'da).
- **23 Kasım 2026** — v3.11.0: `/api/agent` (Telegram + Claude botu), işlem kaydı (`AuditLog`, `/admin/islem-kaydi`), `bot/` klasörü.
  Kurulum adımları `bot/KURULUM.md`; migration `20261124010000_audit_log` uygulanmayı bekliyor.
- **23 Kasım 2026** — v3.10.0: denetim düzeltmeleri (Finans kuralları, çöp kutusu, Ajanda ay görünümü, mobil, pencere davranışı),
  ödemeleri yalnızca admin yazar, eski Mİ Asistan API'si durduruldu, repo gizlilik temizliği (`docs/ozel/`, `scripts/ozel/`).
- **23 Kasım 2026** — v3.9.0: Kasa öncesi aylara ait geçmiş tahsilatlar eklendi, tek kayıt denetimi (çift kayıt ve kopya notlar temizlendi).
- **23 Kasım 2026** — v3.8.0: pasif firmalar (Firmalar/Ajanda/Finans), firma adları tıklanabilir.
- **23 Kasım 2026** — v3.7.0: Kasa öncesi eski tahsilatlar Finans geçmişine (kasada kalana dahil değil); yıllık +
  tüm zamanlar gelir; tarihi geçmiş içerik takvimi kayıtları silindi.
- **23 Kasım 2026** — v3.6.0: PayTR arayüzü ve iş kaydı/ücret/avans sistemi kaldırıldı; personel ödemeleri Finans'tan (salt okunur);
  güvenli zam; Finans müşteri ödemeleri yıllık tablo; firma ajandası ve müşteriye açılan notlar.
- **23 Kasım 2026** — v3.5.0: Finans tek çatı (Ekonomi + Ödemeler + Kasa), müşteri ödemeleri Kasa'dan, PayTR → Kasa.
- **23 Kasım 2026** — v3.4.0: admin Ajanda + Kasa ekranları, müşteri panelinde Ziyaret & İşler.
- **23 Kasım 2026** — v3.3.0: Mİ Asistan (iOS ajanda) bırakılıyor; ajanda + kasa veri modeli ve taşıma scripti
  (migration 23 Kas'ta uygulandı, veri taşındı). Sıradaki: admin Ajanda/Kasa ekranları, müşteri ziyaret görünümü, Telegram + Claude botu.
- **3 Kasım 2026** — İlk YouTube videosu sayfaya eklendi (ID, kapak görseli, kanal adresi, VideoObject şeması, video sitemap).
