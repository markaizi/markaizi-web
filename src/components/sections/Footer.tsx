import Link from "next/link";
import Logo from "@/components/Logo";
import CookiePrefsButton from "@/components/CookiePrefsButton";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{ background: "var(--bg-alt)", borderTop: "1px solid var(--border)" }}>
      <div className="max-w-[1200px] mx-auto px-6 pt-[72px] pb-0">
        <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-12 lg:gap-16 mb-16">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-block mb-5" aria-label="markaizi ana sayfa">
              <Logo height={56} />
            </Link>
            <p className="text-sm text-[#8a8a9a] leading-relaxed max-w-[240px]">
              Ankara Siteler merkezli dijital reklam ajansı. Mobilyacıdan doktora, avizeciden aksesuarcıya her işletmeye dijital büyüme.
            </p>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10 lg:gap-10">
            <FooterCol
              title="Hizmetler"
              links={[
                { label: "Ücretsiz Analiz",        href: "/ucretsiz-analiz" },
                { label: "Ücretsiz Reklam Hesabı Denetimi", href: "/reklam-hesabi-denetimi" },
                { label: "Ücretsiz Yapay Zeka Görünürlük Ölçümü", href: "/yapay-zeka-gorunurluk-olcumu" },
                { label: "Mobilya Reklam Ajansı",  href: "/mobilya-reklam-ajansi" },
                { label: "Ankara Kafe & Restoran Reklam Ajansı", href: "/ankara-kafe-restoran-reklam-ajansi" },
                { label: "Sağlık & Klinik Reklam Ajansı", href: "/saglik-klinik-reklam-ajansi" },
                { label: "Doğal Ürün & Takviye Reklamı",  href: "/dogal-urun-takviye-reklam-ajansi" },
                { label: "Güzellik Merkezi Reklamı",  href: "/guzellik-merkezi-reklam-ajansi" },
                { label: "E-Ticaret Reklam Ajansı",  href: "/e-ticaret-reklam-ajansi" },
                { label: "GETAT Merkezi Dijital Pazarlama",  href: "/getat-merkezi-dijital-pazarlama" },
                { label: "Sosyal Medya Yönetimi", href: "/hizmetler/sosyal-medya-yonetimi" },
                { label: "Meta Reklamları",        href: "/hizmetler/meta-reklamlari" },
                { label: "Google Reklamları",      href: "/hizmetler/google-reklamlari" },
                { label: "TikTok Reklamları",      href: "/hizmetler/tiktok-reklamlari" },
                { label: "Dönüşüm Takibi (Pixel & CAPI)", href: "/hizmetler/donusum-takibi-kurulumu" },
                { label: "Yapay Zeka Arama Görünürlüğü", href: "/hizmetler/yapay-zeka-arama-gorunurlugu" },
                { label: "Yapay Zeka & Otomasyon", href: "/hizmetler/yapay-zeka-otomasyon" },
                { label: "Web Tasarım & Hosting",  href: "/hizmetler/web-tasarim-hosting" },
                { label: "Dijital Pazarlama Danışmanlığı", href: "/hizmetler/dijital-pazarlama-danismanligi" },
                { label: "Kurumsal Eğitim",        href: "/hizmetler/dijital-pazarlama-egitimi" },
                { label: "Video Çekimi & Drone",   href: "/hizmetler/video-cekimi-drone" },
              ]}
            />
            <FooterCol
              title="Mobilya Sektörü"
              links={[
                { label: "Mobilya Instagram & Facebook", href: "/mobilya-meta-reklamlari" },
                { label: "Mobilya Web Sitesi",           href: "/mobilya-web-sitesi" },
                { label: "Mobilya SEO",                  href: "/mobilya-seo" },
                { label: "Mobilya Google Reklamları",    href: "/mobilya-google-reklamlari" },
                { label: "Mobilya Sosyal Medya",         href: "/mobilya-sosyal-medya-yonetimi" },
                { label: "Mobilya E-Ticaret",            href: "/mobilya-e-ticaret-danismanligi" },
                { label: "Mobilya Bayileri",             href: "/mobilya-bayi-reklam-ajansi" },
                { label: "Mobilya Kurumsal Reklam",      href: "/mobilya-kurumsal-meta-google-reklam-yonetimi" },
                { label: "İstanbul Mobilya Reklamı",     href: "/istanbul-mobilya-reklam-ajansi" },
                { label: "İnegöl Mobilya Reklamı",       href: "/inegol-mobilya-reklam-ajansi" },
                { label: "Kayseri Mobilya Reklamı",      href: "/kayseri-mobilya-reklam-ajansi" },
                { label: "İzmir Mobilya Reklamı",        href: "/izmir-mobilya-reklam-ajansi" },
                { label: "Alitel Vaka Çalışması",        href: "/vaka-calismalari/alitel-mobilya" },
                { label: "Tüm Vaka Çalışmaları",         href: "/vaka-calismalari" },
              ]}
            />
            <FooterCol
              title="Şirket"
              links={[
                { label: "Hakkımızda", href: "/#hakkimizda" },
                { label: "Kurucumuz: Samet Sağlam", href: "/samet-saglam" },
                { label: "Ankara Sosyal Medya Uzmanı", href: "/ankara-sosyal-medya-uzmani" },
                { label: "Ankara Meta Reklam Uzmanı", href: "/ankara-meta-reklam-uzmani" },
                { label: "Ankara Dijital Pazarlama Uzmanı", href: "/ankara-dijital-pazarlama-uzmani" },
                { label: "Portföy",    href: "/#portfolio" },
                { label: "İletişim",   href: "/#iletisim" },
                { label: "Blog",       href: "/blog" },
                { label: "YouTube Videoları", href: "/videolar" },
                { label: "Reklam Bütçesi Hesaplayıcı", href: "/araclar/reklam-butcesi-hesaplayici" },
                { label: "Kariyer",    href: "/cv" },
              ]}
            />
            <FooterCol
              title="İletişim"
              links={[
                { label: "markaizicom@gmail.com",  href: "mailto:markaizicom@gmail.com" },
                { label: "+90 (552) 077 27 00",    href: "tel:+905520772700" },
                { label: "Zübeyde Hanım Mah. Elif Sok. No:7/106, Sütçü Kemal İş Mrk., Siteler / Ankara", href: "https://maps.google.com/?q=Zübeyde+Hanım+Mahallesi+Elif+Sokak+No:7+Ankara" },
                { label: "SSS",                      href: "/sss" },
              ]}
            />
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div style={{ borderTop: "1px solid var(--border)" }}>
        <div className="max-w-[1200px] mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-center sm:text-left">
            <p className="text-[13px] text-[#8a8a9a]">© {year} markaizi. Tüm hakları saklıdır.</p>
            <p className="text-[12px] text-[#8a8a9a] mt-1">Güvenli ödeme: PayTR · Visa · Mastercard · Troy</p>
          </div>
          <div className="flex flex-wrap gap-4 justify-center sm:justify-end">
            {[
              { label: "KVKK", href: "/kvkk" },
              { label: "Gizlilik Politikası", href: "/gizlilik-politikasi" },
              { label: "Çerez Politikası", href: "/cerez-politikasi" },
              { label: "Kullanım Şartları", href: "/kullanim-sartlari" },
              { label: "Mesafeli Satış Sözleşmesi", href: "/mesafeli-satis-sozlesmesi" },
              { label: "Ön Bilgilendirme Formu", href: "/on-bilgilendirme-formu" },
              { label: "İptal ve İade Koşulları", href: "/iptal-ve-iade-kosullari" },
            ].map((l) => (
              <Link key={l.label} href={l.href} className="text-[13px] text-[#8a8a9a] hover:text-white transition-colors inline-flex items-center min-h-[44px] py-1">
                {l.label}
              </Link>
            ))}
            <CookiePrefsButton className="text-[13px] text-[#8a8a9a] hover:text-white transition-colors inline-flex items-center min-h-[44px] py-1" />
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h3 className="text-[13px] font-bold uppercase tracking-wider text-[#8a8a9a] mb-5">{title}</h3>
      <ul className="flex flex-col gap-3">
        {links.map((l) => (
          <li key={l.label}>
            {l.href.startsWith("/") ? (
              <Link href={l.href} className="text-[14px] text-white/60 hover:text-white transition-colors [overflow-wrap:anywhere]">
                {l.label}
              </Link>
            ) : (
              <a href={l.href} className="text-[14px] text-white/60 hover:text-white transition-colors [overflow-wrap:anywhere]">
                {l.label}
              </a>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
