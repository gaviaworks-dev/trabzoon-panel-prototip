/* Paylaşım kalıpları · prototip örnek verisi (kalip/kart.html okur).
   Yazılımda bu veri haberin, etkinliğin ya da maçın kendi kaydından gelir; burada yalnız kalıpların nasıl çizildiğini göstermek için.
   Kategori rengi temadan (tema/trabzoon.css → --kat-*): sitedeki kategori rozetinin rengiyle aynı (ekip-sosyal varsayımı, 14.12.2026).
   Kişi adı uydurulmaz: alıntılarda kurum ya da bölüm adı yazılır. */
window.TZK = {
  /* kategori → tema değişkeni (yedek renk temasız açılış içindir) */
  renkler: {
    gundem:    { ad: 'Gündem',        degisken: '--kat-gundem',  yedek: '#7A1030' },
    ilce:      { ad: 'İlçeler',       degisken: '--kat-kesfet',  yedek: '#1E7B3C' },
    ekonomi:   { ad: 'Ekonomi',       degisken: '--kat-finans',  yedek: '#2A8A6A' },
    egitim:    { ad: 'Eğitim',        degisken: '--kat-kampus',  yedek: '#5A6470' },
    saglik:    { ad: 'Sağlık',        degisken: '--kat-dunya',   yedek: '#17507A' },
    kultur:    { ad: 'Kültür-Sanat',  degisken: '--kat-kadin',   yedek: '#8A4FB0' },
    gurbet:    { ad: 'Gurbetten',     degisken: '--kat-kose',    yedek: '#A1442B' },
    spor:      { ad: 'Spor',          degisken: '--kat-spor',    yedek: '#1C6EA4' },
    etkinlik:  { ad: 'Etkinlik',      degisken: '--acc',         yedek: '#7A1030' },
    sondakika: { ad: 'Son Dakika',    degisken: '--danger',      yedek: '#C8102E' },
    kose:      { ad: 'Köşe Yazısı',   degisken: '--acc',         yedek: '#7A1030' }
  },

  /* kalıp türleri: ad, varsayılan örnek, izinli ölçüler */
  turler: [
    { id: 'haber',     ad: 'Haber',       ornek: 'meydan',        olculer: ['ig', 'kare', 'x', 'fb'] },
    { id: 'sondakika', ad: 'Son Dakika',  ornek: 'kar-uyarisi',   olculer: ['ig', 'kare', 'x', 'fb'] },
    { id: 'spor',      ad: 'Spor',        ornek: 'ts-kasimpasa',  olculer: ['ig', 'kare', 'x', 'fb'] },
    { id: 'etkinlik',  ad: 'Etkinlik',    ornek: 'turku-gecesi',  olculer: ['ig', 'kare', 'x', 'fb'] },
    { id: 'alinti',    ad: 'Alıntı',      ornek: 'kose-meydan',   olculer: ['ig', 'kare', 'x', 'fb'] },
    { id: 'hikaye',    ad: 'Hikâye',      ornek: 'uzungol',       olculer: ['hikaye'] }
  ],

  /* ölçüler (piksel) */
  olculer: {
    ig:     { ad: 'Instagram 4:5',     en: 1080, boy: 1350, yon: 'dikey' },
    kare:   { ad: 'Kare 1:1',          en: 1080, boy: 1080, yon: 'kare' },
    x:      { ad: 'X ve Telegram 16:9', en: 1200, boy: 675,  yon: 'yatay' },
    fb:     { ad: 'Facebook ve LinkedIn 1.91:1', en: 1200, boy: 630, yon: 'yatay' },
    hikaye: { ad: 'Hikâye 9:16',       en: 1080, boy: 1920, yon: 'hikaye' }
  },

  /* örnekler: tip = haber | spor | etkinlik | alinti */
  ornekler: {
    'meydan': { tip: 'haber', baslik: 'Meydan düzenlemesi pazartesi başlıyor: üç etap, yeni duraklar', vurgu: 'üç etap', kat: 'gundem', ilce: 'Ortahisar',
      tarih: '12 Aralık 2026', saat: '14.40', gorsel: 'p117', odak: '50% 55%', /* haberin kapak görseli (Haberler › Haber Düzenle) */
      alinti: { soz: 'Meydanı yayalara açmak, şehrin kalbini yeniden nefes alır hâle getirecek.', vurgu: 'yeniden nefes', kim: 'Trabzon Büyükşehir Belediyesi', unvan: 'Ulaşım Dairesi Başkanlığı' } },
    'kar-uyarisi': { tip: 'haber', baslik: 'Meteoroloji\'den Doğu Karadeniz için turuncu kod kar uyarısı', vurgu: 'turuncu kod', kat: 'gundem', ilce: 'İl geneli',
      tarih: '14 Aralık 2026', saat: '15.58', gorsel: 'p182', odak: '50% 55%', sondakika: true,
      alinti: { soz: 'Zorunlu olmadıkça yola çıkmayın; çıkacaksanız zincirsiz yola çıkmayın.', vurgu: 'zincirsiz', kim: 'Trabzon Valiliği', unvan: 'Kar uyarısı açıklaması' } },
    'uzungol': { tip: 'haber', baslik: 'Uzungöl yolunda kar yağışı: sürücülere zincir uyarısı', vurgu: 'zincir uyarısı', kat: 'ilce', ilce: 'Çaykara',
      tarih: '12 Aralık 2026', saat: '11.05', gorsel: 'p183', odak: '50% 55%',
      alinti: { soz: 'Uzungöl yolu açık; kar lastiği ve zincir olmadan yola çıkılmamalı.', vurgu: 'zincir', kim: 'Çaykara Kaymakamlığı', unvan: 'Yol durumu duyurusu' } },
    'su-kesintisi': { tip: 'haber', baslik: 'Akçaabat\'ta planlı su kesintisi: 11 mahallede 6 saat', vurgu: '6 saat', kat: 'ilce', ilce: 'Akçaabat',
      tarih: '14 Aralık 2026', saat: '09.15', gorselsiz: true, /* haberde görsel yok: kart Kalıp Görselleri › Haber · İlçeler havuzunun varsayılanıyla çizilir */
      gorsel: 'p183', odak: '50% 55%' },
    'zigana': { tip: 'haber', baslik: 'Zigana\'da kar kalınlığı 40 cm\'ye ulaştı', vurgu: '40 cm', kat: 'ilce', ilce: 'Maçka',
      tarih: '14 Aralık 2026', saat: '12.40', gorsel: 'p178', odak: '50% 50%' },
    'findik': { tip: 'haber', baslik: 'Fındık üreticisine destek başvuruları için yeni takvim', vurgu: 'yeni takvim', kat: 'ekonomi', ilce: 'İl geneli',
      tarih: '11 Aralık 2026', saat: '16.20', gorsel: 'p163', odak: '50% 50%' },
    'liman': { tip: 'haber', baslik: 'Trabzon Limanı\'nda kasım ihracatı 18 bin tona çıktı', vurgu: '18 bin tona', kat: 'ekonomi', ilce: 'Ortahisar',
      tarih: '13 Aralık 2026', saat: '10.30', gorsel: 'p195', odak: '40% 50%' },
    'kemence': { tip: 'haber', baslik: 'Kemençe atölyesi genç ustalarını arıyor', vurgu: 'genç ustalarını', kat: 'kultur', ilce: 'Tonya',
      tarih: '11 Aralık 2026', saat: '10.15', gorsel: 'p192', odak: '50% 50%' },
    'ktu': { tip: 'haber', baslik: 'KTÜ kampüsünde kış dönemi kültür programı açıklandı: 14 konser, 6 sergi', vurgu: '14 konser', kat: 'egitim', ilce: 'Ortahisar',
      tarih: '12 Aralık 2026', saat: '09.30', gorsel: 'p164', odak: '50% 50%' },
    'sahil': { tip: 'haber', baslik: 'Akçaabat sahil yolunda gece çalışması: trafik tek şeritten', vurgu: 'tek şeritten', kat: 'ilce', ilce: 'Akçaabat',
      tarih: '12 Aralık 2026', saat: '18.00', gorsel: 'p155', odak: '60% 50%', sondakika: true },
    'ts-hazirlik': { tip: 'haber', baslik: 'Trabzonspor, Kasımpaşa maçının hazırlıklarını tamamladı', vurgu: 'hazırlıklarını', kat: 'spor', ilce: 'Trabzonspor',
      tarih: '12 Aralık 2026', saat: '17.10', gorsel: 'p203', odak: '50% 50%' },
    'ts-kasimpasa': { tip: 'spor', baslik: 'Trabzonspor Kasımpaşa\'yı 2-0 geçti', vurgu: '2-0', kat: 'spor', ilce: 'Trabzonspor',
      tarih: '13 Aralık 2026', saat: '22.05', gorsel: 'p203', odak: '50% 50%',
      mac: { lig: 'Süper Lig · 15. Hafta', ev: 'Trabzonspor', evKisa: 'TS', dep: 'Kasımpaşa', depKisa: 'KSP', evSkor: 2, depSkor: 0, ara: 'İlk yarı 1-0', yer: 'Papara Park', durum: 'Maç Sonucu' } },
    'turku-gecesi': { tip: 'etkinlik', baslik: 'Karadeniz Türküleri Gecesi', vurgu: 'Türküleri', kat: 'etkinlik', ilce: 'Ortahisar',
      tarih: '20 Aralık 2026', saat: '20.30', gorsel: 'p133', odak: '50% 60%',
      etkinlik: { gun: '20', ay: 'Aralık', gunAd: 'Pazar', saat: '20.30', mekan: 'Atatürk Kültür Merkezi', tur: 'Konser', not: 'Kemençe ve tulum eşliğinde' } },
    'hamsi-senligi': { tip: 'etkinlik', baslik: 'Hamsi Şenliği', vurgu: 'Hamsi', kat: 'etkinlik', ilce: 'Akçaabat',
      tarih: '16 Ocak 2027', saat: '12.00', gorsel: 'p122', odak: '50% 50%',
      etkinlik: { gun: '16', ay: 'Ocak', gunAd: 'Cumartesi', saat: '12.00', mekan: 'Sahil Parkı', tur: 'Şenlik', not: 'Hamsi tava, horon ve kemençe' } },
    'kose-meydan': { tip: 'alinti', baslik: 'Meydan düzenlemesi pazartesi başlıyor: üç etap, yeni duraklar', kat: 'gundem', ilce: 'Ortahisar',
      tarih: '12 Aralık 2026', saat: '14.40', gorsel: 'p117', odak: '50% 55%', /* haberin kapak görseli (Haberler › Haber Düzenle) */ etiket: 'Röportaj',
      alinti: { soz: 'Meydanı yayalara açmak, şehrin kalbini yeniden nefes alır hâle getirecek.', vurgu: 'yeniden nefes', kim: 'Trabzon Büyükşehir Belediyesi', unvan: 'Ulaşım Dairesi Başkanlığı' } },
    'kose-cay': { tip: 'alinti', baslik: 'Çayın yolculuğu: bahçeden bardağa', kat: 'kose', ilce: 'Of',
      tarih: '13 Aralık 2026', saat: '08.00', gorsel: 'p180', odak: '50% 50%', etiket: 'Köşe Yazısı',
      alinti: { soz: 'Çayın hikâyesi bahçede başlar, ama bardağa varana kadar bütün Karadeniz\'i dolaşır.', vurgu: 'bütün Karadeniz', kim: 'Pazar Yazıları', unvan: 'Trabzoon köşe yazısı' } }
  }
};
