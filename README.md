# Pamuk V2

## GitHub Pages'e yükleme
1. ZIP dosyasını açın.
2. İçindeki `index.html`, `manifest.webmanifest`, `sw.js` ve `icon.svg` dosyalarını GitHub deposunun kök dizinine yükleyin.
3. Dosyaların mevcut sürümlerini değiştirmeyi onaylayın.
4. GitHub > Settings > Pages bölümünde yayın kaynağının doğru dal ve kök klasör olduğunu kontrol edin.
5. Siteyi açıp önbelleği yenileyin. Service worker sürümü `pamuk-v2-cache-1` olarak güncellendi.

## Notlar
- Oyun ilerlemesi cihazın tarayıcısında localStorage ile saklanır.
- Hava durumu, konum izni verilirse Open-Meteo üzerinden alınır.
- Sohbet yerel kural tabanlıdır; harici bir yapay zekâ servisine bağlanmaz.
- Bildirim izni tarayıcı tarafından verilir. Sayfa kapalıyken düzenli arka plan hatırlatması her tarayıcıda garanti değildir.
- Eski `pamuk` kaydındaki açlık, mutluluk, sohbet geçmişi ve buket sayacı mümkün olduğunda ilk açılışta içe aktarılır.
