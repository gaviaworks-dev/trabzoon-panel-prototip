/* =====================================================================
   Kalıplı paylaşım görseli · Sosyal Medya sekmesi ve Gönderi Oluştur önizlemesi
   (Beyar 14.12.2026: haberin Sosyal Medya sekmesinde kalıplı görsel; Dada Haber yazılımındaki sosyal-kalip parçasının prototipi)

   Sözleşme:
   - Kap: .kb-sosyal[data-kalip-haber="<örnek kimliği>"] (kalip/veri.js → TZK.ornekler)
   - Seçim: kap içinde input[name="soKalip"] radyoları; değer haber | sondakika | spor | etkinlik | alinti | hikaye | yok
   - Önizleme: çekirdeğin (form.js) çizdiği [data-sosyal-onizle] .ksp-gorsel kutusu. Etkin oran kutunun
     data-kirp-izle="sosyal.<oran>" değerinden: 16:9 → x, 1.91:1 → fb, 4:5 → ig, 1:1 → kare, 9:16 → hikaye.
     "Serbest" oranda ve "Yalnız Fotoğraf"ta kalıp çizilmez; fotoğraf kendi kırpımıyla görünür.
   - Çizim: kalip/kart.html?tur=&olcu=&h= çerçevesi (iframe.q5-kalip-onizle). Çekirdek önizlemeyi her değişiklikte
     yeniden yazdığı için çerçeve düşerse aynı adresle yerine konur.
   Yazılımda çerçevenin adresi kalıp çizicinin sayfasıdır (gönderide giden görselin aynısı).
   ===================================================================== */
(function(){
  'use strict';
  var bu = document.currentScript && document.currentScript.src;
  var KOK = bu ? bu.replace(/[^/]*$/, '') : '../../kalip/';
  var OLCU = { '16:9': 'x', '1.91:1': 'fb', '4:5': 'ig', '1:1': 'kare', '9:16': 'hikaye' };

  function kur(S){
    var h = S.getAttribute('data-kalip-haber') || '';
    var Z = 0;
    function secim(){ var r = S.querySelector('input[name="soKalip"]:checked'); return r ? r.value : 'haber'; }
    function onizleKap(){ return document.querySelector('[data-sosyal-onizle]'); }
    function adres(){
      var kap = onizleKap(), g = kap && kap.querySelector('.ksp-gorsel');
      if(!g) return null;
      var tur = secim(); if(tur === 'yok') return { g: g, src: '' };
      var oran = (g.getAttribute('data-kirp-izle') || '').replace(/^sosyal\./, ''), olcu = OLCU[oran];
      if(tur === 'hikaye') olcu = 'hikaye';
      if(!olcu) return { g: g, src: '' };
      return { g: g, src: KOK + 'kart.html?' + new URLSearchParams({ tur: tur, olcu: olcu, h: h }).toString() };
    }
    function ciz(){
      var a = adres(); if(!a) return;
      var cr = a.g.querySelector('iframe.q5-kalip-onizle');
      if(!a.src){ if(cr) cr.remove(); a.g.removeAttribute('data-kalip'); return; }
      if(getComputedStyle(a.g).position === 'static') a.g.style.position = 'relative';
      if(!cr){
        cr = document.createElement('iframe'); cr.className = 'q5-kalip-onizle'; cr.title = 'Kalıplı paylaşım görseli önizlemesi';
        cr.tabIndex = -1; cr.setAttribute('aria-hidden', 'true'); a.g.appendChild(cr);
      }
      if(cr.getAttribute('src') !== a.src) cr.setAttribute('src', a.src);
      a.g.setAttribute('data-kalip', secim());
    }
    function sonra(ms){ clearTimeout(Z); Z = setTimeout(ciz, ms || 40); }
    S.addEventListener('change', function(e){ if(e.target.name === 'soKalip') sonra(10); });
    S.addEventListener('click', function(e){ if(e.target.closest('.kb-platform, .kb-oran, .kb-secim-liste button')) sonra(60); });
    var kap = onizleKap();
    if(kap) new MutationObserver(function(){ var g = kap.querySelector('.ksp-gorsel'); if(g && !g.querySelector('iframe.q5-kalip-onizle') && secim() !== 'yok') sonra(60); }).observe(kap, { childList: true, subtree: true });
    window.addEventListener('load', function(){ sonra(120); });
    sonra(200);
  }
  /* rol kuralı: data-salt-roller="<rol …>" taşıyan alan o rolde salt okunur (fieldset disabled; Analist görür, değiştiremez) */
  function salt(){
    var rol = document.documentElement.dataset.rol || '';
    document.querySelectorAll('[data-salt-roller]').forEach(function(f){
      var kapali = f.getAttribute('data-salt-roller').split(/\s+/).indexOf(rol) > -1;
      if('disabled' in f) f.disabled = kapali; else f.toggleAttribute('inert', kapali);
      f.classList.toggle('q5-salt', kapali);
    });
  }
  document.addEventListener('kb-rol', function(){ setTimeout(salt, 0); });
  function basla(){ document.querySelectorAll('.kb-sosyal[data-kalip-haber]').forEach(kur); salt(); }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', basla); else basla();
})();
