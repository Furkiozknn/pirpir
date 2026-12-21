# Pırpır — Rekabet incelemesi (18 Aralık 2026)

Süreç: `_ortak\REKABET-INCELEMESI.md`. Ölçümler **[ölçüm]**, yorumlarım **[yargı]** diye ayrıldı.
Rakip sayfaları ve yorumlar WebSearch/WebFetch ile okundu (alt ajan, yalnız okuma). Tarayıcıda oynanan oyunlar başsız
Edge'de CDP üzerinden **gerçek tuş ve fare olaylarıyla** oynandı.

## 1. Referans

- Paylaşım (@i.salikov, `threads.com/@i.salikov/post/DhDMTZMkSBt`): **açılamadı**, iki adres de giriş duvarı döndürdü.
- Bilinen özet: dokunaç üstünde koşan korsan maymun, 3D sonsuz koşu, tek HTML. Oynanabilir bağlantı yok.
- Karşıladığımız: üçüncü şahıs kamera, dev canlının sırtında üç şeritli koşu, toplama, tek HTML.
- Karşılamadığımız: paylaşımın görsel cilası (doku, karakter animasyonu). Bunu görmeden ölçemiyorum.

## 2. Rakipler

| Rakip | Platform, fiyat | Döngü ve içerik | İlerleme | Puan / yorum | Kaynak | Durum |
|---|---|---|---|---|---|---|
| Neon Runner (aguier) | itch.io HTML5, istediğin kadar öde | 3 şerit, zıpla/kay, kristal ve jeton, sprint. 6 karakter, 6 bölge, 8 engel, 6 güçlendirme. Tek HTML, three.js r160 | Karakter açma, kalıcı yükseltme, günlük 3 görev ve seri, günlük meydan okuma | Yok | aguier.itch.io/neon-runner | **Oynadım** (90 sn) |
| Neon Rooftop Runner 3D (Apex Arcade) | itch.io HTML5, ücretsiz | 3 şerit, bariyer, boşluk, tabela altından kayma, jeton, kıl payı bonusu. Tek çarpmada ölüm | Sayfada yok | Yok | apex-arcade.itch.io/neon-rooftop-runner-3d | **Oynadım** (90 sn) |
| Gaddar Runner (Türkçe) | itch.io HTML5, ücretsiz | three.js şerit koşusu, çift zıplama, kayma, hataya atlayan kovalayıcı. Kolay/Orta/Zor seçimi | Sayfada yok | Yok | gaddar-baba.itch.io/gaddar-runner | **Oynadım** (90 sn) |
| Polyrun (küçük indie) | Steam, ücretsiz, mikro işlem yok | 3D sonsuz koşu, skor küpleri, güçlendirme, bölünmüş ekran PvP | Oyun içi parayla kostüm, liderlik tablosu | %90 olumlu, 20 yorum | store.steampowered.com/app/1097870 | Yalnız sayfası ve 9 yorum |
| World Sprint | Steam, 2,99 $ | Koşu/zıpla/kay, 6 seviye | 5 yükseltme, karakter ve evcil hayvan, yerel liderlik | 1 yorum | store.steampowered.com/app/4121040 | Yalnız sayfası |
| Subway Surfers | iOS/Android, ücretsiz + satın alma | Tren rayında 3 şerit, kaykay, jetpack, Dünya Turu etkinlikleri | Görev setleri, kostüm, etkinlik | 4,6 / 3,9 milyon (App Store) | apps.apple.com/us/app/subway-surfers/id512939461 | Yalnız sayfası |
| Temple Run 2 | iOS, ücretsiz + 10 satın alma | Dönüşlü parkur, 4 dünya, güçlendirmeler | Karakter açma, liderlik, çevrimdışı | 4,5 / 497 bin (App Store) | apps.apple.com/us/app/temple-run-2/id572395608 | Yalnız sayfası ve 29 yorum |

Oturum süresi yalnız Neon Runner devlog'unda var: 1-5 dk. Diğerlerinde sayfada yok.

### Oynayınca görülenler (rakipler) [ölçüm]

- **Neon Runner:** arayüz yalnız Çince (itch sayfası İngilizce). Menüde 16 istatistik, günlük görevler, 5 düğme.
  - Görmeden basılan tuşlarla koşu 19-31 m'de bitti (tek çarpmada ölüm).
  - Yeniden başlama anında. İlk koşu sonunda "ilk koşu" başarımı çıktı.
  - Görsel sade: karanlık zemin, düz renkli koridor.
