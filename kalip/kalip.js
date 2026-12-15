/* Paylaşım kalıbı çizici (prototip) · kart.html?tur=<tur>&olcu=<olcu>&h=<örnek>
   tur : haber | sondakika | spor | etkinlik | alinti | hikaye
   olcu: ig (1080×1350) | kare (1080×1080) | x (1200×675) | fb (1200×630) | hikaye (1080×1920)
   h   : veri.js → TZK.ornekler kimliği; yoksa türün varsayılan örneği.
   İsteğe bağlı alan parametreleri (Gönderi Oluştur'un kalıp alanları; kalip/sekme.js geçirir, yoksa örnek veri aynen çizilir):
     b (kart başlığı) · vurgu (başlıkta/sözde vurgulanan öbek; boş = vurgusuz) · saat · alt (alt tür: haber → kategori rengi,
     spor → mac | haber, etkinlik → konser | senlik, alinti → kose | roportaj) · gorsel (havuz görseli, pNNN) ·
     spor: ev, dep, skor ("2-0"), lig, durum · etkinlik: tarih (YYYY-AA-GG), mekan, not · alinti: soz, kim, unvan.
   Görünüm: Gece Örtüsü (seçilen kalıp, 14.12.2026); logo tek dosyadan: kalip/logo-yazi.svg (geçici yazı logosu).
   Kart kendi piksel ölçüsünde çizilir ve pencereye sığacak biçimde ölçeklenir (contain, ortalı).
   Uzun başlık, kendine ayrılan satır sayısına sığana kadar küçülür (data-sigdir). */
