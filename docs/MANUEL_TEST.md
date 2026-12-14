# Manuel test kontrol listesi — Minik Keşif

Bu liste, otomatik birim testlerinin kapsamadığı cihaz ve tarayıcı davranışları içindir. İşaretleri yalnızca adımı gerçekten uyguladıktan sonra koyun.

## Kurulum ve PWA

- [ ] Android Chrome ve iOS Safari'de uygulamayı HTTPS üzerinden açın.
- [ ] Tarayıcı menüsünden **Ana ekrana ekle** seçeneğini kullanın; uygulamanın adı ve turuncu ikonunu kontrol edin.
- [ ] Ana ekran simgesinden açıldığında uygulama görünümünün düzgün geldiğini doğrulayın.
- [ ] Uygulamayı bir kez çevrimiçi açıp sayfaları gezdikten sonra interneti kapatın ve tekrar açın.
- [ ] Ana sayfa, oyun kartları ve kaydedilmiş yerel verilerin çevrimdışı açıldığını kontrol edin.

## Gözlem, video ve silme

- [ ] Bir oyun seçip gözlem kaydedin; oyun adımlarının ve güvenlik notunun göründüğünü kontrol edin.
- [ ] Kısa video kaydedin veya cihazdan video seçin; süresi 60 saniye ve boyutu 40 MB sınırını aşan dosyanın reddedildiğini kontrol edin.
- [ ] Depolama dolu senaryosunu mümkünse test cihazında depolama alanını doldurarak deneyin. Alternatif simülasyon: geliştirici konsolunda önce `const eskiPut = IDBObjectStore.prototype.put` yazın; ardından `IDBObjectStore.prototype.put = function () { throw new DOMException('Test kotası dolu', 'QuotaExceededError') }` çalıştırın. Video ekleyip gözlemi kaydedin; gözlemin durduğunu ve video hatasının açıkça gösterildiğini kontrol edin. Sonra `IDBObjectStore.prototype.put = eskiPut` ile metodu geri yükleyin ve sayfayı yenileyin.
- [ ] Ayarlar > **Tüm verileri sil** işlemini onaylayın; uygulama profilinin ve gözlemlerin boşaldığını kontrol edin.
- [ ] Tarayıcı geliştirici araçları > **Application/Storage > IndexedDB > minik-kesif-videos > clips** yolunu açın; silme sonrasında `clips` nesne deposunun kayıt içermediğini doğrulayın. Bazı tarayıcılarda boş veritabanı kaldırılmış olabilir.

## Rapor ve geri bildirim

- [ ] Beşten az raporlanabilir gözlemle rapor oluşturmaya çalışın; rapor önizlemesinin açılmadığını ve açıklayıcı mesajın çıktığını doğrulayın.
- [ ] Beş veya daha fazla gözlemle rapor oluşturun. Takma ad, notlar ve bağlamlar kapalıyken önizlemede “Çocuğum” yazdığını; özel not ve koşulların bulunmadığını kontrol edin.
- [ ] Paylaşma, PDF indirme ve yazdırma akışlarında gizlilik uyarısını görün. Yazdırma önizlemesinde beyaz zemin, okunur metin ve az renkli vurgu olduğunu kontrol edin.
- [ ] Ayarlar'dan JSON dışa aktarımı yapın. Ön uyarıyı, notların dahil oluşunu ve video dosyaları/kimliklerinin dışarı aktarılmadığını kontrol edin.
- [ ] Geri bildirim formunu doldurun; e-posta taslağı veya kopyalanan metinde çocuk profili, gözlem veya rapor bilgisinin otomatik bulunmadığını doğrulayın.

## Turuncu tema ve erişilebilirlik

- [ ] 360 px genişlikte ana sayfa, oyun listesi, gözlem formu, harita, rapor ve ayarları kontrol edin; yatay taşma olmadığını doğrulayın.
- [ ] Turuncu temayı açık havada, parlak ekranda okuyun. İkincil metinlerin ve form kenarlıklarının yeterince görünür olduğunu kontrol edin.
- [ ] Klavyeyle gezinirken odak halkasını görün; telefon ekranında tepki ve bağlam seçeneklerinin dokunma alanlarının kullanılabilirliğini değerlendirin.
- [ ] Altı gelişim alanının renklerini ad/ikonla birlikte kontrol edin. Kart renklerinin gözlem sayısına göre koyulaşmadığını, dört tepki seçeneğinin benzer görsel ağırlıkta kaldığını doğrulayın.