- **Neon Rooftop Runner 3D:** menüde kontrol tablosu ve "One hit ends the run!" yazıyor; altta bir reklam düğmesi var.
  - Oyunun kendi sayacı bu makinede **6-15 kare/sn** gösterdi; 80 sn'de 23 m gidildi. Pırpır aynı makinede 56-57 kare/sn.
- **Gaddar Runner:** Türkçe. Menüde zorluk seçimi ve tuş simgeleri var; koşu "YAKALANDIN!" ekranıyla bitti.
  - Ağaçlı yol, kovalayıcı, can göstergesi.

## 3. Oyuncu yorumları

Örneklem **küçük: yaklaşık 47 yorum**.
- Temple Run 2: 25 + 4
- Polyrun: 9
- Subway Surfers: 4 ve arama özetleri (ikincil kaynak)
- World Sprint: 1
- itch.io: 8

Steam yorum API'si, Google Play ve Reddit açılamadı. Eğilim gösterir, istatistik değildir.

| | Madde | Kaç yorumda (kaba) | Kaynak |
|---|---|---|---|
| Övülen | Kolay öğrenilen, bağımlılık yapan oynanış | ~12 | justuseapp.com/en/app/572395608/temple-run-2/reviews; steamcommunity.com/app/1097870/reviews |
| Övülen | Hızlı tepki veren kontroller, akıcılık | ~4 | aynı |
| Övülen | Sürekli yeni harita, karakter ve etkinlik | ~6 | aynı; App Store Subway Surfers |
| Şikâyet | Reklam (her koşu sonunda, sesli, donduran) | ~9 | justuseapp (Temple Run 2) |
| Şikâyet | Para duvarı ve harcanacak yeri olmayan oyun parası | ~5 | App Store Temple Run 2 |
| Şikâyet | Hata, takılma, kaydırmanın algılanmaması, ilerleme kaybı | ~6 | justuseapp (Temple Run 2) |
| İstenen | Hız sınırının kalkması, patron/hikâye, yeni harita, bulut kaydı, tuş ataması | her biri 1-3 | aynı; Polyrun |
| Bırakma | Reklam, karmaşıklaşan menü, tekrar ve yenilik eksikliği, aşırı zor etkinlik görevi | 1-4 | aynı |

- Polyrun yorumlarından biri: "Good, simple fun. The concept is not new" (Steam).
- Küçük itch oyunlarında yorum yok ya da tek kelime. Kullanılabilir görüş çıkmadı.

## 4. Kendi oyunum: yayındaki sürüm, gerçek girdi [ölçüm]

`https://furkiozknn.github.io/pirpir/`, temiz profil, 1280x720, başsız Edge. Girdi gerçek CDP tuş ve fare olayı.

Kararı oyunun kendi planlayıcısı veriyor (insan modeli):
- 0,2 sn karar aralığı
- 1,2 sn ileri bakış
- engellerin %12'sini fark etmeme
- 100 ms tepki gecikmesi

**Bu bir insan değil.** İlk iki denemede model hatalıydı:
- 230 ms gecikme ve kare kare planlama: 18 koşunun tamamı alıştırma bölümünde bitti.
- Bu sonuç sürücünün kusuruydu; değerlendirmede kullanılmadı.

5 dakikalık oturum (`test/surucu-pirpir.js`, `test/gercek-girdi.mjs`):
- **İlk 30 sn:** menü tek bakışta anlaşılıyor (KOŞ düğmesi, kontrol satırı); ipuçları engel gelince çıkıyor (↑ ZIPLA, ↓ KAY, ← →).
  - **İlk ödül 11. sn'de:** günlük görev tamamlandı (+300 ◆). 17. sn'de ikinci görev geldi.
- **İlk koşu:** 31 sn, 417 m, **boşluğa düşerek** bitti. "İlk çarpma affedilir" kuralı boşlukta geçerli değildi.
- **5 dakika:** 10 koşu, koşu süresi 21-42 sn, en iyi 589 m.
  - Ölümler: 4 kemer, 3 diken, 2 boşluk, 1 kristal.
  - 56-57 kare/sn, konsol hatası 0.
- **Takıldığı yer:** oyuncu 10 koşu boyunca "TEKRAR KOŞ" döngüsünde kaldı, menüye hiç dönmedi.
  - İlk koşu sonunda cüzdanda 503 ◆ vardı: bir kostüm (400) ve bir yükseltme (200) almaya yetiyordu.
  - Oyun sonu ekranı bunu söylemiyordu. Rakip yorumlarındaki "harcanacak yeri olmayan para" şikâyetinin bizdeki karşılığı bu.
