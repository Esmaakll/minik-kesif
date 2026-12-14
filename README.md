# Minik Keşif

3–4 yaş çocukları olan aileler için, oyun ve günlük gözlemler üzerinden çocukların ilgi alanlarını keşfetmeye yardımcı olan yerel bir web uygulaması MVP'si. GitHub depo açıklaması: “3–4 yaş çocuklar için oyun temelli aile gözlem ve gelişim rehberi; tanı veya yetenek testi değildir.”

Uygulama tanı koymaz, çocukları puanlamaz ve meslek tahmini yapmaz. Profil ve gözlemler tarayıcının `localStorage` alanında, video kayıtları `IndexedDB` alanında tutulur. Hiçbir veri sunucuya yüklenmez; video için otomatik yorumlama yapılmaz. Aileler videoyu cihazda izleyip kendi gözlemlerini ekleyebilir.

> **MVP notu:** Bu proje aile gözlemlerini düzenleyen bir rehber prototipidir; psikometrik ölçüm, tanı veya meslek yönlendirme aracı değildir. Yaygın kullanıma açılmadan önce gizlilik/KVKK metinleri hukuk uzmanına, oyun içerikleri ise okul öncesi gelişim uzmanına inceletilmelidir.

## Geliştirme

```sh
npm install
npm run dev
```

Üretim derlemesi için `npm run build`, derlemeyi yerel olarak sunmak için `npm run preview` kullanılır.

## Yapı

- `src/data/tr.ts`: Türkçe arayüz metinleri
- `src/data/activities.ts`: 30 statik oyun önerisi
- `src/data/domains.ts`: altı gözlem alanı ve görsel belirteçleri
- `src/store.tsx`: cihaz üzerinde saklanan uygulama verisi
- `src/VideoCapture.tsx` ve `src/videoStore.ts`: isteğe bağlı, 60 saniyeye kadar video kaydı/yerel video seçimi ve cihazda saklama
- `src/Feedback.tsx` ve `src/config.ts`: çocuk verilerinden ayrı, gönderim öncesi onay isteyen geri bildirim formu; geri bildirim adresi ve form URL'si boş yapılandırılır
- `src/ReportPage.tsx` ve `src/report/`: dönem seçimi, gizlilik seçenekleri, önizleme, tarayıcıda yerel PDF, paylaşım ve yazdırma akışı
- `src/logic.ts`: günün oyunu ve haftalık öneriler için basit kurallar
- `vite.config.ts`: çevrimdışı kullanılabilen PWA ayarları

## Canlı önizleme

GitHub Pages dağıtımı etkinleştirildiğinde uygulama şu adreste yayımlanır: <https://esmaakll.github.io/minik-kesif/>. `main` dalına gönderilen değişiklikler GitHub Actions ile derlenip yayımlanır. GitHub Pages'te derin bağlantıların çalışması için `404.html` geri dönüşü oluşturulur.

Yerel geliştirmede uygulama `/` kökünde; GitHub Pages'te `/minik-kesif/` yolunda çalışır. Profil ve gözlem kayıtları ziyaretçinin kendi tarayıcısında tutulur.
