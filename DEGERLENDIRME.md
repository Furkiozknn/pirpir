# Pırpır: Dalgasırtı Koşusu — Değerlendirme

Tarih: 17-18 Aralık 2026. Süreç: `_ortak\DEGERLENDIRME.md` (öncelikli kurallar dahil). Üç tur yapıldı: değerlendir,
düzelt, yeniden test et. Puanların dayanağı her yerde belirtildi: **[ölçüm]** betikle ölçülen değer, **[yargı]**
benim değerlendirmem. Gerçek bir insan oynamadı.

## 0. Gerçekten çalıştırınca görülen davranış

Sayfa yerel sunucudan açılıyor, arkada demo koşusu dönen bir menü geliyor. "KOŞ!" ya da Boşluk ile koşu başlıyor.
Fener kuşu, okyanusta kıvrılan dev bir canlının sırtında koşuyor. Parkur dalgalanıyor, virajda yatıyor, iniş ve çıkış
yapıyor. İlk ~260 m'de yalnız ışık dizileri, tek kristaller ve tam sıra diken/kemer çıkıyor; ilk koşularda ekranda
"↑ ZIPLA", "↓ KAY", "← → ŞERİT DEĞİŞTİR" ipuçları beliriyor. İlk çarpmada ölmüyorsun, sendeliyorsun (♥ boşalır,
10 sn sayar). İkinci çarpmada ya da boşluğa düşünce koşu bitiyor. Oyun sonu ekranında skor, mesafe, ışık, rekor,
koşu özeti ve görev durumu var; Boşluk ya da düğmeyle aynı kipte tekrar başlıyor. Menüde ışık harcanıyor (kostüm,
atölye), görevler ve başarımlar görünüyor. "GÜNÜN PARKURU" herkese aynı parkuru veriyor. Önceki rekor mesafen
parkurda parlayan bir kapı olarak duruyor.

Bunların hepsi başsız Edge ile, gerçek Intel UHD ekran kartında çalıştırılıp ekran görüntüsüyle incelendi; girişler
CDP üzerinden klavye ve işaretçi olaylarıyla verildi **[ölçüm]**.

## 1. Referans alınan oyunlar

Türün bilinen dört oyunu. Bilgiler herkese açık inceleme ve analiz yazılarından ve genel bilgiden. Hiçbiri bu gece
oynanmadı; ayrıntılar "doğrulanmadı" sayılmalı.

| Oyun | Güçlü yön | Zayıf yön |
|---|---|---|
| Subway Surfers | Çok okunaklı üç şerit, cömert hata payı, kalıcı skor çarpanı veren görev setleri, güçlendirme süresi yükseltmeleri, günlük hedefler, sürekli yenilenen temalar | Çekirdek hiç değişmez; uzun vadeli motivasyon büyük ölçüde koleksiyon ve etkinliğe dayanır |
| Temple Run 2 | Dönüşler, eğim, ara bölümlerle tempo değişimi; gerilim hissi | Eğerek şerit değiştirme herkese uymaz; daha stresli, hata affı az |
| Sonic Dash | Hız hissi, görsel şov, patron karşılaşmaları | Yüksek hızda okunabilirlik düşer, "dağınık" bulunur |
| Minion Rush | Mizah, kostümler, mini oyun ve patronlar, çok çeşitli ortam | Lisanslı içeriğe bağlı; ilerleme sistemleri kalabalık |

Tasarım analizlerinden alınan ortak ders: basit ve okunaklı çekirdek, aynı anda üç dönen görev, kalıcı yükseltmeler,
günlük geri dönüş kancası. Bu fikirlerden esinlenildi; ad, görsel, karakter, seviye alınmadı.

