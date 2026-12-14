/* =====================================================================
   Kalıplı paylaşım görseli · Sosyal Medya sekmesi ve Gönderi Oluştur önizlemesi
   (Beyar 14.12.2026: haberin Sosyal Medya sekmesinde kalıplı görsel; Dada Haber yazılımındaki sosyal-kalip parçasının prototipi)

   Sözleşme:
   - Kap: .kb-sosyal[data-kalip-haber="<örnek kimliği>"] (kalip/veri.js → TZK.ornekler)
     Kayda göre örnek: .kb-sosyal[data-kalip-haber-kayit='{"<?id değeri>":"<örnek kimliği>",…}'] varsa sayfa adresindeki ?id
     değerinin örneği kullanılır (AI havuzu düzenleme: temiz / kirpildi / eksik); eşleşme yoksa data-kalip-haber.
   - Seçim: kap içinde input[name="soKalip"] radyoları; değer haber | sondakika | spor | etkinlik | alinti | hikaye | yok
   - Önizleme: çekirdeğin (form.js) çizdiği [data-sosyal-onizle] .ksp-gorsel kutusu. Etkin oran kutunun
     data-kirp-izle="sosyal.<oran>" değerinden: 16:9 → x, 1.91:1 → fb, 4:5 → ig, 1:1 → kare, 9:16 → hikaye.
     "Serbest" oranda ve "Yalnız Fotoğraf"ta kalıp çizilmez; fotoğraf kendi kırpımıyla görünür.
   - Çizim: kalip/kart.html?tur=&olcu=&h= çerçevesi (iframe.q5-kalip-onizle). Çekirdek önizlemeyi her değişiklikte
     yeniden yazdığı için çerçeve düşerse aynı adresle yerine konur.
   Yazılımda çerçevenin adresi kalıp çizicinin sayfasıdır (gönderide giden görselin aynısı).

   Gönderi Oluştur alanları (Dada gonderi-kopru'nun karşılığı; alanlar sayfada yoksa hiçbiri çalışmaz):
   - Kalıba özgü alanlar: .frow[data-kalip-alanlari="<kalıp>"] satırları; yalnız seçili kalıbınkiler açık. Değer okuyan öğe
     [data-kalip-alan="<anahtar>"] (finput değeri; .kb-secim data-deger; gün seçicide gizli girdi). Dolu değerler kart adresine
     <anahtar>=<değer> olarak geçer (kalip.js örnek verinin üstüne yazar). Alan hatası adı (data-alan-id) yalnız açık kalıbın öğesinde.
   - Görselde Vurgu: #gnKalipVurgu → vurgu= (boşsa başlık vurgusuz çizilir).
   - Alt Tür: #gnKalipAlt (kb-secim; düğmelerin data-kalip'i hangi kalıba ait olduğunu söyler) → alt=. Kalıp değişince o kalıbın
     alt türleri görünür, önerilen (data-oneri; yoksa ilk) seçilir; alt türü olmayan kalıpta satır (#gnKalipAltSatir) gizli.
   - Havuz: [data-gn-havuz] (Canlı Önizleme altı; data-gn-havuz-veri = {kalıp: {alt: [görsel…] | null}}). Gönderinin kendi görseli
     yoksa açılır: küçük resimler (kb-oranlar), ilk = varsayılan; seçilen #gnKalipHavuz'a yazılır, kart adresine gorsel= geçer.
     Havuz boşsa kb-hata-not (Kalıp Görselleri bağlantısı); null (Maç Sonucu kartı çizilir) ise havuz gizli.
   ===================================================================== */
