# Finans

Kişisel finans web uygulaması: bakiye, gelir, gider, borç ve istek listesi.

- **Gizlilik:** Kayıtlar yalnızca kullanılan cihazda (tarayıcının IndexedDB'sinde) tutulur. Bu sitede ya da depoda kişisel veri yok; sunucuya hiçbir şey gönderilmez.
- **Kurulum (iPhone):** Safari'de aç → Paylaş → "Ana Ekrana Ekle". Uygulamayı ana ekrandaki ikondan aç.
- **Yedek:** Ayarlar → "Yedeği dosyaya kaydet".
- **İnternetsiz çalışır.**
- **Yazı tipi:** Onest (SIL Open Font License, `fonts/OFL.txt`).

## Yayın
- `.github/workflows/yayinla.yml` her `main` gönderiminde siteyi GitHub Pages'e yükler.
- Depoda yalnızca metin dosyaları var. Yazı tipi yayında npm'den (sabit sürüm, parmak iziyle) alınır; ikonlar `ikon.py` ile çizilir.
- İlk kurulum: Settings → Pages → Source: **GitHub Actions**.
