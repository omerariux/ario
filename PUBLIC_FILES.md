# Public HTML ve Dokuman Yayini

Bu proje Vercel veya Netlify'da yayindayken `public/` klasorundeki dosyalar direkt public URL olur.

## Ornekler

- `public/takvim.html` -> `https://omerplayground.vercel.app/takvim.html`
- `public/proje.html` -> `https://omerplayground.vercel.app/proje.html`
- `public/kilavuz.pdf` -> `https://omerplayground.vercel.app/kilavuz.pdf`
- `public/dosyalar/ornek.png` -> `https://omerplayground.vercel.app/dosyalar/ornek.png`

## Yeni HTML ekleme

1. Hazir HTML dosyani `public/` klasorune koy.
2. Dosya adini kisa ve URL dostu yap: `takvim.html`, `proje.html`, `ux-kilavuzu.html`.
3. Commit ve push yap.
4. Vercel/Netlify otomatik deploy edince link hazir olur.

## Dikkat

`public/` icindeki dosyalar herkes tarafindan gorulebilir. Gizli, kisiye ozel veya sifreli dosyalari buraya koyma.
