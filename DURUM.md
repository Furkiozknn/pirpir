# Pırpır: Dalgasırtı Koşusu — Durum

Tarayıcıda çalışan 3D sonsuz koşu prototipi. Tek dosya: `index.html` (satır içi CSS + JS, derleme yok).
three.js 0.160.0, `three/` klasöründen importmap ile yüklenir (v0.8.1'den beri; internet gerekmez).

Son güncelleme: 18 Aralık 2026 sabahı. **Tahmini tamamlanma: %85.** 1-5. aşamaların hepsi var ve doğrulandı.
Değerlendirme süreci (3 tur) tamamlandı. Kalan %15: içerik derinliği, görsel kalite, anlatı, geç oyun zorluğu.

Değerlendirme: `_ortak\DEGERLENDIRME.md` süreci 17-18 Aralık 2026'da uygulandı
(genel puan 5,4/10, yargıya dayalı).

Son yedek: `..\_yedek\sonsuz-kosu_20261218-064325_degerlendirme-sonrasi.zip` (72 dosya,
`_ortak\yedekle.ps1` ile doğrulandı; bu satır yedekten sonra eklendi, gerisi yedekle aynı). Değerlendirme öncesi
yedek: `sonsuz-kosu_20261217-235027_degerlendirme-oncesi.zip`.

## Rekabet incelemesi (18 Aralık 2026, akşam)

7 rakip incelendi, 3'ü tarayıcıda gerçek girdiyle oynandı. Yayındaki sürüm gerçek tuş ve fare
olaylarıyla 5 dk oynatıldı. İki değişiklik yapıldı:
- Oyun sonu ekranında ışığın neye yettiğini gösteren satır (`#oShop`). Tıklanınca kostüm ve atölye paneli açılır.
- Boşluk da "ilk hata affı"na girdi: denge yerindeyse düşen oyuncu sıçrar ve denge gider. 8 profilde boşluk ölümü
  36 → 11, usta profil değişmedi.

Yedek: `_yedek\sonsuz-kosu_20261218-163755_rekabet-oncesi.zip`. Önerilen sürüm **v0.2.0**.
README sürüm notu önerisi: "v0.2.0: oyun sonunda harcanabilir ödül ve kostüm/atölye kısayolu; boşluğa düşüş de ilk
hata affına girdi."

## Android öncesi düzeltmeler (23 Aralık 2026, v0.15.0)

- Arka plana geçince ses bağlamı durur, dönünce yalnız ses açıksa sürer (`ortak.js`).
- Her parmak `pointerId` ile izlenir; ikinci parmağın kaydırması kaybolmaz.
- Çizim yoğun ekranda 2 kata kadar keskin başlar, `Core.Olcek` hıza göre indirir. Galaxy Tab A7'de 1200x1747 ve 1999x948, iki yönde 60 kare.
- Menüye çıkınca ve arka plana geçince ışık, görev ve rekor kaydedilir (`Game.aktar`, `cik`, `biriktir`).
- Devam deyince 3 saniye geri sayım (`sayim` durumu). Telefon dönünce koşu durur.
- Dar ve yatay ekranda köşede tek ayar düğmesi; bütün düğmeler en az 48 piksel; sığmayan menü kayar.
- Günlük görev menüde, koşu başında ve dönüşte tarihe yeniden bakar. Hata iletisi sade; ayrıntı konsolda.
- Kaynaklar ekranında three.js, martı kaydının değişiklik notu ve lisans adresi var. Müziğin içindeki kapak resmi çıkarıldı, ses birebir aynı.
- Tarayıcıda dokunuşla 102 denetim geçti: 8 ekran boyu, iki dil, menü, koşu, duraklama, oyun sonu, geri tuşu.

## Nasıl çalıştırılır

```powershell
cd sonsuz-kosu
python -m http.server 8101
```

Sonra tarayıcıda `http://localhost:8101/` adresini aç.

- **Klavye:**
  - ← → (A/D): şerit değiştir
  - ↑ / W / Boşluk: zıpla
  - ↓ / S: kay (havadayken hızlı iniş)
  - P / Esc: duraklat
  - M: ses
  - F: kare hızı göstergesi
  - Enter / Boşluk: menüden ya da oyun sonundan başlat
- **Dokunmatik / fare:** kaydır (sola, sağa, yukarı, aşağı); kısa dokunuş zıplar.
- **Hata ayıklama parametreleri:**
  - `?bot=1`: otomatik oynatıcı, ayrı kayıt anahtarı kullanır
  - `&profil=acemi|siradan|hirsli|gosteris`: oyuncu modeli
  - `?fps=1`, `?seed=N`, `?start=METRE` (ileriden başla), `?theme=0|1|2`
  - `?aa=0`: kenar yumuşatma kapalı
  - `?scale=sabit`, `?ses=1`

## Tema ve dünya (özgün)

Pırpır, başında fener taşıyan küçük bir fener kuşu. Okyanusun üstünde kıvrılarak süzülen dev canlı Dalgasırtı'nın
sırtında koşup ışık tohumu topluyor. Parkur canlının omurga halkalarından oluşuyor: gerçek zamanlı dalgalanıyor, virajda
yatıyor, yüzgeçlerini çırpıyor, ufukta gövdesinin başka kıvrımları sudan çıkıyor. Boşluklarda canlı suya dalıyor. Üç
bölge 800 m'de bir yumuşak geçişle değişiyor: Şafak Körfezi, Günbatımı Akıntısı, Kutup Gecesi (yıldız, kutup ışığı,
parlayan süsler). Ara sıra canlı kükrüyor: parkur daha güçlü dalgalanıyor ve ışık yağmuru başlıyor.

