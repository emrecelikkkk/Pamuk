# Pamuk V3

## GitHub Pages'e yükleme
1. ZIP dosyasını açın.
2. İçindeki tüm dosyaları (`index.html`, `manifest.webmanifest`, `sw.js`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`) GitHub deposunun kök dizinine yükleyin.
3. Dosyaların mevcut sürümlerini değiştirmeyi onaylayın.
4. GitHub > Settings > Pages bölümünde yayın kaynağının doğru dal ve kök klasör olduğunu kontrol edin.
5. Siteyi açıp yenileyin. Service worker sürümü `pamuk-v27` oldu; dosya değiştirince bu sayıyı artırın.

## Özellikler
- Ayşe Hümeyra için 134 iltifat (kendisi, güzelliği, merhameti, iyiliği, zekâsı, giyimi): 5 saniyede bir kendiliğinden; sevilince, beslenince, su içince ve dans edince; sohbette "iltifat et" yazınca
- Tarif defteri: 17 tarif, arama, favoriler ve sohbette adım adım pişirme ("evde yumurta ve domates var", "menemen nasıl yapılır")
- Pamuk bonesini hep takar
- Kıyafet hava durumuna göre kendiliğinden değişir: mont, kazak, atkı, yağmurluk, tişört, yazlık, güneş gözlüğü
- Adım adım derinleşen sohbet konuları; Pamuk ilgisiz kalınca, tokat yiyince ya da geçiştirilince trip atar
- Telefon eğilince Pamuk o yana yaslanır (iPhone'da alttaki düğmeyle izin verilir)
- Günlük su takibi, dans, gıdıklama, 20 Aralık - 6 Ocak arası yılbaşı süsleri
- Cümle sonlarında sık sık "Mükemmelsin güzellik" gibi sözler; üzücü konularda eklenmez
- Kötü gün: "günüm kötü" düğmesine basılınca ya da üzgün olduğunu yazınca Pamuk 6 saat boyunca trip atmaz, 5 saniyede bir ilgi gösterir; sarılma, buket, nefes, sessizce yanında durma seçenekleri var
- Kendine zarar verme düşüncesi yazılırsa oyun durur, 112'ye ve yakınlarına yönlendirir
- Güzellik puanı: "güzelliğimi puanla", "100 üzerinden kaç" yazınca her zaman tam puan verir

## Notlar
- Kayıtlar cihazın tarayıcısında (localStorage) saklanır. Önceki sürümün kaydı korunur.
- Hava durumu, konum izni verilirse Open-Meteo üzerinden alınır.
- Sohbet yerel kural tabanlıdır; harici bir yapay zekâ servisine bağlanmaz.
- Bildirim izni tarayıcı tarafından verilir. Sayfa kapalıyken düzenli arka plan hatırlatması her tarayıcıda garanti değildir.