(function(){
  'use strict';
  var T = window.TZK, q = new URLSearchParams(location.search);
  var turler = {}; T.turler.forEach(function(t){ turler[t.id] = t; });
  var tur = turler[q.get('tur')] ? q.get('tur') : 'haber';
  var olcu = T.olculer[q.get('olcu')] ? q.get('olcu') : (tur === 'hikaye' ? 'hikaye' : 'ig');
  if(tur === 'hikaye') olcu = 'hikaye';
  if(olcu === 'hikaye' && (tur === 'haber' || tur === 'sondakika')) tur = 'hikaye';
  var hid = T.ornekler[q.get('h')] ? q.get('h') : turler[tur].ornek, h = T.ornekler[hid], O = T.olculer[olcu];
  h = alanlariUygula(h);

  /* adres parametreleri örnek verinin kopyasının üstüne yazılır; parametre yoksa örnek değişmeden döner */
  function alanlariUygula(o){
    var A = ['b', 'vurgu', 'saat', 'alt', 'gorsel', 'ev', 'dep', 'skor', 'lig', 'durum', 'tarih', 'mekan', 'not', 'soz', 'kim', 'unvan'];
    if(!A.some(function(k){ return q.has(k); })) return o;
    var v = function(k){ var x = q.get(k); return x == null ? null : x.trim(); }, d = JSON.parse(JSON.stringify(o));
    var alt = v('alt') || '';
    if(v('b')) d.baslik = v('b');
    if(q.has('vurgu')){ d.vurgu = v('vurgu'); if(d.alinti) d.alinti.vurgu = v('vurgu'); }
    if(v('saat')) d.saat = v('saat');
    if(/^p\d+$/.test(v('gorsel') || '')){ d.gorsel = v('gorsel'); d.odak = '50% 50%'; }
    if(tur === 'haber' && T.renkler[alt]) d.kat = alt;
    if(tur === 'spor'){
      var macAlan = ['ev', 'dep', 'skor', 'lig', 'durum'].some(function(k){ return v(k); });
      if(alt === 'haber') delete d.mac;
      else if(alt === 'mac' || macAlan){
        var M = d.mac || JSON.parse(JSON.stringify(T.ornekler[turler.spor.ornek].mac));
        function kisa(ad){ var p = ad.split(/\s+/).filter(Boolean); return (p.length > 1 ? p.map(function(s){ return s.charAt(0); }).join('') : ad.slice(0, 3)).slice(0, 3).toLocaleUpperCase('tr'); }
        if(v('ev')){ M.ev = v('ev'); M.evKisa = kisa(M.ev); }
        if(v('dep')){ M.dep = v('dep'); M.depKisa = kisa(M.dep); }
        var s = (v('skor') || '').match(/^(\d{1,2})\s*[-–:]\s*(\d{1,2})$/); if(s){ M.evSkor = +s[1]; M.depSkor = +s[2]; }
        if(v('lig')) M.lig = v('lig');
        if(v('durum')) M.durum = v('durum');
        d.mac = M;
      }
    }
    if(tur === 'etkinlik' && ['tarih', 'saat', 'mekan', 'not', 'alt'].some(function(k){ return q.has(k); })){
      var p0 = (d.tarih || '').split(' ');
      var E = d.etkinlik || { gun: p0[0], ay: p0[1], gunAd: '', saat: d.saat, mekan: d.ilce, tur: (T.renkler[d.kat] || T.renkler.etkinlik).ad, not: '' };
      var AY = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'], GUN = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];
      var t0 = (v('tarih') || '').match(/^(\d{4})-(\d{2})-(\d{2})/);
      if(t0){ var dt = new Date(+t0[1], +t0[2] - 1, +t0[3]); E.gun = String(+t0[3]); E.ay = AY[+t0[2] - 1]; E.gunAd = GUN[dt.getDay()]; d.tarih = E.gun + ' ' + E.ay + ' ' + t0[1]; }
      if(v('saat')) E.saat = v('saat');
      if(v('mekan')) E.mekan = v('mekan');
      if(q.has('not')) E.not = v('not');
      if(alt === 'konser') E.tur = 'Konser'; else if(alt === 'senlik') E.tur = 'Şenlik';
      d.etkinlik = E;
    }
    if(tur === 'alinti'){
      var Al = d.alinti || { soz: d.baslik, vurgu: d.vurgu, kim: '', unvan: '' };
      if(v('soz')) Al.soz = v('soz');
      if(v('kim')) Al.kim = v('kim');
      if(v('unvan')) Al.unvan = v('unvan');
      if(q.has('vurgu')) Al.vurgu = v('vurgu');
      if(alt === 'kose') d.etiket = 'Köşe Yazısı'; else if(alt === 'roportaj') d.etiket = 'Röportaj';
      d.alinti = Al;
    }
    return d;
  }

  function es(s){ return String(s == null ? '' : s).replace(/[&<>"]/g, function(c){ return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function vurgula(metin, v){
    var m = es(metin); if(!v) return m; var ve = es(v), i = m.indexOf(ve);
    return i < 0 ? m : m.slice(0, i) + '<span class="q5-k-vurgu">' + ve + '</span>' + m.slice(i + ve.length);
  }
  /* GECE ÖRTÜSÜ (seçilen kalıp: Yasin Bey ve Beyar, 14.12.2026): tam fotoğraf, üstte ve altta nötr siyah örtü; logo sol üstte;
     altta yatay küçük kategori (yanında kategori renginde kare; son dakikada kırmızı etiket), beyaz başlık, tarih satırı.
     Vurgu kutusu, kısa çizgi, dikey etiket, takvim yaprağı ve rakam kutusu yok. */
  var renkKat = (tur === 'sondakika' || (tur === 'hikaye' && h.sondakika && q.get('tur') === 'sondakika')) ? 'sondakika' : (tur === 'spor' ? 'spor' : (tur === 'etkinlik' ? 'etkinlik' : h.kat));
  var R = T.renkler[renkKat] || T.renkler.gundem, katAd = (T.renkler[h.kat] || R).ad;
  var foto = '<div class="q5-k-foto" style="background-image:url(../veri/gorsel/' + es(h.gorsel) + '.jpg);background-position:' + es(h.odak || '50% 50%') + '"></div>';
  var ortu = '<div class="q5-k-ortu"></div>';
  var logo = '<span class="q5-k-logo" role="img" aria-label="trabzoon"></span>';
  var ilceEk = h.ilce && h.ilce !== katAd ? ' · ' + es(h.ilce) : '';
  function kat(ic){ return '<p class="q5-k-kat"><span>' + ic + '</span></p>'; }
  var sdKat = '<p class="q5-k-kat q5-k-kat-sd"><span class="q5-k-nokta" aria-hidden="true"></span>Son Dakika</p>';
  var satir = { ig: 5, kare: 4, x: 3, fb: 3, hikaye: 5 }[olcu];
  var ic = '', tip = tur;

  if(tur === 'haber' || tur === 'sondakika' || (tur === 'spor' && !h.mac)){
    ic = foto + ortu + logo +
      '<div class="q5-k-govde">' + (tur === 'sondakika' ? sdKat : kat('<span class="q5-k-katad">' + es(katAd) + '</span>' + ilceEk)) +
      '<h1 class="q5-k-baslik" data-sigdir="' + satir + '">' + vurgula(h.baslik, h.vurgu) + '</h1>' +
      '<p class="q5-k-tarih">' + es(h.tarih) + ' · ' + es(h.saat) + '</p></div>';
    tip = tur === 'spor' ? 'haber' : tur;
  } else if(tur === 'spor'){
    var M = h.mac;
    ic = foto + ortu + logo +
      '<div class="q5-k-govde">' + kat('<span class="q5-k-katad">' + es(R.ad) + '</span> · <span class="q5-k-durum">' + es(M.durum) + '</span>') +
      '<p class="q5-k-lig">' + es(M.lig) + '</p>' +
      '<div class="q5-k-takimlar"><p class="q5-k-takim"><b>' + es(M.ev) + '</b></p>' +
      '<p class="q5-k-skor"><span>' + M.evSkor + '</span><i aria-hidden="true">–</i><span>' + M.depSkor + '</span></p>' +
      '<p class="q5-k-takim"><b>' + es(M.dep) + '</b></p></div>' +
      '<p class="q5-k-acik">' + es(M.ara) + '</p>' +
      '<p class="q5-k-tarih">' + es(h.tarih) + ' · ' + es(h.saat) + ' · ' + es(M.yer) + '</p></div>';
  } else if(tur === 'etkinlik'){
    var E = h.etkinlik || (function(){ var p = (h.tarih || '').split(' '); return { gun: p[0], ay: p[1], gunAd: '', saat: h.saat, mekan: h.ilce, tur: katAd, not: '' }; })();
    ic = foto + ortu + logo +
      '<div class="q5-k-govde">' + kat('<span class="q5-k-etk">' + es(E.tur) + ' · ' + es(h.ilce) + '</span>') +
      '<h1 class="q5-k-baslik" data-sigdir="' + (olcu === 'ig' || olcu === 'hikaye' ? 4 : olcu === 'kare' ? 3 : 2) + '">' + vurgula(h.baslik, h.vurgu) + '</h1>' +
      (E.not ? '<p class="q5-k-acik q5-k-not">' + es(E.not) + '</p>' : '') +
      '<p class="q5-k-tarih q5-k-meta">' + es(h.tarih) + (E.gunAd ? ', ' + es(E.gunAd) : '') + ' · ' + es(E.saat) + ' · ' + es(E.mekan) + '</p></div>';
  } else if(tur === 'alinti'){
    var A = h.alinti || { soz: h.baslik, vurgu: h.vurgu, kim: katAd, unvan: h.tarih };
    ic = foto + ortu + logo +
      '<div class="q5-k-govde">' + kat('<span class="q5-k-etiket">' + es(h.etiket || katAd) + '</span>') +
      '<blockquote class="q5-k-baslik q5-k-soz" data-sigdir="' + (olcu === 'ig' ? 5 : olcu === 'kare' ? 4 : 3) + '">' + vurgula(A.soz, A.vurgu) + '</blockquote>' +
      '<div class="q5-k-kim"><b>' + es(A.kim) + '</b><span>' + es(A.unvan) + '</span></div>' +
      '<p class="q5-k-tarih">' + es(h.tarih) + '</p></div>';
  } else { /* hikaye */
    var sd = q.get('tur') === 'sondakika';
    ic = foto + ortu + logo +
      '<div class="q5-k-govde">' + (sd ? sdKat : kat('<span class="q5-k-katad">' + es(katAd) + '</span>' + ilceEk)) +
      '<h1 class="q5-k-baslik" data-sigdir="' + satir + '">' + vurgula(h.baslik, h.vurgu) + '</h1><p class="q5-k-tarih">' + es(h.tarih) + ' · ' + es(h.saat) + '</p></div>' +
      '<div class="q5-k-devam"><span class="q5-k-ok" aria-hidden="true"></span><span><b>Haberin devamı</b>trabzoon.com</span></div>';
    tip = 'hikaye';
  }

  var k = document.createElement('div');
  k.className = 'q5-k-kart q5-k-t-' + tip + ' q5-k-o-' + olcu + ' q5-k-y-' + O.yon;
  k.id = 'kart';
  k.setAttribute('data-tur', tur); k.setAttribute('data-olcu', olcu); k.setAttribute('data-h', hid);
  k.style.cssText = 'inline-size:' + O.en + 'px;block-size:' + O.boy + 'px;--q5-k-renk:var(' + R.degisken + ',' + R.yedek + ')';
  k.innerHTML = ic;
  document.body.appendChild(k);
  document.title = turler[tur].ad + ' · ' + O.ad + ' · Paylaşım kalıbı';

  /* başlığı satır sınırına sığdır */
  function sigdir(){
    k.querySelectorAll('[data-sigdir]').forEach(function(el){
      var en = +el.getAttribute('data-sigdir'), fs = parseFloat(getComputedStyle(el).fontSize), alt = fs * 0.5;
      el.style.fontSize = '';
      fs = parseFloat(getComputedStyle(el).fontSize);
      function satirlar(){ return Math.round(el.offsetHeight / parseFloat(getComputedStyle(el).lineHeight)); }
      var g = el.closest('.q5-k-govde:not([data-ust-yok])'), ust = g ? parseFloat(getComputedStyle(k).getPropertyValue('--q5-k-ust')) || 0 : 0;
      while((satirlar() > en || (g && ust && g.offsetTop < ust)) && fs > alt){ fs -= 2; el.style.fontSize = fs + 'px'; }
    });
  }
  /* pencereye sığdır */
  function olcekle(){
    var s = Math.min(innerWidth / O.en, innerHeight / O.boy);
    k.style.transform = 'translate(-50%,-50%) scale(' + (s > 0 ? s : 1) + ')';
  }
  sigdir(); olcekle();
  if(document.fonts && document.fonts.ready) document.fonts.ready.then(function(){ sigdir(); document.documentElement.setAttribute('data-hazir', ''); });
  else document.documentElement.setAttribute('data-hazir', '');
  addEventListener('resize', olcekle);
})();