## Çalışan özellikler (hepsi çalıştırılarak doğrulandı)

**Oynanış:**
- Üç şerit, zıplama, kayma ve havada hızlı iniş; zıplama ve kayma tamponu.
- Hız 13 → 29 m/sn'ye çıkıyor, 5 km'den sonra 34'e kadar tırmanıyor.
- Üç sabit engel: diken (zıpla), kemer (kay), kristal (şerit değiştir).
- Boşluklar (uyarı direkleriyle) ve yuvarlanan kirpi top.
- Virajlı ve inişli çıkışlı prosedürel parkur. Her zaman geçilebilir olduğu testle kanıtlı.
- İlk 260 m alıştırma bölümü.
- Sendeleme: ilk çarpma affediliyor (boşluğa düşüş dahil: son anda sıçrar), denge 10-18 sn'de geri geliyor.

**Toplama ve puan:**
- Işık toplama ve nadir mücevher (+10).
- Dört güçlendirme: mıknatıs, kalkan (boşlukta geri sektirir), çift puan, hız patlaması (engel parçalar, boşluk
  üstünden uçurur).
- Kombo çarpanı (×5'e kadar) ve kıl payı bonusu (son anda kaçış).
- Işık yağmuru olayı ve 500 m kilometre taşları.

**İlerleme:**
- 3 dönen görev ve günlük görev.
- Rütbe: her 3 görev skor çarpanını +0,2 artırır.
- 9 başarım.
- Harcanabilir ışık cüzdanı.
- 5 kostüm (1'i gizli, başarımla açılır, ipucu gösterilir).
- Atölye: mıknatıs, çift puan ve hız patlaması süresi, 5'er seviye.

**Üstünlük özellikleri:**
- Rekor kapısı: önceki en uzak mesafen parkurda parlayan bir kapı olarak duruyor.
- Günün Parkuru: herkese aynı, tarihe bağlı parkur; günlük en iyi ve deneme sayısı tutuluyor.

**Kayıt ve arayüz:**
- `localStorage` kaydı; bozuk ya da eksik kayıt tür tür onarılıyor.
- Duraklatma (P, düğme, sekme gizlenince otomatik), ses düğmesi.
- Dar ve geniş ekran yerleşimi.

**Cila:**
- Karakter animasyonu kodla: koşu, zıplama, kayma, düşme, devrilme; atkı, fener ve kanat hareketi.
- Kamera sarsıntısı, şerit değiştirirken yatma, hıza bağlı görüş açısı.
- Parçacıklar, fener halesi, gölge lekesi.
- Gökyüzü shader'ı (yıldız, kutup ışığı) ve köpüklü düşük poligon deniz.
- Kayalar, bulutlar, ufuk kıvrımları.
- WebAudio ile prosedürel ses efektleri; bölgeye göre akor ve tını, hıza göre tempo değiştiren müzik.
- Ana menü (arkada demo koşusu), oyun sonu ekranı (koşu özeti ve harcanabilir ödül satırıyla), öğretici ipuçları.
- Kare hızı göstergesi ve otomatik çözünürlük ölçekleme.

## Testler

`test/` klasöründe:

- `node test/core.test.mjs`: çekirdek mantık (pencere açmaz); `index.html` içindeki `<script id="core">` bloğunu
  ayıklar. Kapsadıkları:
  - yol sınırları, üretim değişmezleri, belirlenimcilik
  - geçilebilirlik
  - tam oyun
  - kayıt, satın alma, 8 bozuk kayıt türü
  - Günün Parkuru, rekor kapısı
- `node test/profil-sim.mjs`: sekiz oyuncu profilinin hızlandırılmış simülasyonu (sonuçlar `test/sonuc/`).
- `node test/tavan.mjs`: usta modelin sınırsız koşuda ulaştığı tavan.
- `sh test/kilitli.sh --url ... [--stepsfile adimlar-*.json]`: ortak kilidi alıp başsız Edge'i CDP ile sürer.
  Konsol hatalarını, ekran görüntüsünü ve `window.__stats` değerlerini toplar; zamanlı adımlar çalıştırır.
  Görüntüler `test/out/` altına yazılır.
- `node test/kilit.mjs` ve `python test/yedekle.py`: ortak kilit ve yedek betiklerinin Node/Python eşdeğerleri.
- `node test/gercek-girdi.mjs --url ... --driver test/surucu-*.js`: oyunun bot kipini kullanmadan gerçek CDP tuş/fare
  olaylarıyla oynatır. Sürücüler: `surucu-pirpir.js` (insan modeli), `surucu-dogrula.js` (oyun sonu satırı),
  `surucu-rakip.js` (rakip oyunlar).

### Ölçümler (bu makinede, başsız Edge, ANGLE / Intel UHD / Direct3D11, 1280×720)

| Ölçüm | Sonuç |
|---|---|
| Çekirdek testleri | Tümü geçti (82 sn) |
| Geçilebilirlik | 10 tohum × 12 km; çarpışma kutusu 0,35 m şişirilmiş, 0,2 sn'de tek hamle yapabilen bot: **0 ölüm** |
| Tarayıcıda kesintisiz bot koşusu | **4 dakika, 4747 m, 0 ölüm, 0 konsol hatası** |
| Kare hızı | **60 kare/sn** (en düşük saniye 57; 14.363 karede 40 ms'yi aşan 2 kare) |
| Bellek (JS yığını) | 7,2-12,4 MB arasında iniş çıkış, sürekli artış yok |
| Çizim yükü | ~43 çizim çağrısı, ~29.000 üçgen, ölçek 1,0, kenar yumuşatma açık |
| Usta model tavanı (Node) | 4 koşunun 3'ü 40 km sınırına ulaştı (34 m/sn), 1'i 12,4 km'de boşlukta |
| Klavye, dokunma, duraklatma, ses düğmesi | Betikle doğrulandı (dokunma sentetik işaretçi olayıyla) |
| Bozuk kayıt | Bozuk JSON, yanlış türler, `null`: üçünde de menü hatasız açıldı |
| Pencere boyutu | 600×900 ve 1600×520'ye anlık geçiş: tuval doğru boyutlandı, hata yok |
| Art arda tıklama / tuş yağmuru | 25 başlat, 21 duraklat, 40 tuş, 15 tekrar: hata yok |
| Ses | Bağlam çalışıyor, sıralayıcı ilerliyor, çıkış RMS ort. 0,033 (kulakla dinlenmedi) |

İncelenen ekran görüntüleri:
- menü (geniş ve dar)
- üç tema
- oyun sonu
- boşluk, rekor kapısı, ışık yağmuru, kalkan ve mıknatıs
- dar ve geniş oyun ekranı

## Başarısız olan / sorunlu

- `_ortak\kilit.ps1` ve `yedekle.ps1` bu makinede doğrudan çalışmıyor (PowerShell betik ilkesi). Kilit için aynı
  protokolü uygulayan `test/kilit.mjs` kullanıldı (aynı klasör, sahip dosyası, eşikler). Yedek, ortak yönergenin izin
  verdiği gibi yalnız o çağrı için `-ExecutionPolicy Bypass` ile alındı.
- Uygulamanın yerleşik tarayıcı araçları bu oturumda yoktu. Doğrulama kurulu Microsoft Edge'in başsız kipiyle yapıldı
  (geçici profil, iş bitince kapatıldı ve silindi). Ekran kartı gerçek donanım.

## Bekleyen / eksik

- Geç oyun zorluğu: usta model 34 m/sn'de 40 km gidebiliyor; yeni geç oyun dizilimleri gerek.
- Sıradan ve acemi modellerde koşuların üçte biri ile yarısı 30 sn'den kısa; oyuncuya göre ayarlanan zorluk yok.
- Modeller ilkel geometri birleşimi; doku ve el yapımı animasyon yok.
- İçerik: tek karakter, 4 engel türü, 3 bölge. Araç, patron ve ara bölüm yok.
- Anlatı çok az. Hayaletle yarış, sıralama tablosu, seri ödülü ve ayarlar ekranı yok.
- Yalnız Türkçe; itch.io kitlesi için İngilizce seçenek önerildi (büyük iş).
- Çevrimdışı açılması için bir hizmet çalışanı (PWA) yok; three.js artık depodan gelir.

## Test edilemeyenler

- Sesin kulağa nasıl geldiği.
- Gerçek dokunmatik cihaz ve gerçek telefon performansı; Chromium dışı tarayıcılar.
- Gerçek insanların eğlenip eğlenmediği. Zorluk ve profiller bot modelleriyle ölçüldü; bot insan değildir.
- Görünür pencerede kare hızı (başsız Edge aynı ekran kartını kullanıyor ama pencere bileşimi yok).

## Varsayımlar

- Bot modellerindeki dikkatsizlik oranları insan hatasının kaba bir taklidi. Sıradan model ortanca ~80-90 sn
  koşacak biçimde seçildi; gerçek oyuncu verisi yok.
- Günün Parkuru tarihi oyuncunun yerel saatine göre belirleniyor; farklı saat dilimlerindeki oyuncular gün dönümünde
  farklı parkur görebilir.
- "Herkese aynı parkur" yalnız aynı oyun sürümünde geçerli; üretim kodu değişirse parkur da değişir.

## Referans türe yakınlık (dürüst değerlendirme)

Paylaşımdaki türün ana hatları karşılanıyor:
- karakterin arkasından üçüncü şahıs kamera
- okyanusun üstünde kıvrılan dev bir canlının sırtında üç şeritli koşu
- jeton toplama, engel ve boşluklardan kaçış
- stilize ve çok renkli görünüm
- tek HTML dosyası

Mekanik sayısı paylaşımdaki "18"i geçiyor (~30). Kıvrılan, dalgalanan, virajda yatan, boşlukta suya dalan canlı
parkur bu oyunun en güçlü ve en özgün yanı. Bu makinede 60 kare/sn akıyor.

Geride kalan yanlar görsel zenginlik (doku, karakter modeli ve animasyon kalitesi) ve içerik çeşitliliği. Ticari
türdeşlerin yanında açıkça bir prototip gibi duruyor; oynanış döngüsü ise eksiksiz ve test edilmiş durumda.

## Görsel yenileme (19.12.2026)
- "Siluet + sis katmanları": uzak kemerler üç sis katmanında koyulaşıyor. Şafak Körfezi teması daha derin renkli. HUD koyu rozetli, afiş/bildirim konturlu.
- Menüler 960x540 ve 640x360'ta kaydırmasız (önce kayıyordu).
- Önerilen sürüm **v0.3.0**. README satırı: "v0.3.0: siluetli uzak plan, okunur HUD; menüler küçük pencerede kaydırmasız sığıyor."
- Yedekler: aşağıda.
- Görsel yenileme sonrası: `_yedek\sonsuz-kosu_20261219-024259_gorsel-yenileme.zip`. Değişiklik öncesi ayrı yedek alınmadı; önceki hâl git'teki v0.2.0 sürümüdür.
- İkon değişmedi (elmas ışık tohumu yeni görünüşle uyumlu); kapak, afiş ve 4 ekran görüntüsü yeniden üretildi.

## Yeni engel: Fıskiye (19.12.2026)
- Neden: REKABET'te engel çeşidi dörtle sınırlıydı ve hepsi sabit zamanlıydı; zamanlama okuması isteyen engel yoktu.
- Kural: 600 m'den sonra tek ve çift engel kalıplarında kristal yerine çıkar; payı mesafeyle artar, en çok %45. 1,5 sn döngü; 0,55'i açık (su sütunu, çarpar), kalanı kapalı (içinden geçilir). Kapalıyken içinden geçmek kıl payı sayılır. Ölüm nedeni: "Fıskiye seni savurdu".
- Görünüm: hep görünen taban halkası + açılırken fışkıran, kapanırken çöken yarı saydam su sütunu. Oturumdaki ilk üç fıskiyede kısa açıklama şeridi.
- Test: `node test/core.test.mjs` geçti; 8 km'de 27 fıskiye, ilki ~1100 m; açıkken çarpar, kapalıyken geçilir; paylı bot 10 tohum × 12 km'de ölmedi (fıskiye "tam" sayıldı, üç şerit kapanmıyor).
- Tarayıcı (başsız Edge, bot, 1280x720): 6 fıskiye öne yerleştirildi, bot hepsini geçti (ölüm 0), 57 kare/sn, hata 0. Açık sütun ve kapalı taban ekranda okunuyor.
- Test edilemeyen: insan oyuncu için 1,5 sn döngünün zorluğu; açıklama şeridi yalnız kod incelemesiyle doğrulandı (bot kipinde gösterilmiyor).
- Önerilen sürüm **v0.4.0**. README satırı: "v0.4.0: yeni engel Fıskiye — açılıp kapanan su sütunu; kapanınca içinden geç, kıl payı kazan."
- Yedek: `_yedek\sonsuz-kosu_20261219-042642_fiskiye.zip`.

## Coşku ve müzik (22.12.2026, v0.5.0)
- Neden: geç oyun ustaya kolay, ilk koşular yeni oyuncuya sertti; hız herkese aynıydı.
- Kural: kıl payı, mücevher ve her 100'lük kombo yarım basamak verir (5 basamak; basamak başına hız %3,5, puan %15). 12 sn kazanç olmazsa yavaşça söner. 5. basamakta Taşkın: 10 sn ışıklar çift, sonra 2. basamağa iner. Sendeleme coşkuyu sıfırlar, yol 8 sn boyunca %18'den başlayarak yavaş akar.
- Kolaylık: ilk koşu %10, son üç koşu ortalaması 400 m altındaysa %12, 900 m altındaysa %6 yavaş. Günün Parkuru'nda kapalı.
- Test: `node test/core.test.mjs`; tam coşkuda paylı bot 3 tohum × 8 km'de ölmedi.
- Eski/yeni kıyas (70'er koşu, 4 km sınırlı): acemi model 354 → 369 m, koşu süresi 0,42 → 0,50 dk; sıradan model 1704 → 1569 m, 1,65 → 1,72 dk (fark gürültü düzeyinde; model tepki süresini hesaba katmıyor).
- Ölçüm: benzetimdeki dikkatli model 12 km'de 12 kez taştı ama yine ölmedi; usta için tavan hâlâ insan oyuncuyla denenmeli.
- Müzik: CC0 "Sketchbook 2024-08-07" (Abstraction), hızı koşuyla artar. Model paketi kullanılmadı: kuş, yol ve engeller aynı kodla üretilen düşük çokgenli biçemde, hazır paket karışık dururdu.
- Test edilemeyen: gerçek oyuncu, müziğin kulakla dengesi.

## Dil, ses, paylaşma (v0.6.0, 22.12.2026)
- `ortak.js` + `ceviri.js`. Kodda Türkçe metin anahtardır; yeni metin ekleyince `ceviri` tablosuna İngilizcesi de eklenir (`#` sayı, `{}` herhangi metin, sıra aynı kalmalı).
- Çevrilmemiş metinler: konsolda `Ortak.eksik`.

## v0.6.2 (22.12.2026)
- Telefonda dokunmatik anlatım ve yerleşim, İngilizce arayüzde kalan Türkçeler, ses düzeyi dengesi.
- Dokunmatikte ayrı metin: çeviri tablosunda `DOKUNMA`. Paylaşma düğmesi tıklanarak denendi.

## v0.7.0 (22.12.2026)
- Oyun sonunda en iyi beş koşun (skor, mesafe, tarih).
- Liste: `profile.top`, `game.topRank`.

## v0.7.1 (22.12.2026)
- İngilizcede Türkçe kalan dört görev adı çevrildi.

## v0.7.2 (23.12.2026)
- Tablet düzeltmeleri. Android geri tuşu oyunu duraklatır, sayfadan çıkarmaz; duraklatınca dil ve ses düğmeleri skoru örtmez, menüde sürüm yazar.

## v0.8.0 (23.12.2026)
- Denizde dalgayla sallanan yelkenliler, balıkçı tekneleri ve şamandıralar. Menüdeki sürüm yazısına dokununca hazır varlıkların kaynakları açılır.

## v0.8.1 (23.12.2026)
- Three.js oyunun kendi klasöründen yüklenir; oyun başka bir siteye bağlı kalmadan açılır.

## Ara sahneler (23.12.2026)
- `sahne.js` ortak katman (bantlar, alt yazı, geçme, bir kez kaydı); kareler `index.html` "Ara sahneler" bölümünde, oyunun kendi modelleriyle canlı çizilir. Giriş ilk KOŞ!'ta ve menüdeki HİKÂYE'de; ilk kükreme koşu ortasında bir kez; kapanışta rekor kapısını ilk geçiş ve her yeni bin metre, düşüş yalnız ilk kez. Günün Parkuru'nda ve `?bot=1`'de sahne yok.
- Sahne sırasında koşu durur; kuşun yeri, tohumlar ve kamera sahneden sonra geri konur. Deneme: `__sahne.giris()`, `__sahne.orta()`, `__sahne.son(1)` rekor, `__sahne.son(0)` düşüş.

## v0.9.0 (23.12.2026)
- Kısa ara sahneler: denizden yükselen Dalgasırtı, ilk kükreme, rekor kapısı ve ilk düşüş. Dokunuş ya da tuş hemen geçer; girişi menüdeki Hikâye düğmesi yeniden oynatır.

## Palmiyeli adacıklar (v0.10.0, 23.12.2026)
- `model/ada/` (BOOM, Poly Island, CC0): dört model toplam 24 KB. Palmiye Blender'da 7836 üçgenden 390'a indi; kulübe küçülünce dağıldığı için kullanılmadı.
- `adaKur` iki ada kurar (üç palmiyeli büyük, tek palmiyeli küçük), `updateDecor` onları 165 m'lik karelere dağıtır; yola, kayaya ve tekneye girmez. Çarpışması yoktur, yüklenmezse yalnız kayalar kalır.
- Ölçüm (PC): 63-67 bin üçgen, 56 çizim, 60 kare/sn; öncesi 43-47 bin üçgen.
- Kapak, afiş ve dört ekran görüntüsü yeni görünüşle çekildi.

## v0.10.0 (23.12.2026)
- Denizde palmiyeli adacıklar: kumsal, kayalar ve kıyıya çekilmiş kayıklar. Üç bölgenin ışığına göre renk alırlar.

## v0.11.0 (23.12.2026)
- Gerçek kayıt sesler: dalgalı deniz, ara ara geçen martılar ve suya düşüş.

## Deniz canlıları
- `model/deniz.glb` (45 KB). Kod: `CANLI`, `canliYukle`, `canliAra`, `canliTick`; deneme kancası `window.__canli('yunus')`. Parkurdan en az 30 m uzakta, ada ve teknelerin olmadığı yerde çıkarlar. Dosya gelmezse çıkmazlar.
- Giriş sahnesinin son karesinde yunuslar var.

## v0.12.0 (23.12.2026)
- Denizde yunuslar, balinalar, vatozlar ve köpek balıkları: ara ara su yüzüne çıkıp dalarlar. Yunuslar giriş sahnesinde de var.

## Market
- Kurallar ve ekran `market.js` (yedi web oyununda aynı dosya, asıl testi `yaris/test/market.test.mjs`). Ürünler ve cüzdan oyunun kendi kodunda, `market` başlığı altında.
- Kademe: üründe `kd` (yoksa standart, `n` nadir, `a` altın, `e` efsane). Efsanenin fiyatı `[{}]`, koşulu `kosul()`.
- Para: `profile.wallet` (ışık), `profile.mucevher` (harcanabilir mücevher; `profile.gems` toplam sayaç olarak kalır). Seviye oyunun kendi rütbesi (`rankOf`), `sv()` ile verilir.
- Kostüm ve kademeler yine `owned`, `costume`, `up` içinde; `esitle()` bunları market kaydına, `kaydet()` geri yazar. Eski kayıtta mücevher cüzdanı toplam mücevherle başlar.
- Koşu çantası `cantaAc()`: günün parkurunda ve bot koşusunda kapalı. İkinci nefes çekirdekte `Game.kurtar`.
- Görseller (v0.17.0): `market/<ürün kimliği>.webp` (480x360), para simgeleri `p-isik` ve `p-mucevher`. Hepsi oyunun kendi sahnesinden çekilir: `D:\Claude Code\yayin\araclar\pirpir-market-gorsel.mjs` (yeni ürün eklenince oraya bir kare, `node` ile çalıştır). Gökkuşağında renklerin hepsi tek karede; oyunda sırayla döner. Resim gelmezse eski ikon görünür.
- `market.js` burada öbür web oyunlarındakinden yeni: `gorsel` alanı eklendi. Alan olmayınca çıktı aynı; altı oyunda metin ve yerleşim birebir karşılaştırıldı. Öbür oyunlar bir sonraki sürümlerinde bu kopyayı alabilir.

## v0.13.0 (23.12.2026)
- Market açıldı: kostüm ve atölye buraya taşındı; kalkanlı başlangıç, arkadan rüzgâr, ikinci nefes, iki yeni kostüm ve üç ayak izi eklendi. Mücevher artık harcanabiliyor; ürünlerin rütbe kilidi ve sınırı var.

## v0.14.0 (23.12.2026)
- Market ürünleri standart, nadir, altın ve efsane diye ayrıldı; her kademenin kendi rozeti ve çerçevesi var. Altın Tüy efsane ürün oldu.

## v0.15.0 (23.12.2026)
- Telefonda daha rahat: keskin görüntü, 48 piksellik düğmeler, dar ve yatay ekrana göre yerleşim, iki parmakla kaydırma. Devam deyince üçten geri sayar; arka planda ses susar; menüye çıkınca toplanan ışık ve görevler kalır; günlük görev gece yarısı yenilenir.

## v0.15.1 (23.12.2026)
- İngilizcede Türkçe kalan koşu yazıları çevrildi: mıknatıs, kalkan, çift puan, hız patlaması ve coşku göstergesi.

## Android paketi (23.12.2026)
- Paket adı `io.github.furkiozknn.pirpir`, v0.17.0, sürüm kodu 2 (reklam, satın alma ve Google Play puan penceresi yok; pencereyi 24.12.2026'da kullanıcı çıkarttı, çünkü oyun 9-12 yaşa da açık). Kaynak bu deponun dışında, `D:\Claude Code\android` klasöründe; oyun dosyaları buradan kopyalanır. Oyun tarafındaki kancalar: `Ortak.geri()`, `Ortak.oyunda`, `window.GIZLILIK`.
- Tablet (Galaxy Tab A7, Android 12) denemesi v0.15.1 ile 37/37, v0.16.1 ve v0.17.0 ile 38/38: temiz kurulum, uçak kipinde ilk açılış, geri tuşu, arka plan, zorla kapatma, güncelleme, döndürme, kenar kaydırması, çentik payı, büyük yazı, paylaşma, İngilizce. 20 dakikada 60 kare/sn, 31 derecenin altında.
- v0.17.0 kablosuz tablette denendi: uçak kipi adımı atlandı (pakette internet izni zaten yok). AAB, Google'ın aracıyla (bundletool) parçalara ayrılıp kuruldu, oyun ve market açıldı. Puan penceresi çıkan paket yeniden denendi: geri tuşu, arka plan, kayıt ve çökme sonrası açılış 21/21; ölçüm paketinde ve yüklenecek pakette birer tur sonuna kadar oynandı, pencere çıkmadı.
- Google Play'e yüklenecekler tek klasörde: `D:\Claude Code\android\pirpir\yukleme`. `python -X utf8 yukleme.py pirpir` klasörü yeniden kurar ve Google'ın koşullarına göre denetler. Gizlilik sayfası yayında (24.12.2026): `furkiozknn.github.io/pirpir/gizlilik.html`; 9 yaş ve üstü der (reklamlı sürüm dahil her yerde 9); aynı metin oyunun içinde de var, biri değişirse öteki de değişmeli.
- Elde denenemeyen: gelen arama, dar ve çentikli gerçek telefon, kulaklık çıkınca ses.

## v0.15.2 (23.12.2026)
- En büyük yazı boyunda market başlığındaki sayı kapatma düğmesinin altında kalmaz.

## v0.16.0 (23.12.2026)
- İlk ders yazıları engelden iki üç saniye önce çıkar ve engel geçilene kadar durur; hız ilk 1000 metrede daha çabuk artar. Markette ürün alınca düğme yerinden oynamaz.

## v0.16.1 (23.12.2026)
- Yan tutulan telefonda tur sonundaki Tekrar koş ve Ana menü düğmeleri artık tam görünür, uzun koşu listesi onları aşağı itmez.

## v0.17.0 (24.12.2026)
- Marketteki her ürünün artık oyunun içinden çekilmiş resmi var. Kostümler, ayak izleri ve güçlerin ne yaptığı okumadan anlaşılır; kilit, kademe ve stok resmin üstünde görünür.

## Sonraki güncelleme (liste, 24.12.2026)

23.12.2026 karakter testi ve telefon boyu denemesinden kalanlar. Hiçbiri oyunu bozmuyor; işe başlarken önce hâlâ geçerli mi bak.

- Telefon: tur sonunda "Skoru paylaş", kayan sonuç listesinin üstünde duruyor.
- İki yanı çentikli telefonda (yan) menüdeki ayar düğmesi başlığın ilk harfine geliyor; 960x540 menüde karakter görev panelinin arkasında kalıyor.
- Marketteki "yetiyor" satırı aynı ürün için her seferinde çıkıyor: bir kez çıksın.
- İlk kalp kaybında "bir daha çarparsan koşu biter" yazısı; ilk 15 saniyede bir hız patlaması ya da mıknatıs.
- 1.200 ışık ve üstü kostümlere parça ya da efekt; ilk koşularda bir mücevher garanti.
- Çarpansız mesafe rekoru ana ekranda; 10 başarım + rütbe 20 için "tamamlandı" ekranı; harcamayana rozet.
- 540 px genişlikte "COŞKU! Daha hızlı, daha çok puan" yazısı iki kenara dayanıyor (kesilmiyor): `#banner` için yan boşluk.