- **"Bir daha" anları:** "REKOR MESAFENİ GEÇTİN!" kapısı (3 kez), 500 m kilometre taşı, kombo ×5 [yargı].

### Yan yana

| An | Rakipte | Bizde |
|---|---|---|
| Hata affı | Rooftop ve Neon Runner tek çarpmada bitiyor | İlk çarpma affediliyor, boşluk dahil (bu turda düzeltildi) |
| Yeniden başlama | Neon Runner anında | 1 sn ölüm animasyonu, Space ya da TEKRAR KOŞ |
| Oyun sonu | Neon Runner: 7 istatistik ve iki düğme | Skor, görev durumu, rekor ve bu turdan sonra harcanabilir ödül |
| Kare hızı, Intel UHD | Rooftop 6-15 kare/sn | 56-57 kare/sn |
| Dil | Neon Runner yalnız Çince, Rooftop İngilizce, Gaddar Türkçe | Yalnız Türkçe |

### Yayın sayfası (itch.io)

- 4 ekran görüntüsü, video ya da GIF yok, açıklama Türkçe ve 9 cümle.
- Etiketler: 3D, Endless Runner, Low-poly. Yorum yok.
- Neon Runner sayfası somut sayılar veriyor (6 karakter, 6 tema, 8 engel). Bizde de sayı var ama yalnız Türkçe.

## 5. Fark tablosu

