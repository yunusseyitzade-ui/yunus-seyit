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

## Sosyal medya ve iletişim ayarları

1. Sitenizde `.../ayarlar.html` sayfasını açın.
2. Alanları doldurun ve **config.js indir**'e basın.
3. GitHub'da `js` klasörüne girin → **Add file → Upload files** → yeni `config.js` → **Commit changes**.

Boş alanlar gösterilmez. Listede olmayan platformlar için **Platform ekle** kullanın. Şifre veya API anahtarı yazmayın.

Form için [Formspree](https://formspree.io)'de Gmail adresinizle form oluşturup `https://formspree.io/f/...` adresini **Form servisi adresi** alanına yazın. Boşsa "Siteden gönder" seçeneği gizlenir.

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
