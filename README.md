# YUNUS SEYİT — Kişisel Yazılım Portföyü

**Yazılım geliştirme ve dijital çözümler**

Liquid Glass tasarımlı, çift dilli (TR/EN), derleme gerektirmeyen statik portföy sitesi.
Saf HTML + CSS + JavaScript — `index.html` dosyasını çift tıklayarak bile açabilirsin.

## Yapı

```
index.html          Sayfa iskeleti (bölümler)
css/style.css       Tüm stiller (renkler en üstteki :root değişkenlerinde)
js/config.js        ✏️ KİŞİSEL AYARLAR: e-posta, GitHub, LinkedIn, form servisi, fotoğraf
js/data.js          ✏️ Projeler ve yetenek seviyeleri
js/i18n.js          ✏️ Tüm Türkçe / İngilizce metinler
js/main.js          Davranışlar (dil, menü, animasyonlar, form, proje penceresi)
assets/             Logo, favicon, hero ve proje görselleri (SVG)
```

## İletişim hesapları (yönetim paneli)

Site adresinin sonuna `yonetim.html` yazın.

İlk kurulum: GitHub → Settings → Developer settings → Fine-grained tokens → Generate new token.
Repository access: yalnızca `yunus-seyit`. Permissions → Contents: **Read and write**. Bir son kullanma tarihi seçin.
Anahtarı yalnızca panele yapıştırın; dosyaya yazmayın, kimseye göndermeyin.

Form için Formspree adresi `js/config.js` → `formEndpoint` alanına yazılır.

`js/data.js`: proje bağlantıları, ekran görüntüleri, siber güvenlik araçları ve laboratuvarları.

Yeni proje: `js/data.js` → `PROJECTS` içine kayıt, `js/i18n.js` → TR ve EN için `project.<id>` (`tag`, `purpose`, `features`).

Masa görseli: `assets/desk.webp` (3B olarak işlendi; ekranlardaki içerik örnektir).
Arka plan fotoğrafı: `assets/newyork.jpg` — Pedro Lastra, Unsplash.

## Yayınlama (GitHub Pages)

1. Klasörü GitHub'a yükle.
2. Repo → Settings → Pages → Branch: `main` / root.
3. Canlı adresi `siteUrl` alanına yaz.

## Erişilebilirlik & performans

Klavye ile gezinme, odak halkaları, "içeriğe geç" bağlantısı, ARIA etiketleri, `prefers-reduced-motion` desteği,
tembel yüklenen görseller, harici kütüphane yok.
