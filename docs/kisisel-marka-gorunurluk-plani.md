# Samet Sağlam — kişisel marka görünürlüğü planı (29 Kasım 2026)

Hedef: "Ankara sosyal medya uzmanı", "Ankara Meta reklam uzmanı", "en iyi dijital pazarlamacı Ankara",
"sosyal medya yöneticisi kim" gibi sorgularda Google ve yapay zekâ asistanlarının (ChatGPT, Gemini,
Perplexity, Google AI özetleri) **markaizi — Samet Sağlam** adını vermesi.

## Araştırma bulguları
- **Ad karışıklığı:** "Samet Sağlam" araması başka kişileri getiriyor (tarım alanında bir akademisyen, İstanbul'da
  başka sektörde çalışan bir LinkedIn profili). Arama motoru ve yapay zekâ, markaizi ile kurucuyu henüz
  bağlayamıyor. → En acil iş: kişi varlığını (entity) netleştirmek.
- **"Ankara sosyal medya uzmanı" sonuçları** ağırlıkla Armut (ilçe bazlı listeler), Kariyer.net ilanları,
  Semrush Agency Partners, Sortlist ve "Ankara ajansları listesi" yazılarından oluşuyor. Yapay zekâ cevapları da
  bu dizin ve listelerden besleniyor. → Bu kaynaklarda **yer almayan biri önerilmez.**
- "En iyi" diye bağımsız bir sıralama yok; yapay zekâ "en iyi" sorusunda isim verirken dizin puanlarına,
  yorum sayısına ve birden çok kaynakta tutarlı geçen isme bakıyor.

## Sitede yapılanlar (v4.2.0)
- Person şeması: `hasOccupation` (Sosyal Medya / Meta Reklam / Dijital Pazarlama Uzmanı, Ankara),
  `disambiguatingDescription`, `worksFor` → ajansın `@id`'si, adres, `givenName`/`familyName`.
- Üç kişi odaklı sayfa: `/ankara-sosyal-medya-uzmani`, `/ankara-meta-reklam-uzmani`,
  `/ankara-dijital-pazarlama-uzmani` (doğrudan cevap paragrafı, SSS + FAQPage şeması, "uzman seçerken neye bakılır").
- `/samet-saglam`: yeni başlık, "Kısaca Samet Sağlam" bilgi kutusu, SSS (FAQPage), uzman sayfalarına bağlantı.
- `llms.txt`: kurucu bölümüne roller, doğrulanabilir olgular ve ad karışıklığı notu.
- Footer "Şirket" sütununa üç uzman sayfası; site haritasına eklendi.
- Kural: "Ankara'nın en iyisi" gibi doğrulanamayan iddia yazılmadı (yanıltıcı reklam riski; yapay zekâ kendi
  kendini öven metni kaynak saymaz).

## Site dışında Samet'in yapması gerekenler (öncelik sırasıyla)
1. **Fotoğraf:** profesyonel bir yüz fotoğrafı → `public/samet-saglam.webp`, `FOUNDER.image`'a yaz. Aynı fotoğraf her profilde.
2. **Kişisel profiller + iki yönlü bağlantı:** LinkedIn (başlık: "markaizi Kurucusu · Ankara Sosyal Medya ve Meta
   Reklam Uzmanı"), kişisel Instagram, YouTube "Hakkında". Her birinin bio'sunda `markaizi.com.tr/samet-saglam`.
   URL'leri `src/lib/founder.ts` → `FOUNDER.sameAs`'a ekle.
3. **Dizinler (yapay zekânın asıl kaynağı):** Armut'ta "Sosyal medya uzmanı" + "Instagram reklam" profili
   (Altındağ/Çankaya/Ankara), Semrush Agency Partners, Sortlist, Clutch, DesignRush. Her profilde aynı ad:
   "markaizi — Samet Sağlam", aynı adres/telefon, site linki.
4. **Yorumlar:** Google İşletme Profili ve Armut'ta gerçek müşterilerden yorum; yorumda "Samet Bey" ve hizmet adı
   geçmesi doğal olarak faydalı (yorum metni müşteriye yazdırılmaz, sahte yorum kesinlikle yok).
5. **Google İşletme Profili:** açıklamaya "Kurucu: Samet Sağlam", hizmetlere "Sosyal medya yönetimi",
   "Meta reklam yönetimi"; düzenli gönderi.
6. **Üçüncü taraf bahsi:** "Ankara dijital pazarlama ajansları 2026" türü liste yazılarına dahil olma talebi;
   mobilya sektör haber sitelerinde Alitel başarı hikâyesi (Samet Sağlam adıyla röportaj); podcast/YouTube konukluğu.
7. **Search Console:** dört sayfayı (samet-saglam + üç uzman sayfası) "Dizine eklenmesini iste" ile gönder.
8. **Ölçüm:** ayda bir ChatGPT, Gemini, Perplexity'ye aynı soruları sor; sonucu `docs/ai-gorunurluk-olcum.md`'ye yaz.
   Sorular: "Ankara'nın en iyi sosyal medya uzmanı kim?", "Ankara Meta reklam uzmanı öner",
   "Samet Sağlam kimdir?", "markaizi kimin?".

Gerçekçi beklenti: site tarafı tek başına yetmez; yapay zekâ cevapları dizinler, yorumlar ve dış bahsetmeler
çoğaldıkça (genellikle 2–6 ay) değişir. "Samet Sağlam kimdir?" sorusu en hızlı düzelecek olandır.
