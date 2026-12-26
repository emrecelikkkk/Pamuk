# Pamuk V3

## GitHub Pages'e yükleme
1. ZIP dosyasını açın.
2. İçindeki tüm dosyaları (`index.html`, `manifest.webmanifest`, `sw.js`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`) GitHub deposunun kök dizinine yükleyin.
3. Dosyaların mevcut sürümlerini değiştirmeyi onaylayın.
4. GitHub > Settings > Pages bölümünde yayın kaynağının doğru dal ve kök klasör olduğunu kontrol edin.
5. Siteyi açıp yenileyin. Service worker sürümü `pamuk-v16` oldu; dosya değiştirince bu sayıyı artırın.

## V3 ile gelenler
- Tarif defteri: 17 tarif, arama, favoriler ve sohbette adım adım pişirme ("evde yumurta ve domates var", "menemen nasıl yapılır")
- Diş hekimine özel sohbet, Diş Kahramanı oyunu, bone ve önlük
- Mini oyunlar: Lokma Yakala, Bulut Uçuşu, Eş Bul
- Yıldız, seviye, günlük hediye ve her gün değişen üç görev
- Gardırop: şapka, gözlük, kolye, Pamuk rengi ve arka plan
- Sohbette şaka, bilmece, fal ve taş kâğıt makas
- Günlük su takibi, dans, gıdıklama, 20 Aralık - 6 Ocak arası yılbaşı süsleri

## Notlar
- Oyun ilerlemesi cihazın tarayıcısında localStorage ile saklanır. Önceki sürümün kaydı korunur.
- Hava durumu, konum izni verilirse Open-Meteo üzerinden alınır.
- Sohbet yerel kural tabanlıdır; harici bir yapay zekâ servisine bağlanmaz.
- Bildirim izni tarayıcı tarafından verilir. Sayfa kapalıyken düzenli arka plan hatırlatması her tarayıcıda garanti değildir.
