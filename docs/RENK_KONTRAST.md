# Soft turuncu tema — kontrast ölçümleri

Bu tablo, `src/styles.css` içindeki `:root` renk tokenları üzerinden hesaplandı. Değerler WCAG kontrast formülüyle hesaplanmış değerlerdir. Normal metin için hedef 4.5:1; büyük metin ve arayüz bileşenlerini tanımlayan simge/kenarlıklar için hedef 3:1'dir. Dekoratif kart kenarlıkları yalnızca süs amaçlıdır; bileşen sınırını veya seçimi tek başına belirtmez.

| Ön plan / öğe | Arka plan | Kontrast | Hedef | Sonuç |
|---|---|---:|---:|---|
| Ana metin `#3D2112` | Sayfa `#FFF8F1` | 14.00:1 | 4.5:1 | Geçer |
| Ana metin `#3D2112` | Yüzey `#FFFFFF` | 14.74:1 | 4.5:1 | Geçer |
| İkincil metin `#6B4A35` | Yüzey `#FFFFFF` | 7.91:1 | 4.5:1 | Geçer |
| İkincil metin `#6B4A35` | Şeftali `#FFE9D6` | 6.73:1 | 4.5:1 | Geçer |
| Buton metni `#3D2112` | Turuncu `#FFB877` | 8.69:1 | 4.5:1 | Geçer |
| Odak halkası `#B8500F` | Sayfa `#FFF8F1` | 4.76:1 | 3:1 | Geçer |
| Odak halkası `#B8500F` | Şeftali `#FFE9D6` | 4.26:1 | 3:1 | Geçer |
| Kontrol kenarlığı `#B97846` | Yüzey `#FFFFFF` | 3.60:1 | 3:1 | Geçer |
| Kontrol kenarlığı `#B97846` | Şeftali `#FFE9D6` | 3.06:1 | 3:1 | Geçer |
| Seçili kontrol kenarlığı `#965323` | Yüzey `#FFFFFF` | 5.90:1 | 3:1 | Geçer |
| Hata metni `#8F3529` | Hata zemini `#FCE8E3` | 6.57:1 | 4.5:1 | Geçer |
| İletişim alanı ikonu `#A8571E` | `#FFE9D6` | 4.42:1 | 3:1 | Geçer |
| Hareket alanı ikonu `#426777` | `#E5F1F5` | 5.30:1 | 3:1 | Geçer |
| Merak alanı ikonu `#80601F` | `#FFF1D6` | 5.21:1 | 3:1 | Geçer |
| Hayal alanı ikonu `#6D5682` | `#F0E9F5` | 5.35:1 | 3:1 | Geçer |
| Sosyal alanı ikonu `#865C42` | `#F8E7E5` | 4.84:1 | 3:1 | Geçer |
| Müzik alanı ikonu `#4E6946` | `#EAF0E2` | 5.26:1 | 3:1 | Geçer |
| Dekoratif kenarlık `#E8C9AE` | Yüzey `#FFFFFF` | 1.57:1 | Dekoratif | Süs amaçlı |
| Dekoratif kenarlık `#E8C9AE` | Sayfa `#FFF8F1` | 1.49:1 | Dekoratif | Süs amaçlı |

## Kenarlık tokenları

- `--color-border-control: #B97846`: giriş alanı, seçim ve etkileşimli kontrol sınırları.
- `--color-border-selected: #965323`: seçili kontrol durumları.
- `--color-border-decorative: #E8C9AE`: kart ve bölüm ayırıcı gibi dekoratif sınırlar.

Yeni tokenlar `tr.ts` içinde değil, yalnızca `styles.css :root` tasarım tokenları içinde tanımlıdır. Dekoratif kenarlığın kontrastı düşük olduğundan işlevsel durum veya kontrol sınırı olarak kullanılmamalıdır.
