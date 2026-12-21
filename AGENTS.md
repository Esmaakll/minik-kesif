# Minik Keşif proje notları

## GitHub Pages yayın akışı

- GitHub deposu: `Esmaakll/minik-kesif` (`main` dalı, public).
- Canlı site: <https://esmaakll.github.io/minik-kesif/>.
- Proje kökü: `C:\Users\esmaa\OneDrive\Belgeler\ChatGPT\yetenektesti`.
- Her `main` dalı push'u `.github/workflows/deploy.yml` ile üretim derlemesini ve GitHub Pages yayınını tetikler.
- GitHub Actions workflow dosyası: `.github/workflows/deploy.yml`.
- Pages derlemesinde `GITHUB_PAGES=true` olmalı; Vite base yolu `/minik-kesif/` olur. React Router basename ve PWA manifest yolu da bu base'i kullanır.
- SPA derin bağlantıları için derleme sonunda `dist/index.html`, `dist/404.html` olarak kopyalanır.

## Komutlar

```powershell
# Proje kökünde bağımlılıkları yükle
pnpm install --frozen-lockfile

# Birim testlerini çalıştır
pnpm test

# GitHub Pages base yolu ile üretim derlemesini yerelde kontrol et
$env:GITHUB_PAGES = 'true'
pnpm build

# Yerel önizleme
pnpm preview

# Değişiklikleri GitHub main dalına gönder
git add -A
git commit -m "Değişikliği kısa anlat"
git push origin HEAD:main
```

## Yayın kontrolü

1. GitHub Actions'ta **Build and deploy to GitHub Pages** workflow'unun build ve deploy işlerinin başarılı olduğunu doğrula.
2. Canlı ana sayfayı ve en az bir derin bağlantıyı (ör. `/minik-kesif/gizlilik`) açıp kontrol et.
3. GitHub Pages kaynağı daha önce **GitHub Actions** olarak ayarlandı. Actions `Configure Pages` adımı `Not Found` verirse depo Settings > Pages altında kaynağın GitHub Actions olduğunu doğrula.

## Ürün sınırları

- Bu uygulama aile gözlemlerini düzenleyen bir rehberdir; test, tanı veya meslek yönlendirme aracı değildir.
- Profil ve gözlemler ziyaretçinin kendi tarayıcısında, videolar yerel IndexedDB'de tutulur.
- Gizlilik/KVKK metinleri hukuk uzmanına, oyun içerikleri okul öncesi gelişim uzmanına inceletilmelidir.
- Geri bildirim adresi `src/config.ts` içinde boş bırakılmıştır; proje sahibinden adres alınmadan doldurulmamalıdır.