### Eklenmeli
| Madde | Kanıt | Etki | İş | Risk |
|---|---|---|---|---|
| Oyun sonunda "ışığın neye yetiyor" satırı ve kostüm/atölyeye bağlantı | Kendi oynayış: 10 koşu menüye dönülmedi, 503 ◆ boşta. Yorum: harcanacak yer yok (~5) | İlk 5 dakikada ilk kalıcı ödül, kostüm ve atölye görünür olur | Küçük | Oyun sonu ekranı uzar (960x540'ta denenecek) |
| İngilizce dil seçeneği | itch.io kitlesi uluslararası; Neon Runner'da yalnız Çince arayüz, sayfa İngilizce | Erişim | Büyük (tüm metinler) | Metin taşmaları |
| Günün Parkuru'nda kendi en iyi koşunun hayaleti | Neon Runner'da da günlük meydan okuma var; hayalet ayırt edici olur [yargı] | Hırslı ve yayıncı için tekrar nedeni | Orta-büyük | Çizim yükü, kayıt boyutu |
| Kayıt kodu dışa/içe aktarma | Yorum: ilerleme kaybı, bulut kaydı yok (~2) | Tarayıcı verisi silinince ilerleme kurtulur | Orta | Bozuk kod (fixProfile zaten onarıyor) |

### Çıkarılmalı ya da sadeleştirilmeli
| Madde | Kanıt | İş |
|---|---|---|
| Yok. Menü kalabalık değil (Neon Runner'da 16 istatistik, 5 düğme var). Bozulmayan şeyi kısmayacağım | Kendi oynayış: ilk 30 sn'de ne yapılacağı anlaşılıyor | — |

### Düzeltilmeli
| Madde | Kanıt | Etki | İş | Risk |
|---|---|---|---|---|
| Boşluk "ilk hata affı"nın dışındaydı | Kendi oynayış: ilk koşu boşlukta bitti. Profil ölçümü: 8 profilde 36 boşluk ölümü | Kural tutarlı olur, yeni oyuncu ilk koşuda daha uzun kalır | Küçük | Oyun kolaylaşır (usta profil ölçülecek) |
| Kemer ölümleri en sık neden (10 ölümün 4'ü) | Kendi oynayış (model) | Bilinmiyor: modelin geç kalması olabilir | — | İnsan verisi olmadan dokunmadım |

### Üstün olabileceğimiz alan
- **Zayıf donanımda akıcılık:** aynı makinede bizde 56-57, Rooftop'ta 6-15 kare/sn **[ölçüm]**.
- **Reklamsız ve ücretsiz:** rakip yorumlarında en çok şikâyet edilen şey reklam.
- **Önerim (sayfa metni, ana oturum için):** itch.io kısa açıklamasına İngilizce bir satır. Örnek:
  "Free, no ads, runs at 60 fps on integrated graphics — ride a giant sea creature's back."
  Kodda yapılacak iş yok; sayfa ana oturumun.

### İlk 5 (önem sırası)
1. Oyun sonunda harcanabilir ödül ve bağlantı (küçük) — **uygulandı**
2. Boşlukta da ilk hata affı (küçük) — **uygulandı**
3. Sayfaya İngilizce kısa açıklama ve "reklamsız, 60 kare/sn" vurgusu (küçük, sayfa işi) — **önerildi**, ana oturumun
4. İngilizce dil seçeneği (büyük) — önerildi
5. Günün Parkuru hayaleti (orta-büyük) — önerildi

## 6. Uygulananlar ve sonuç

Yedek: `_yedek\sonsuz-kosu_20261218-163755_rekabet-oncesi.zip`.

**1. Oyun sonu harcama satırı** (`#oShop`, `shopNote()`, `openShop()`)
- Işık bir ödüle yetiyorsa satır şöyle görünür: "600 ◆ yetiyor: Gece Mavisi kostümü +3 · KOSTÜM VE ATÖLYE ›".
  - Tıklanınca menü açılır, kostüm kartı 2 sn parlar.
- Yetmiyorsa: "Sonraki ödül: … · 200 ◆ (sende 120)".

**2. Boşlukta ilk hata affı**
- Denge yerindeyse düşen oyuncu sıçrar ("SON ANDA SIÇRADIN!") ve denge gider. Denge yokken boşluk eskisi gibi öldürür.
- Çekirdek testine iki kontrol eklendi.

8 profil ölçümü, önce → sonra (`test/sonuc/profil8-rekabet-once.txt`, `-sonra.txt`) [ölçüm, bot modeli]:

| Profil | Ortanca koşu (sn) | 30 sn altı koşu % | Boşluk ölümü / tüm ölüm | En iyi (m) |
|---|---|---|---|---|
| sıradan | 83 → 83 | 33 → 33 | 3/9 → 1/9 | 3928 → 4000 |
| acemi | 35 → 33 | 44 → 42 | 3/25 → 2/24 | 1127 → 1089 |
| hırslı | 581 → 581 | 0 → 0 | 0/7 → 0/7 | 15000 → 15000 |
| hikâye | 48 → 50 | 18 → 26 | 8/33 → 3/34 | 2910 → 2708 |
| keşifçi | 74 → 101 | 14 → 7 | 4/21 → 0/15 | 4559 → 6765 |
| çok harcayan | 95 → 116 | 9 → 11 | 7/22 → 2/18 | 5787 → 6000 |
| idareli | 122 → 116 | 0 → 5 | 7/20 → 2/19 | 5351 → 6000 |
| yayıncı | 106 → 135 | 6 → 7 | 4/17 → 1/15 | 4786 → 5322 |

Boşluk ölümü toplamda 36'dan 11'e indi. Usta (hırslı) profil değişmedi; oyun tepede kolaylaşmadı.

Acemi ve sıradan profillerin ortanca süresi değişmedi [yargı]:
- Bu profiller çoğunlukla kristal ve dikende ölüyor.
- Hikâye ve idareli profillerdeki küçük düşüşler aynı tohumlarda farklı dallanmadan geliyor; tek tohumlu ölçüm gürültülü.

### Doğrulama [ölçüm]

- **Çekirdek testleri:** tümü geçti, iki yeni boşluk kontrolü dahil (70 sn).
- **Gerçek girdi, 960x540, yerel sunucu:** koşu 1576 m'de bitti.
  - Oyun sonu satırı göründü; gerçek fare tıklaması menüyü açtı ve kostüm kartı parladı. Konsol hatası 0.
- **Oyun sonu yerleşimi:**
  - Eski sürüm, 960x447 görünür alan: içerik 471 px'ti, başlık üstten kesiliyordu (önceden vardı).
  - Yeni satır ilk hâliyle bunu 500 px'e çıkardı. Kısa ekran sıkıştırması ve tek satırlık metinle sonuç:
    - 960x540: 540 px, kaydırma yok
    - 960x447: 459 px, başlık ve iki düğme görünür
    - 390x700: kaydırma yok
- **Boşluk, tarayıcıda (960x540):** oyuncunun önüne tek boşluk kondu ve tuşa basılmadı.
  - Ekranda "SON ANDA SIÇRADIN! Denge 10 sn sonra döner" çıktı, koşu sürdü, denge göstergesi "♡ 10" oldu.
  - Konsol hatası 0.

## 7. Önerilip yapılmayanlar
- İngilizce dil seçeneği (büyük).
- Günün Parkuru hayaleti (orta-büyük).
- Kayıt kodu dışa/içe aktarma (orta).
- itch.io sayfasına İngilizce satır ve GIF (sayfa işi; yayın ana oturumun).

## 8. Test edilemeyenler
- Gerçek insan oyuncu. Kendi oynayışım planlayıcıya dayalı bir model, rakipleri ise görmeden basılan tuşlarla oynadım.
  - Rakiplerin zorluğu ve eğlencesi hakkında bu yüzden yargı yazmadım.
- Steam yorum API'si, Google Play, Reddit ve Threads referansı açılamadı.
- Telefon, gerçek dokunmatik ve ses.

## 9. Görsel yenileme (6b, 19 Aralık 2026)

- **Yön:** "Siluet + sis katmanları". Sıcak şeftali ufkun önünde koyu erik-lacivert uzak kemer siluetleri, sisle üç derinlik katmanı, nane yol ve altın ışık tohumları. Oyun içi yazılar koyu erik rozetlerin üstünde.
- **Ders (fikir düzeyi):**
  - Koşu oyunlarında oyuncunun gözü yola kilitli. Uzak plan yalnız derinlik ve hız hissi vermeli, dikkat çekmemeli.
  - Eski görünüşte sis neredeyse beyazdı. Uzak kemerler gökle aynı açıklıkta olduğu için derinlik okunmuyordu.
  - Açık gök üstündeki beyaz/sarı HUD yazıları da kayboluyordu.
- **Palet (tema tablosu `THEMES`, tek yer):**
  - Şafak Körfezi teması: tepe `#3d6ee0` (eski `#3f8fff`), ufuk `#ffd6b4` (eski `#ffe6c8`), sis `#f2c8b2` (eski `#f7dcc6`).
  - Siluet rengi `#2e1f52`, temanın tepe rengine %25 karışıyor. Kemerler sis rengine üç oranda karışıyor (yakın %78, orta %60, uzak %42). Diğer iki tema da aynı kuralla siluet kazanıyor.
  - HUD rozeti `rgba(34,22,62,.62)`. Afiş, bildirim ve parlama yazılarında koyu erik kontur (`#3a2266`).
- **Kontrast [ölçüm, açık gök #e2daf0 üstünde]:**

  | Öğe | Eski | Yeni |
  |---|---|---|
  | Skor (beyaz) | 2.0 | 5.8 |
  | Işık sayısı (sarı) | 1.5 | 4.5 |
  | Güç etiketi (yeşil) | 1.1 | 4.6 |
  | Afiş (krem) | 1.2 | kontura karşı 12.1 |

- **Menü sığması [ölçüm, başsız Edge]:**

  | Pencere | Ana menü önce | Ana menü sonra | Oyun sonu önce | Oyun sonu sonra |
  |---|---|---|---|---|
  | 1280x720 | sığıyor | sığıyor | sığıyor | sığıyor |
  | 960x540 | kayıyordu (623/540 px) | sığıyor, %84 | sığıyor | sığıyor |
  | 640x360 | kayıyordu (854/360 px) | sığıyor, %88 | kayıyordu (459/360 px) | sığıyor, %92 |

  - Yöntem: kısa pencerede (≤420 px) az önemli satırlar gizleniyor (alt başlık, başarım listesi, tuş ipucu). Görev ve kostüm kartları yan yana diziliyor. Kalan taşma `fitOvl` ile orantılı küçültülüyor. Kaydırma yok.
  - Gizlenen başarım listesi 640x360'ta menüde görünmüyor. Başarım açılınca oyun içinde yine bildirim çıkıyor.
- **İki kişi kipi:** yok. Sonsuz koşu tek kişilik.
- **Önce/sonra görüntüleri:** `ekran/v6b-once-*.jpg`, `ekran/v6b-sonra-*.jpg` (menü 960x540 ve 640x360, oyun, oyun sonu 640x360).
- **Kare hızı:** önce 57, sonra 57 (başsız Edge, 1280x720, aynı tohum).
- **Konsol hatası:** 0. Çekirdek testleri geçti.
- **Test edilemeyen:** Intel UHD gerçek pencere, telefon dokunmatiği, renk körlüğü simülasyonu.

## 10. Fıskiye (içerik, 19 Aralık 2026)
Kalan en değerli eksik engel çeşidiydi: dört engelin hepsi sabitti, zamanlama gerektiren yoktu. Fıskiye eklendi (ayrıntı DURUM.md). Ölçülen: geçilebilirlik bozulmadı, kare hızı 57.
