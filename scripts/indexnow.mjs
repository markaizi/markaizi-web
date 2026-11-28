// IndexNow: Bing, Yandex, Seznam, Naver'a (ve onlardan beslenen ChatGPT/Copilot aramasına) "bu sayfalar
// yeni/güncellendi" bildirimi gönderir. Anahtar dosyası public/<KEY>.txt olarak canlıda olmalı.
//
// Kullanım (deploy bittikten sonra):
//   node scripts/indexnow.mjs                 → canlı sitemap.xml'deki tüm adresler
//   node scripts/indexnow.mjs /samet-saglam /vaka-calismalari   → yalnızca verilen yollar
const HOST = "markaizi.com.tr";
const KEY = "083bcbd7423bd36e4ae0349ab71a467d";
const SITE = `https://${HOST}`;

const args = process.argv.slice(2);
let urls;
if (args.length) {
  urls = args.map((p) => (p.startsWith("http") ? p : `${SITE}${p.startsWith("/") ? p : `/${p}`}`));
} else {
  const xml = await (await fetch(`${SITE}/sitemap.xml`)).text();
  urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).filter((u) => u.startsWith(SITE));
}

const keyCheck = await fetch(`${SITE}/${KEY}.txt`);
if (!keyCheck.ok || (await keyCheck.text()).trim() !== KEY) {
  console.error(`Anahtar dosyası canlıda değil: ${SITE}/${KEY}.txt — önce deploy edin.`);
  process.exit(1);
}

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: urls.slice(0, 10000) }),
});
console.log(`IndexNow: ${urls.length} adres gönderildi → HTTP ${res.status}`);
if (!res.ok) console.log(await res.text());