(function(){
  'use strict';
  var bu = document.currentScript && document.currentScript.src;
  var KOK = bu ? bu.replace(/[^/]*$/, '') : '../../kalip/';
  var OLCU = { '16:9': 'x', '1.91:1': 'fb', '4:5': 'ig', '1:1': 'kare', '9:16': 'hikaye' };
  var VG = '../../veri/gorsel/'; /* havuz küçük resimleri: panel modül sayfasından göreli */

  function ornekSec(S){
    var h = S.getAttribute('data-kalip-haber') || '', k = S.getAttribute('data-kalip-haber-kayit');
    if(k){ try { var j = JSON.parse(k), id = new URLSearchParams(location.search).get('id'); if(id && Object.prototype.hasOwnProperty.call(j, id) && j[id]) h = String(j[id]); } catch(_){} }
    return h;
  }

  function kur(S){
    var h = ornekSec(S);
    var Z = 0;
    S.setAttribute('data-kalip-ornek', h);
    var KV = S.querySelector('#gnKalipVurgu'), KA = S.querySelector('#gnKalipAlt'), KAS = S.querySelector('#gnKalipAltSatir'), KH = S.querySelector('#gnKalipHavuz');
    var HB = document.querySelector('[data-gn-havuz]'), GA = document.getElementById('gnGorsel'), HV = {};
    if(HB){ try { HV = JSON.parse(HB.getAttribute('data-gn-havuz-veri') || '{}'); } catch(_){ HV = {}; } }
    function secim(){ var r = S.querySelector('input[name="soKalip"]:checked'); return r ? r.value : 'haber'; }
    function onizleKap(){ return document.querySelector('[data-sosyal-onizle]'); }

    /* ---- kalıba özgü alanlar ---- */
    function alanGoster(){
      var kod = secim();
      S.querySelectorAll('[data-kalip-alanlari]').forEach(function(r){
        r.hidden = r.getAttribute('data-kalip-alanlari') !== kod;
        r.querySelectorAll('[data-kalip-hata]').forEach(function(x){ if(r.hidden) x.removeAttribute('data-alan-id'); else x.setAttribute('data-alan-id', x.getAttribute('data-kalip-hata')); });
      });
      if(KV){ var vr = KV.closest('.frow'); if(vr) vr.hidden = kod === 'yok'; }
    }
    function alanDeger(i){
      if(i.classList.contains('kb-secim')) return i.dataset.deger || '';
      var kt = i.closest('.kb-tarih-sec'); if(kt){ var v = kt.dataset.secili || i.value || kt.dataset.deger || ''; i.value = v; return v.slice(0, 10); }
      return i.value || '';
    }
    function alanlar(){
      var o = {}, kod = secim();
      S.querySelectorAll('[data-kalip-alanlari="' + kod + '"] [data-kalip-alan]').forEach(function(i){ var v = String(alanDeger(i)).trim(); if(v) o[i.getAttribute('data-kalip-alan')] = v; });
      return o;
    }

    /* ---- alt tür ---- */
    function altSecenekleri(kod){ return KA ? Array.prototype.filter.call(KA.querySelectorAll('.kb-secim-liste button[data-kalip]'), function(b){ return b.getAttribute('data-kalip') === kod; }) : []; }
    function altKur(){
      if(!KA) return;
      var kod = secim(), ops = altSecenekleri(kod), sec = KA.dataset.deger || '';
      KA.querySelectorAll('.kb-secim-liste button[data-kalip]').forEach(function(b){ b.hidden = b.getAttribute('data-kalip') !== kod; });
      if(!ops.some(function(b){ return b.getAttribute('data-deger') === sec; })){ var on = ops.filter(function(b){ return b.hasAttribute('data-oneri'); })[0] || ops[0]; sec = on ? on.getAttribute('data-deger') : ''; }
      altYaz(sec);
      if(KAS) KAS.hidden = ops.length < 2;
    }
    function altYaz(sec){
      KA.dataset.deger = sec;
      var o = null;
      KA.querySelectorAll('.kb-secim-liste button[data-kalip]').forEach(function(b){ var on = b.getAttribute('data-deger') === sec && !b.hidden; b.classList.toggle('is-sec', on); if(on) o = b; });
      var d = KA.querySelector('.ks-deger'); if(d) d.textContent = o ? (o.getAttribute('data-ad') || o.textContent) : (KA.dataset.bos || 'Alt tür seçin');
      KA.classList.toggle('is-dolu', !!o);
    }
    function alt(){ return KA && KA.dataset.deger ? KA.dataset.deger : ''; }

    /* ---- havuz (Canlı Önizleme altı) ---- */
    function gorselYok(){ var b = GA && GA.querySelector('[data-gorsel-bos]'); return !!b && !b.hidden; }
    function havuzListe(){ var k = HV[secim()]; if(!k) return null; var l = k[alt()]; return l === undefined ? (k[''] === undefined ? null : k['']) : l; }
    function havuzSecili(){ return HB && !HB.hidden && KH ? (KH.value || '') : ''; }
    function esc(x){ return String(x == null ? '' : x).replace(/[&<>"']/g, function(c){ return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
    function havuzYaz(){
      if(!HB) return;
      var l = havuzListe();
      if(secim() === 'yok' || l === null || !gorselYok()){ HB.hidden = true; return; }
      var sec = KH ? KH.value : '';
      if(sec && l.indexOf(sec) < 0){ sec = ''; }
      if(!sec && l.length) sec = l[0];
      if(KH) KH.value = sec;
      HB.hidden = false;
      HB.querySelector('[data-gn-havuz-bos]').hidden = l.length > 0;
      HB.querySelector('[data-gn-havuz-uyari]').hidden = l.length === 0;
      var K2 = HB.querySelector('[data-gn-havuz-kucukler]'); K2.hidden = l.length === 0;
      K2.innerHTML = l.map(function(x, i){ var on = x === sec;
        return '<button type="button" class="kb-oran' + (on ? ' is-on' : '') + '" role="radio" aria-checked="' + (on ? 'true' : 'false') + '" data-gn-havuz-id="' + esc(x) + '" title="' + (i === 0 ? 'Varsayılan görsel' : 'Bu görselle yayımla') + '">'
          + '<span class="rcp-thumb" style="background-image:url(&quot;' + VG + esc(x) + '.jpg&quot;)"></span><small>' + (i === 0 ? 'Varsayılan' : (i + 1) + '. görsel') + '</small></button>'; }).join('');
    }
    if(HB) HB.addEventListener('click', function(e){
      var b = e.target.closest('[data-gn-havuz-id]'); if(!b || !KH) return;
      KH.value = b.getAttribute('data-gn-havuz-id'); havuzYaz(); sonra(10);
      var F = document.getElementById('gnForm'); if(F) F.dispatchEvent(new Event('input', { bubbles: true })); /* kaydedilmemiş değişiklik */
    });

    /* ---- kart adresi ---- */
    function parametreler(tur, olcu){
      var p = { tur: tur, olcu: olcu, h: h };
      if(KV) p.vurgu = KV.value.trim();
      var a = alt(); if(a) p.alt = a;
      var g = havuzSecili(); if(g) p.gorsel = g;
      var o = alanlar(); Object.keys(o).forEach(function(k){ if(!(k in p)) p[k] = o[k]; });
      return p;
    }
    function adres(){
      var kap = onizleKap(), g = kap && kap.querySelector('.ksp-gorsel');
      if(!g) return null;
      var tur = secim(); if(tur === 'yok') return { g: g, src: '' };
      var oran = (g.getAttribute('data-kirp-izle') || '').replace(/^sosyal\./, ''), olcu = OLCU[oran];
      if(tur === 'hikaye') olcu = 'hikaye';
      if(!olcu) return { g: g, src: '' };
      return { g: g, src: KOK + 'kart.html?' + new URLSearchParams(parametreler(tur, olcu)).toString() };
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
    function kalipDegisti(){ if(KH) KH.value = ''; alanGoster(); altKur(); havuzYaz(); }

    S.addEventListener('change', function(e){ if(e.target.name === 'soKalip'){ kalipDegisti(); sonra(10); } });
    S.addEventListener('click', function(e){ if(e.target.closest('.kb-platform, .kb-oran, .kb-secim-liste button')) sonra(60); });
    /* alan değerleri: yazarken gecikmeli, seçimde hemen */
    S.addEventListener('input', function(e){ var t = e.target; if(t.closest && (t.closest('[data-kalip-alanlari]') || t === KV)) sonra(350); });
    ['kb-secim', 'kb-tarih'].forEach(function(ev){ S.addEventListener(ev, function(e){
      if(KA && e.target === KA){ if(KH) KH.value = ''; altYaz(KA.dataset.deger || ''); havuzYaz(); }
      if(e.target.closest && e.target.closest('[data-kalip-alanlari], #gnKalipAltSatir')) sonra(20);
    }); });
    /* gönderinin kendi görseli kaldırılınca / geri alınınca havuz açılır ya da kapanır */
    if(GA && HB) new MutationObserver(function(){ var once = !HB.hidden; havuzYaz(); if(once !== !HB.hidden) sonra(20); }).observe(GA, { attributes: true, attributeFilter: ['hidden'], subtree: true });

    var kap = onizleKap();
    if(kap) new MutationObserver(function(){ var g = kap.querySelector('.ksp-gorsel'); if(g && !g.querySelector('iframe.q5-kalip-onizle') && secim() !== 'yok') sonra(60); }).observe(kap, { childList: true, subtree: true });
    alanGoster(); altKur(); havuzYaz();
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
  function basla(){ document.querySelectorAll('.kb-sosyal[data-kalip-haber], .kb-sosyal[data-kalip-haber-kayit]').forEach(kur); salt(); }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', basla); else basla();
})();
