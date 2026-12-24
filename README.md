# Pırpır: Dalgasırtı Koşusu

*English:* free browser game, [play it here](https://furkiozknn.github.io/pirpir/). The menu has a Türkçe/English button.

Tarayıcıda çalışan 3D sonsuz koşu oyunu. Fener kuşu Pırpır, okyanusun üstünde kıvrılan dev canlı Dalgasırtı'nın
sırtında koşar ve ışık tohumu toplar.

A single-file 3D endless runner for the browser, built with three.js.

**Oyna / Play:** https://furkiozknn.github.io/pirpir/ · [itch.io](https://furkiozknn.itch.io/pirpir)

## Kontroller

| Eylem | Klavye | Dokunmatik |
|---|---|---|
| Şerit değiştir | ← → ya da A / D | Sola, sağa kaydır |
| Zıpla | ↑, W ya da Boşluk | Yukarı kaydır ya da kısa dokun |
| Kay / hızlı in | ↓ ya da S | Aşağı kaydır |
| Duraklat | P ya da Esc | Duraklat düğmesi |
| Ses | M | Ses düğmesi |

İlk koşuda kısa bir ders dört hareketi gösterir; ayarlardaki "Nasıl oynanır?" onu yeniden açar. Müzik, efekt sesi, titreşim,
sarsıntı ve dil sol üstteki ayar düğmesindedir. Devam deyince koşu üçten geri sayıp başlar.

## Özellikler

- Üç şerit, zıplama, kayma, boşluklar, hareketli engeller; kıvrılan ve dalgalanan prosedürel parkur
- Güçlendirmeler: mıknatıs, kalkan, çift puan, hız patlaması
- Coşku: kıl payı, mücevher ve uzun kombo canlıyı coşturur; hız ve puan basamak basamak artar, taşınca ışıklar 10 sn çift sayılır. Sendeleyince söner ve yol bir süre yavaşlar
- Yeni başlayana ve kısa koşana biraz daha yavaş yol (Günün Parkuru hariç)
- Çarpınca koşuda bir kez, topladığın 3 mücevherle devam; her gün içi baştan görünen bir hediye kutusu
- Kombo, kıl payı bonusu, görevler, günlük görev, rütbe
- Günün Parkuru: herkes için aynı, tarihe bağlı parkur
- Rekor kapısı: en uzak mesafen parkurda bir kapı olarak durur
- Üç bölge, markette altı kostüm ve atölye yükseltmeleri
- Tekneler, adacıklar ve deniz canlıları dışındaki görseller kodla üretilir; deniz, martı ve sıçrama sesleri kayıttır, öteki efektler üretilir. Müzik: Abstraction (Tallbeard Studios), CC0; bkz. [muzik/KAYNAK.txt](muzik/KAYNAK.txt)

## Market

Koşuda toplanan ışık ve seyrek çıkan mücevherle atölye kademeleri, kalkanlı ya da rüzgârlı başlangıç, ikinci nefes,
altı kostüm ve üç ayak izi alınır. Ürünlerin rütbe kilidi ve sınırı vardır; koşu çantası günün parkurunda çalışmaz.
Gerçek parayla satış yoktur.
Ürünler standart, nadir, altın ve efsane diye ayrılır; efsane parayla alınmaz, yalnız oyundaki bir başarıyla açılır.

## Yerelde çalıştırma

Kurulum gerekmez. Dosyayı bir yerel sunucudan aç:

```
python -m http.server 8101
```

Sonra tarayıcıda `http://localhost:8101/` adresine git. three.js `three/` klasöründedir, internet gerekmez.

Hata ayıklama parametreleri: `?bot=1` (otomatik oynatıcı), `?fps=1` (kare hızı), `?seed=N`, `?theme=0|1|2`.

## Yapı

- `index.html`: oyunun tamamı (satır içi CSS ve JavaScript, derleme adımı yok)
- `test/`: otomatik oynatıcı ve mantık testleri
- `DURUM.md`: durum raporu

## Sürüm

- `v0.19.0`: ekranlar baştan çizildi. Çarpınca Pırpır kendi sahnesine çıkar, görevler dolan resimli halkalar oldu, düğmeler büyüdü, yazılar azaldı. Gökyüzü ve yol her bölgede canlı renklerde. Kayıtların aynen durur.
- `v0.18.0`: ilk koşuda parmağın yolu gösterdiği kısa bir ders; yanlış yapınca kaybetmezsin. Yeni ana sayfa, yedi kutulu günlük hediye, çarpınca 3 mücevherle bir kez Devam et, duraklatmada Baştan başla. Müzik ve efekt sesi ayrı, titreşim ve sarsıntı ayarlanır; kuş dik ekranda kenardan taşmaz.
- `v0.17.0`: marketteki her ürünün artık oyunun içinden çekilmiş resmi var. Kostümler, ayak izleri ve güçlerin ne yaptığı okumadan anlaşılır; kilit, kademe ve stok resmin üstünde görünür.
- `v0.16.1`: yan tutulan telefonda tur sonundaki Tekrar koş ve Ana menü düğmeleri artık tam görünür, uzun koşu listesi onları aşağı itmez.
- `v0.16.0`: ilk ders yazıları engelden iki üç saniye önce çıkar ve engel geçilene kadar durur; hız ilk 1000 metrede daha çabuk artar. Markette ürün alınca düğme yerinden oynamaz.
- `v0.15.2`: en büyük yazı boyunda market başlığındaki sayı kapatma düğmesinin altında kalmaz.
- `v0.15.1`: İngilizcede Türkçe kalan koşu yazıları çevrildi: mıknatıs, kalkan, çift puan, hız patlaması ve coşku göstergesi.
- `v0.15.0`: telefonda daha rahat: keskin görüntü, 48 piksellik düğmeler, dar ve yatay ekrana göre yerleşim, iki parmakla kaydırma. Devam deyince üçten geri sayar; arka planda ses susar; menüye çıkınca toplanan ışık ve görevler kalır; günlük görev gece yarısı yenilenir.
- `v0.14.0`: market ürünleri standart, nadir, altın ve efsane diye ayrıldı; her kademenin kendi rozeti ve çerçevesi var. Altın Tüy efsane ürün oldu.
- `v0.13.0`: market açıldı: kostüm ve atölye buraya taşındı; kalkanlı başlangıç, arkadan rüzgâr, ikinci nefes, iki yeni kostüm ve üç ayak izi eklendi. Mücevher artık harcanabiliyor; ürünlerin rütbe kilidi ve sınırı var.
- `v0.12.0`: denizde yunuslar, balinalar, vatozlar ve köpek balıkları: ara ara su yüzüne çıkıp dalarlar. Yunuslar giriş sahnesinde de var.
- `v0.11.0`: gerçek kayıt sesler: dalgalı deniz, ara ara geçen martılar ve suya düşüş.
- `v0.10.0`: denizde palmiyeli adacıklar: kumsal, kayalar ve kıyıya çekilmiş kayıklar. Üç bölgenin ışığına göre renk alırlar.
- `v0.9.0`: kısa ara sahneler: denizden yükselen Dalgasırtı, ilk kükreme, rekor kapısı ve ilk düşüş. Dokunuş ya da tuş hemen geçer; girişi menüdeki Hikâye düğmesi yeniden oynatır.
- `v0.8.1`: three.js oyunun kendi klasöründen yüklenir; oyun başka bir siteye bağlı kalmadan açılır.
- `v0.8.0`: denizde dalgayla sallanan yelkenliler, balıkçı tekneleri ve şamandıralar. Menüdeki sürüm yazısına dokununca hazır varlıkların kaynakları açılır.
- `v0.7.2`: tablet düzeltmeleri. Android geri tuşu oyunu duraklatır, sayfadan çıkarmaz; duraklatınca dil ve ses düğmeleri skoru örtmez, menüde sürüm yazar.
- `v0.7.1`: İngilizcede Türkçe kalan dört görev adı çevrildi.
- `v0.7.0`: oyun sonunda en iyi beş koşun (skor, mesafe, tarih).
- `v0.6.2`: telefonda dokunmatik anlatım ve yerleşim, İngilizce arayüzde kalan Türkçeler, ses düzeyi dengesi.
- `v0.6.1`: itch.io tam ekran düğmesi sağ alttaki ses ve paylaş düğmelerini örtmüyor.
- `v0.6.0`: İngilizce arayüz (menüdeki düğme), genel ses seviyesi ve oyun sonunda skor paylaşma.
- `v0.5.0`: Coşku ve Taşkın; yeni başlayana yavaş yol, sendeleyince nefes payı; müzik; "Taşkın" başarımı.
- `v0.4.0`: yeni engel Fıskiye (600 m'den sonra): açılıp kapanan su sütunu; kapanınca içinden geç, kıl payı kazan.
- `v0.3.0`: siluetli uzak plan, okunur HUD; menüler küçük pencerede kaydırmasız sığıyor.
- `v0.2.0`: oyun sonunda biriken ışığın neye yettiğini gösteren satır ve kostüm/atölye kısayolu; boşluğa düşüş de ilk hata affına girdi.
- `v0.1.1`: küçük pencerelerde (960x540 ve altı) ana menü yerleşimi düzeltildi.
- `v0.1.0`: ilk oynanabilir prototip.

Sürüm etiketleri [Tags](../../tags) sayfasında.

## Lisans

MIT. Bkz. [LICENSE](LICENSE).

three.js 0.160.0 (`three/`): three.js yazarları, MIT. Bkz. `three/LICENSE`.

Tekneler: Kenney, [Watercraft Kit](https://kenney-assets.itch.io/watercraft-kit), CC0. Ayrıntı: `model/KAYNAK.txt`.

Adacıklar: BOOM, [Poly Island](https://boomstudio.itch.io/poly-island), CC0. Ayrıntı: `model/KAYNAK.txt`.

Yunus, balina, köpek balığı ve vatoz: Quaternius, [LowPoly Animated Fish](https://quaternius.itch.io/lowpoly-animated-fish), CC0. Ayrıntı: `model/KAYNAK.txt`.

Deniz sesi: NOX SOUND, [Essentials Series](https://nox-sound-design.itch.io/essentials-series-sfx-nox-sound), CC0; martılar: Vincent Duseigne, [The gulls](https://archive.org/details/aporee_32837_37737), [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/), kesilip süzüldü; sıçrama: ci, [400 Sounds Pack](https://ci.itch.io/400-sounds-pack), CC0. Ayrıntı: `ses/KAYNAK.txt`.