Kaynaklar: [Game World Observer: Subway Surfers oynanış analizi](https://gameworldobserver.com/2016/06/24/subway-surfers-gameplay-analysis),
[Udonis: Subway Surfers dersleri](https://medium.com/udonis/subway-surfers-lessons-from-the-record-breaking-mobile-game-8a0d26635945),
[Game Developer: oyuncuyu tutmanın 10 yolu](https://gamedeveloper.com/design/10-ways-to-retain-your-players),
[Medium: Temple Run, Minion Rush ve sonsuz koşu türü](https://medium.com/game-design-fundamentals/temple-run-minion-rush-and-the-genre-of-endless-runners-46de1c6623e8),
[Beebom: Subway Surfers benzeri oyunlar](https://beebom.com/endless-runner-games-like-subway-surfers-android),
[GamesRadar: en iyi sonsuz koşu oyunları](https://gamesradar.com/best-endless-runners).

## 2. Rakiplerle karşılaştırma (10 ölçüt)

| # | Ölçüt | Durum | Açıklama |
|---|---|---|---|
| 1 | Oynanış mekanikleri ve döngü | **Denk (çekirdek) / geride (çeşit)** | Şerit, zıplama, kayma, havada hızlı iniş, boşluk, hareketli engel, dört güçlendirme, kombo, kıl payı, sendeleme, ışık yağmuru var. Araç, ara bölüm, patron, ikinci hareket katmanı yok. |
| 2 | Grafik, animasyon, görsel kalite | **Geride** | Düşük poligon ve renkli; canlı gibi dalgalanan parkur özgün ve göze hoş. Modeller ilkel geometri, doku yok, animasyon kodla ve basit. |
| 3 | Arayüz ve kullanım kolaylığı | **Denk'e yakın** | Tek ekran menü, öğretici ipuçları, duraklatma, ses düğmesi, klavye + kaydırma, dar ekran yerleşimi. Ayarlar ekranı ve erişilebilirlik seçenekleri yok. |
| 4 | İlerleme ve ödüller | **Geride** | 3 dönen görev, günlük görev, rütbe çarpanı, 9 başarım, 15 yükseltme seviyesi, 5 kostüm (1 gizli). Ticari oyunlarda yüzlerce açılabilir içerik var. |
| 5 | Zorluk dengesi | **Denk'e yakın** | Geçilebilirlik testle kanıtlı; alıştırma bölümü ve sendeleme var. Yalnız bot modelleriyle ayarlandı. |
| 6 | Oyuncuyu tutma | **Geride, ama bir alanda özgün** | Günlük görev + Günün Parkuru + rekor kapısı. Seri ödülü, etkinlik, sıralama tablosu yok. |
| 7 | Tekrar oynanabilirlik | **Geride** | Her koşu farklı tohum, 3 bölge, günlük sabit parkur. Bütün içerik usta oyuncuda ~40 dk, ortalama oyuncuda ~1 saatte tükeniyor **[ölçüm, bot modeli]**. |
| 8 | İçerik çeşitliliği | **Geride** | 4 engel türü, 12 dizilim kalıbı, 3 bölge, 1 karakter. |
| 9 | Para kazanma / ücretsiz oynanabilirlik | **Kıyaslanamaz (oyuncu açısından ileride)** | Gerçek para, reklam, enerji sistemi yok; her şey oynayarak açılıyor. Ticari model test edilemedi. |
| 10 | Performans | **İleride (bu donanımda)** | Intel UHD'de 60 kare/sn, ~43 çizim çağrısı, 7-12 MB JS yığını, tek dosya **[ölçüm]**. Telefonda ölçülmedi. |

### Üstün olabileceğimiz yerler (kural 2)

- **Uygulandı: rekor kapısı.** Önceki en uzak mesafen parkurda fiziksel, parlayan bir kapı olarak duruyor; geçince
  kutlama çıkıyor. İncelediğim kaynaklarda rakiplerin rekoru koşu içinde dünyada gösterdiğine dair bir şey bulamadım
  (doğrulanmadı). Çözdüğü sorun: sıradan ve hırslı oyuncu koşu ortasında somut, yakın bir hedef görüyor. Doğrulama:
  çekirdek testi olayı ölçüyor, tarayıcıda kapı görüntülendi.
- **Uygulandı: Günün Parkuru.** Herkese aynı, tarihe bağlı tohumla üretilen parkur; günlük en iyi skor ve deneme
  sayısı tutuluyor. Çözdüğü sorun: hırslı oyuncu aynı parkurda ustalaşabiliyor; yayıncı izleyicisine "aynı parkuru sen
  de dene" diyebiliyor. Ölçüm: hırslı model aynı parkurda 510k → 784k → 902k ilerledi; keşifçi 18k-45k arasında.
- **Zaten güçlü: hafiflik ve adil ekonomi.** Dahili grafikte 60 kare/sn; harcamak skoru artırıyor, hayatta kalmayı
  satın aldırmıyor.
- **Öneri (uygulanmadı):** Günün Parkuru'nda kendi en iyi koşunun hayaletiyle yarış. Oyun belirlenimci olduğu için
  yalnız eylem listesini saklamak yeter, ucuz. Hırslı ve yayıncının "kendini geçme" sorununu çözer.
- **Öneri:** bölge geçişlerinde kısa anlatı anları ve toplanabilir "anı" parçaları (hikâye seven için).
- **Öneri:** canlının yüzgeçleri üstünden giden ikinci bir rota (keşifçi için).
- **Öneri:** renk körü dostu engel renkleri ve tek tuş kipi (erişilebilirlik).

## 3. Oynanış simülasyonu: sekiz ayrı oynanış

Yöntem **[ölçüm]**: `test/profil-sim.mjs`, oyunun kendi çekirdeğini (`index.html` içindeki `<script id="core">`)
penceresiz ve hızlandırılmış koşturur. Her profil ayrı bir oynatıcıdır ve şu özellikleri farklıdır:

- **İleriyi görme süresi** ve **karar aralığı** (beceri).
- **Dikkatsizlik:** her yaklaşan engeli belli bir olasılıkla hiç fark etmeme. Bu insan hatasını taklit eder.
- **Risk tarzı:** "son ana kadar bekle" ya da "erken kaç".
- **Işık kovalama.**
- **Toplam oyun süresi** ve **oturum uzunluğu.**
- **Koşular arası kararlar:** mağaza politikası, Günün Parkuru'nu oynama sıklığı.

Profiller aynı kalıcı kayıt (görev, cüzdan, başarım) üzerinde art arda koşar. Aynı profillerden dördü tarayıcıda da
gerçek oyunla (`?bot=1&profil=acemi|siradan|hirsli|gosteris`) oynatıldı. Menü, mağaza, dokunmatik, duraklatma, ses,
bozuk kayıt ve pencere boyutu akışları da betikle sürüldü.

| Profil | Beceri ve tarz | Koşular arası kararlar |
|---|---|---|
| sıradan | 0,93 sn görüş, %16 dikkatsizlik, ışık toplar | 3 koşuluk kısa oturumlar, mağazaya bakmaz |
| acemi | 0,83 → 1,3 sn görüş, %30 → %12 dikkatsizlik (koşu koşu öğrenir), %3 gereksiz tuş | 5 koşuluk oturum, mağazaya bakmaz |
| hırslı | 1,4 sn görüş, %2 dikkatsizlik, en iyi rota | koşuların yarısı Günün Parkuru; her koşudan sonra en pahalıyı alır |
| hikâye | 1,05 sn görüş, %10 dikkatsizlik, ışık kovalamaz, rahat | bölgeleri ve olayları görmek ister, mağazaya bakmaz |
| keşifçi | 1,05 sn görüş, %12 dikkatsizlik, %2 rastgele tuş | her sistemi bir kez dener: en ucuz kostüm, her yükseltmeden 1 seviye; her 3 koşuda bir Günün Parkuru |
| çok harcayan | 1,07 sn görüş, %11 dikkatsizlik | her koşudan sonra alabildiği en pahalıyı alır |
| ücretsiz/idareli | aynı beceri (adil kıyas için) | 3000'lik hedef kostüme kadar biriktirir, sonra yalnız en ucuz yükseltme |
| yayıncı | 1,2 sn görüş, %5 dikkatsizlik, hamleyi son ana bırakır | gösterişli an peşinde, mağazaya bakmaz |

Çok harcayan ile idareli bilerek aynı beceride. Böylece aradaki fark yalnız ekonomi kararlarından geliyor.

### Son ölçümler (tur 3 sonrası)

| Profil | Hedefi | Koşu / süre | İlk koşu | Ortanca koşu | <30 sn | Işık/dk | Görev | Başarım | Gösteri/dk | Sistem | 3. bölge | Bitiş nedenleri |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| sıradan | kısa molada birkaç koşu | 9 / 12.7 dk | 1921 m, 114 sn | 1334 m, 83 sn | %33 | 446 | 12 | 6/9 | 9.8 | 14 | 1. koşu (1.6 dk) | kemer 4, boşluk 3, kristal 2 |
| acemi | oyunu öğrenmek | 25 / 15.2 dk | 498 m, 35 sn | 483 m, 35 sn | %44 | 153 | 7 | 1/9 | 7.8 | 14 | görmedi | kristal 12, diken 8, boşluk 3, kemer 2 |
| hırslı | rekor ve günün parkurunda ustalık | 7 / 67.5 dk | 15000 m, 583 sn | 15000 m, 581 sn | %0 | 559 | 42 | 9/9 | 25.5 | 16 | 1. koşu (1.7 dk) | test sınırı 7 |
| hikâye | bütün bölgeleri ve olayları görmek | 33 / 32.7 dk | 681 m, 48 sn | 689 m, 48 sn | %18 | 187 | 13 | 5/9 | 13.7 | 14 | 22. koşu (20.3 dk) | kemer 13, boşluk 8, diken 5, kristal 5, kirpi top 2 |
| keşifçi | her sistemi, gizli içeriği bulmak | 21 / 30.8 dk | 575 m, 41 sn | 1117 m, 74 sn | %14 | 377 | 19 | 6/9 | 11.6 | 16 | 2. koşu (2.3 dk) | kemer 9, kristal 6, boşluk 4, kirpi top 1, diken 1 |
| çok harcayan | her şeyi hemen satın almak | 22 / 43.3 dk | 4735 m, 239 sn | 1502 m, 95 sn | %9 | 412 | 26 | 8/9 | 12.1 | 15 | 1. koşu (1.7 dk) | kemer 11, boşluk 7, diken 2, kristal 2 |
| ücretsiz/idareli | biriktirip en pahalı kostümü almak | 20 / 41.9 dk | 4229 m, 218 sn | 2027 m, 122 sn | %0 | 382 | 21 | 8/9 | 11.3 | 15 | 1. koşu (1.7 dk) | kemer 8, boşluk 7, kristal 4, diken 1 |
| yayıncı | izlenesi anlar, kıl payları | 17 / 31.1 dk | 1472 m, 94 sn | 1708 m, 106 sn | %6 | 240 | 16 | 7/9 | 21.9 | 14 | 3. koşu (4.2 dk) | kristal 7, boşluk 4, kemer 3, diken 3 |

| Profil | Mağaza kararları | Yükseltme (mık./çift/hız) | Açılan kostümler | Skor/sn: yükseltme öncesi → sonrası | Günün parkuru denemeleri |
|---|---|---|---|---|---|
| sıradan | hiç almadı | 0/0/0 | - | 216 (yükseltme yok) | - |
| acemi | hiç almadı | 0/0/0 | - | 44 (yükseltme yok) | - |
| hırslı | kostüm:mor, kostüm:kor, kostüm:gece, yükseltme:magnet×5, yükseltme:x2×5, yükseltme:boost×5 | 5/5/5 | gece (9.7 dk), kor (9.7 dk), mor (9.7 dk), altin (9.7 dk) | 520 → 1368 | 510k 784k 902k |
| hikâye | hiç almadı | 0/0/0 | - | 85 (yükseltme yok) | - |
| keşifçi | kostüm:gece, kostüm:kor, yükseltme:magnet, yükseltme:x2, yükseltme:boost, kostüm:mor | 1/1/1 | gece (0.7 dk), kor (2.6 dk), mor (11.4 dk) | 245 → 378 | 18k 41k 22k 45k 33k 39k 38k |
| çok harcayan | kostüm:mor, kostüm:kor, kostüm:gece, yükseltme:magnet×5, yükseltme:x2×4, yükseltme:boost×4 | 5/4/4 | mor (4 dk), gece (7.4 dk), kor (7.4 dk) | 297 → 384 | - |
| ücretsiz/idareli | kostüm:mor, yükseltme:magnet×4, yükseltme:x2×4, yükseltme:boost×4 | 4/4/4 | mor (5.9 dk) | 323 → 388 | - |
| yayıncı | hiç almadı | 0/0/0 | - | 142 (yükseltme yok) | - |

"Gösteri/dk": kıl payı, parçalama, ışık yağmuru, rekor kapısı, sendeleme, güçlendirme, mücevher ve kilometre taşı
olaylarının dakikadaki sayısı. "Sistem": profilin dokunduğu ayrı mekanik ya da menü sayısı. "Test sınırı":
hırslı modelin koşuları 15 km'de kesildi, yoksa tek koşu tüm süreyi yiyordu. Hırslının skor/sn artışı yükseltmelerle
birlikte rütbe çarpanını da içerir.

Bitiş nedenlerinde kemerin öne çıkması büyük olasılıkla modelden geliyor: kemer üç şeridi birden kapattığı için
"fark etmeme" orada her zaman çarpma demek. Bunu gerçek bir okunabilirlik sorunu diye yazmadım.

## 4. Sekiz oyuncu profili: değerlendirme ve puanlar

Puanlar 10 üzerinden: genel / eğlence / kullanım kolaylığı / ilerleme tatmini / tekrar oynama isteği. Ölçülen
kısımlar yukarıdaki tablolardan; eğlence ve istek puanları **[yargı]**.

| Profil | Ne yaptı, nasıl ayrıştı | Genel | Eğlence | Kolaylık | İlerleme | Tekrar | En büyük sorun | Öneri |
|---|---|---|---|---|---|---|---|---|
| Sıradan | 12,7 dk'da 9 koşu, ortanca 83 sn; ilk görevini 13. saniyede, ilk güçlendirmeyi 39. saniyede aldı; 6 başarım | 6 | 6 | 8 | 6 | 6 | Koşuların üçte biri 30 sn'den kısa; kısa molada bu kadar erken ölüm moral bozar | İlk 300 m'de oyuncuya göre ayarlanan zorluk |
| Acemi | 25 koşu, ortanca 35 sn; 4. koşuda ilk kez 500 m'yi geçti; ölümlerin %80'i kristal ve diken | 5 | 5 | 7 | 5 | 5 | Koşuların %44'ü 30 sn'den kısa, üçüncü bölgeyi hiç görmedi | Seçmeli "yavaş başlangıç" ya da ilk 3 koşuda daha uzun alıştırma |
| Hırslı | 7 uzun koşu, hiç düşmeden 15 km sınırına; Günün Parkuru'nda 510k → 902k; her şeyi ~10. dk'da açtı, yükseltmeleri ~40 dk'da bitirdi; 9/9 başarım | 6 | 6 | 8 | 7 | 6 | Zorluk tavanı düşük: model 34 m/sn'de 40 km gidiyor; mağaza erken tükeniyor | Günün Parkuru'nda hayaletle yarış, geç oyun için yeni dizilimler |
| Hikâye | 33 kısa koşu, ortanca 48 sn; ikinci bölgeyi 1,7 dk'da, üçüncüyü 20 dk'da gördü; 13,7 gösteri/dk | 4 | 5 | 8 | 4 | 4 | Anlatı bir menü cümlesi, bölge adları ve "kükreme" olayından ibaret | Bölge geçişlerinde kısa anlatı anları, toplanabilir anı parçaları |
| Keşifçi | 16 ayrı sisteme dokundu (en yüksek); 3 kostüm, her yükseltmeden 1 seviye, 7 Günün Parkuru denemesi; gizli kostümü bulamadı | 5 | 5 | 8 | 6 | 5 | Gizli içerik az (1 kostüm + mücevher); gizli kostüm 6000 m ister | Alternatif rota, gizli bölge; gizli kostümün ipucu artık gösteriliyor |
| Çok harcayan | 43 dk'da 22 koşu; her şeyi aldı (yalnız gizli kostüm hariç, yükseltmeler 5/4/4); skor/sn 297 → 384 (+%29) | 5 | 5 | 8 | 6 | 4 | Harcayacak şey ~45 dk'da bitiyor | Kozmetik çeşitliliği (iz efekti, fener rengi) |
| Ücretsiz/idareli | 3000'lik hedef kostümü 5,9. dk'da aldı; sonra yükseltmeler 4/4/4; harcayanla 40 dk sonunda neredeyse aynı güçte (388 ve 384 skor/sn) | 6 | 5 | 8 | 7 | 5 | Yok denecek kadar az; biriktirmek cezalandırılmıyor | Böyle kalmalı: ödeme duvarı yok |
| Yayıncı | 17 koşu, ortanca 106 sn; 21,9 gösteri/dk (diğerlerinin neredeyse iki katı), 495 kıl payı | 6 | 7 | 8 | 5 | 6 | Anı kaydetme ya da paylaşma yok | Rekor anının tekrar oynatması, fotoğraf kipi; Günün Parkuru paylaşılabilir hedef olarak zaten var |

Ekonomi notu (6 ve 7. profiller): gerçek para yok ve eklenmeyecek. Kazanç ortalama oyuncuda dakikada ~380-450 ışık.
En pahalı kostüm 3000, her yükseltme hattı toplam 6200, hepsi ~23.200. Gerçek para gerektiren kısım test edilemedi.
Ticari bir sürüm için yalnız öneri: yalnız kozmetik satılmalı, yükseltmeler oynayarak açılır kalmalı, enerji ya da
bekleme süresi konmamalı.

## 5. Tespit edilen sorunlar (önem sırasıyla) ve yapılanlar

| # | Önem | Sorun (nasıl bulundu) | Yapılan | Sonuç |
|---|---|---|---|---|
| 1 | Oynanışı bozan | Zikzak dizilimi yüksek hızda iki şerit birden atlatıyordu; paylı bot 10 tohumun 9'unda 4,7-7,9 km'de ölüyordu (geçilebilirlik testi) | İki şeritlik geçişte araya pay | 10 tohum × 12 km: **0 ölüm** |
| 2 | Oynanışı bozan | Acemi model ilk koşuda 55 m, ortanca 11 sn; tek hata ölüm demekti (tur 1 sim.) | Sendeleme (ilk çarpma affedilir), ilk 260 m alıştırma bölümü, engel aralığı ilk 300 m'de %25 geniş | Aynı modelle ilk koşu 1640 m, ortanca 32 sn |
| 3 | Hata kontrolü | Kayıtta `up: null` gibi yanlış türler istisna atabilirdi (kod incelemesi) | Her alanın tür denetimi | 8 bozuk kayıt türü testte, 3'ü tarayıcıda: hata yok |
| 4 | Deneyim | Kıl payı neredeyse hiç tetiklenmiyordu (hırslı model 20 koşuda 50) | Son anda yapılan hamle de kıl payı sayılıyor | Gösterişçi modelde 16 → 1195 (10 koşu) |
| 5 | Denge | Usta için tavan düşüktü (hız 29 m/sn'de sabit) | 5 km sonrası 34'e tırmanma; sendeleme süresi zorlukla 10 → 18 sn; boşluklar 400 m'den sonra | Kısmen: model yine 40 km gidiyor (bkz. çözülmemiş) |
| 6 | Deneyim | Acemi ve hikâye seven dünyanın çoğunu göremiyordu (acemi 15 dk'da 2. bölgeyi görmedi) | Bölge uzunluğu 1200 → 800 m | Acemi 2. bölgeyi gördü (8,8 dk); hikâye 2. bölgeyi 6,4 → 1,7 dk'da gördü |
| 7 | Uzun vade | Harcayan model ~40 dk'da her şeyi bitiriyordu | Yükseltme 150 → 200 × 2^seviye; kostümler 400 / 1200 / 3000 | Harcayan 43 dk'da hâlâ eksik; idareli hedefine 3,6 → 5,9 dk. Hırslı yine ~40 dk'da bitiriyor |
| 8 | Keşif | Gizli kostümün nasıl açılacağı yazmıyordu | Tıklanınca başarım adı ve koşulu gösteriliyor | Tarayıcıda tıklandı: "Sırt Ustası başarımıyla açılır — Tek koşuda 6000 m koş" |
| 9 | Görsel | Boşluk batmış platform gibi görünüyordu; fener halesi patlıyordu; dar ekranda sağ üst sayılar güneşin üstünde okunmuyordu (ekran görüntüleri) | Boşlukta gövde çizilmiyor + uyarı direkleri; hale küçültüldü; HUD'a yarı saydam zemin | Yeni görüntülerde düzeldi |
| 10 | Tutma | Geri dönüş kancası yalnız günlük görevdi | Günün Parkuru ve rekor kapısı (üstünlük özellikleri) | Testte ve tarayıcıda doğrulandı (günün tohumu, afiş, oyun sonu ve menüde günlük en iyi; kapı görüntülendi) |

Şişirme denetimi (kural 5), eklenen her ek mekanik ve gerekçesi:

- **Rütbe çarpanı:** görevleri anlamlı kılıyor.
- **Mücevher:** keşifçiye zor erişilen ödül; 9 başarımdan birinin hedefi.
- **Işık yağmuru:** her ~1 km'de tempo kırıyor; yayıncının gösteri anı.
- **Sendeleme:** acemi sorununu çözüyor.
- **Rekor kapısı ve Günün Parkuru:** üstünlük özellikleri.

Değer katmayan bulup çıkardığım bir mekanik olmadı.

## 6. Yeniden test: ilk ve son

Aynı ölçüt, aynı model. Tur 1'deki dört eski model insandan iyi oynuyordu (dikkatsizlik yoktu); sayıları yalnız kendi
aralarında kıyaslanmalı.

| Ölçüm | İlk | Son |
|---|---|---|
| Geçilebilirlik (paylı bot, 10 tohum × 12 km) | 9 ölüm | **0 ölüm** |
| Acemi (eski model) ilk koşu / ortanca | 55 m / 11 sn | 1640 m / 32 sn (tur 1 sonrası) |
| Sıradan (eski model) ortanca | 272 m / 20 sn | 2832 m / 158 sn (tur 2 sonrası) |
| Gösterişçi (eski model) kıl payı, 10 koşu | 16 / 20 koşu | 1195 |
| Acemi (yeni model) 2. bölgeyi görme | hiç | 17. koşu, 8,8 dk |
| Hikâye (yeni model) 2. bölge | 7. koşu, 6,4 dk | 2. koşu, 1,7 dk |
| Yayıncı (yeni model) 3. bölge | 6. koşu, 8 dk | 3. koşu, 4,2 dk |
| İdareli hedef kostüm süresi | 3,6 dk | 5,9 dk |
| Bozuk kayıtla açılış | denenmemişti | 8 tür testte + 3 tür tarayıcıda, hata yok |
| Kare hızı (4 dk bot koşusu, tarayıcı) | 60 kare/sn, 1 yavaş kare | 60 kare/sn (en düşük saniye 57), 2 yavaş kare |
| JS yığını (4 dk) | 8,0-9,1 MB | 7,2-12,4 MB, sürekli artış yok |
| Konsol hatası | 0 | 0 |

## 7. Genel başarı puanı

Sekiz profilin genel puan ortalaması **5,4 / 10** **[yargı, ölçümlere dayalı]**.

- **Güçlü:** sağlam ve adil çekirdek, kanıtlanmış geçilebilirlik, dahili grafikte akıcı performans, özgün "canlı
  parkur" fikri, oyuncu dostu ekonomi.
- **Zayıf:** içerik derinliği, görsel kalite, anlatı, uzun vadeli hedefler.

Bir gecelik tek dosyalık prototip için iyi; ticari türdeşlerin belirgin biçimde gerisinde.

## 8. Henüz çözülmemiş eksikler

- **Zorluk tavanı:** usta model 34 m/sn'de 40 km gidebiliyor. Gerçek ustalar için geç oyun yeterince zor olmayabilir.
  Yeni dizilim türleri gerektirir, bu gece yapılmadı.
- **Erken ölüm:** sıradan ve acemi modellerde koşuların %33-44'ü 30 sn'den kısa. Oyuncuya göre ayarlanan zorluk
  önerildi, uygulanmadı. Bot modeli olduğu için gerçek oranın ne olduğu bilinmiyor.
- **Görsel kalite** ticari oyunların altında: ilkel geometri, doku yok, karakter animasyonu basit.
- **İçerik az:** tek karakter, 4 engel türü, 3 bölge; araç, patron, ara bölüm yok.
- **Anlatı** yok denecek kadar az.
- **Tutma:** seri ödülü, sıralama tablosu, hayaletle yarış yok.
- **Ayarlar ekranı** (ses seviyesi, tuş atama, renk körlüğü) yok.
- **Çevrimdışı çalışmıyor:** three.js CDN'den geliyor.

## 9. Yapılamayan testler

- Gerçek insanların oynayıp eğlenip eğlenmediği. Sekiz profil bot modeli ve yargıyla değerlendirildi; bot modelleri
  insan değildir.
- Sesin kulakla kalitesi. Yalnız ses bağlamının çalıştığı ve çıkış seviyesi ölçüldü (RMS ort. 0,033).
- Gerçek para harcaması: oyunda yok, eklenmedi.
- Gerçek dokunmatik cihaz, telefon performansı, Chromium dışı tarayıcılar.
- Görünür pencerede kare hızı. Başsız kipte aynı ekran kartıyla ölçüldü.

## 2b eki. Varsayımsal harcama senaryosu (18 Ara 2026)
**Para ne satın alırdı?**
- **Işık paketi** (oyun içi para): Atölye yükseltmelerini erken açar, yani güç satar. Yükseltmeler mıknatıs, çift puan ve hız patlaması sürelerini uzatır; 3×5 seviye, toplam 18 600 ışık.
- **Kostümler:** Yalnız görünüm. 3 kostüm, toplam 4 600 ışık; gizli kostüm satılamaz.
- **Yeniden canlanma ve bekleme atlama:** Oyunda karşılığı yok (bekleme sayacı ve canlanma yok); uydurulmadı.

Üç düzey aynı beceriyle oynatıldı: aynı bot ayarı ve aynı parkurlar, her düzey 90 dk. Fark yalnız cüzdana eklenen ışık.
- Bedava hiçbir şey eklemez.
- Az harcayan ilk sıkıcı beklemede (3 koşu üst üste alım yoksa) bir kez 3 000 ışık ekler.
- Bol harcayan sınırsız ekler ve her şeyi hemen alır.

| Ölçüm (`node test/harcama-sim.mjs`) | Bedava | Az harcayan | Bol harcayan |
|---|---|---|---|
| İlk açılım | 1 dk | 1 dk | 0 dk |
| Yarısı (9/18) | 7 dk | 7 dk | 0 dk |
| Hepsi (18/18) | 58 dk (~3 oturum) | 54 dk | 0 dk |
| En uzun bekleme | 12 dk (son, 3 200'lük yükseltmeler) | 12 dk | yok |
| Ortanca skor (90 dk) | 53 005 | 53 005 | 49 865 |
| Ortanca mesafe, ilk 10 koşu | 1 799 m | 1 799 m | 1 535 m |
| 90 dk sonunda rütbe | 13 | 13 | 12 |

**Yanıtlar:**
- **Bedava oynayan duvara çarpıyor mu?** Hayır. Her şeye yaklaşık 1 saatte ulaşıyor. En uzun bekleme 12 dk ve oyunun sonunda.
- **Az harcayan ne zaman alım yapmak isterdi?** Tek alım isteği son pahalı yükseltmelerde doğuyor. Kazancı 4 dk. Bu sıkıcı bir bekleme değil, makul bir kısayol (ölçüm).
- **Harcama adil mi?** Bol harcayanın skor ve mesafe üstünlüğü yok: ölçülen fark gürültü içinde, hatta biraz geride. Yükseltmeler yalnız güçlendirme süresini uzatıyor; beceri belirleyici kalıyor. Satılan güç küçük ve adil.
- **Bol harcayan için oyun ne kadar sürer?** Açılım ekonomisi 0. dakikada bitiyor. Geriye görevler ve rütbe (sınırsız), rekor ve günün parkuru kalıyor. Kıtlık kalkınca da oyun koşu becerisiyle sürüyor (akıl yürütme).

**Asıl bulgu:** Bedava oyuncu da 1 saatte her şeyi alıyor. Sonrasında ışık birikiyor ama harcanacak yer kalmıyor. Bu, bölüm 8'deki "içerik derinliği" eksiğini doğruluyor. Öneri: ışığa uzun vadeli bir kullanım (örneğin rütbeyle açılan yeni kostüm katmanı) eklemek.
- `index.html` değiştirilmedi; öneri olarak bırakıldı.

Gerçek insanın gerçek parayla nasıl davranacağı test edilemedi.

## Rekabet incelemesi eki (18 Ara 2026, akşam)

Ayrıntı `REKABET.md`. Bu değerlendirmenin "oynanmadı" diye geçen rakip satırları bu turda kaynağından okundu.
Üç tarayıcı rakibi (Neon Runner, Neon Rooftop Runner 3D, Gaddar Runner) gerçek girdiyle oynandı.

Değişen yerler:
- **Ölçüt 5, zorluk dengesi:** boşluk da ilk hata affına girdi. 8 profilde boşluk ölümü 36 → 11; usta profil
  değişmedi [ölçüm].
- **Ölçüt 4, ilerleme:** oyun sonunda biriken ışığın neye yettiği ve kostüm/atölye kısayolu gösteriliyor.
  - Gerçek girdili 5 dk oynayışta ilk koşudan sonra 503 ◆ boşta duruyordu [ölçüm].
- **Ölçüt 10, performans:** "ileride" artık karşılaştırmalı ölçümle destekleniyor.
  - Aynı makinede Pırpır 56-57 kare/sn, Neon Rooftop Runner 3D 6-15 kare/sn [ölçüm].
- **Bölüm 8'e ek:** arayüz yalnız Türkçe; İngilizce seçenek önerildi (büyük iş).
- Genel puan değişmedi (5,4) [yargı]: iki değişiklik küçük. Puanı yerinden oynatacak işler (içerik, dil, görsel)
  büyük işler olarak önerildi.

## Görsel yenileme sonrası not (19.12.2026)
- HUD yazı kontrastı açık gökte 1.1–2.0'dan 4.5–5.8'e çıktı. Menüler 640x360'ta kaydırmasız (REKABET.md §9).
- Oynanış ve denge değişmedi; profil ölçümleri geçerli. Kare hızı 57 → 57.

