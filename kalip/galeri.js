/* Panel · kalıp ekranlarının prototip davranışı (Sosyal Medya › Paylaşım Kalıpları ve Kalıp Görselleri).
   - [data-q5-olcu-sec] çipleri: .q5-kalip-kare[data-olcu] süzgeci ("" = bütün ölçüler)
   - [data-q5-tur-sec] kb-secim: .q5-kalip-tur[data-tur] süzgeci
   - [data-q5-ornek-sec] kb-secim: çerçevelerin örneğini değiştirir (h= parametresi; "" = türün kendi örneği)
   - [data-q5-havuz-kalip] / [data-q5-havuz-alt] kb-secim: .q5-kalip-havuz[data-kalip][data-alt] görünürlüğü
   - [data-q5-guvenli] anahtarı: .pnl-main[data-q5-guvenli-goster] → çerçevelerde güvenli alan kaplaması (?guvenli=1 ile açık gelir)
   - Okunurluk Ölçümü (#ksOlcum): satırlar ölçü ve kalıp süzgecine uyar; ?olcum=yok → "Ölçüm henüz yok" boş durumu
   Yazılımda süzgeç ve seçimler sunucu sorgusudur; burada yalnız gösterim. */
(function(){
  'use strict';
  function gizle(sec, fn){ document.querySelectorAll(sec).forEach(function(el){ el.hidden = !fn(el); }); }
  var olcu = '', tur = '';
  function suz(){
    gizle('.q5-kalip-kare[data-olcu]', function(f){ return !olcu || f.dataset.olcu === olcu; });
    gizle('.q5-kalip-tur[data-tur]', function(k){ return (!tur || k.dataset.tur === tur) && !!k.querySelector('.q5-kalip-kare:not([hidden])'); });
    var bos = document.querySelector('[data-q5-galeri-bos]'); if(bos) bos.hidden = !!document.querySelector('.q5-kalip-tur:not([hidden])');
    gizle('#ksOlcum tbody tr[data-tur]', function(t){ return (!olcu || t.dataset.olcu === olcu) && (!tur || t.dataset.tur === tur); });
  }
  var q = new URLSearchParams(location.search);
  /* güvenli alan anahtarı */
  function guvenli(acik){
    var m = document.querySelector('.pnl-main'); if(m) m.toggleAttribute('data-q5-guvenli-goster', acik);
    var a = document.querySelector('[data-q5-guvenli-acik]'); if(a) a.hidden = !acik;
  }
  var gv = document.querySelector('input[data-q5-guvenli]');
  if(gv){ gv.checked = q.get('guvenli') === '1'; guvenli(gv.checked); gv.addEventListener('change', function(){ guvenli(gv.checked); }); }
  /* ölçüm yoksa boş durum (yazılımda ölçüm dosyası yoksa) */
  if(q.get('olcum') === 'yok'){
    var ob = document.querySelector('[data-q5-olcum-bos]'), og = document.querySelector('[data-q5-olcum-govde]'), oz = document.querySelector('[data-q5-olcum-ozet]');
    if(ob) ob.hidden = false; if(og) og.hidden = true; if(oz) oz.hidden = true;
  }
  document.addEventListener('click', function(e){
    var c = e.target.closest && e.target.closest('[data-q5-olcu-sec] .chip'); if(!c) return;
    c.parentNode.querySelectorAll('.chip').forEach(function(x){ var on = x === c; x.classList.toggle('is-on', on); x.setAttribute('aria-selected', on ? 'true' : 'false'); });
    olcu = c.dataset.olcu || ''; suz();
  });
  document.addEventListener('kb-secim', function(e){
    var s = e.target;
    if(s.matches('[data-q5-tur-sec]')){ tur = e.detail.deger || ''; suz(); }
    if(s.matches('[data-q5-ornek-sec]')){
      var h = e.detail.deger || '';
      document.querySelectorAll('.q5-kalip-cerceve iframe[data-src-taban]').forEach(function(f){
        var u = f.getAttribute('data-src-taban') + (h ? '&h=' + encodeURIComponent(h) : ''); if(f.getAttribute('src') !== u) f.setAttribute('src', u);
        var a = f.parentNode.querySelector('a'); if(a) a.setAttribute('href', u);
      });
    }
    if(s.matches('[data-q5-havuz-kalip]')) havuz(e.detail.deger, null);
    if(s.matches('[data-q5-havuz-alt]')) havuz(null, e.detail.deger);
  });
  /* Kalıp Görselleri: kalıp değişince alt tür seçimi o kalıbın alt türlerine iner, ilki seçilir */
  function havuz(k, a){
    var ks = document.querySelector('[data-q5-havuz-kalip]'), as = document.querySelector('[data-q5-havuz-alt]'); if(!ks) return;
    k = k || ks.dataset.deger;
    if(as){
      var ops = as.querySelectorAll('.kb-secim-liste button[data-kalip]'), ilk = null;
      ops.forEach(function(o){ var uy = o.dataset.kalip === k; o.hidden = !uy; if(uy && !ilk) ilk = o; });
      if(a === null){ a = ilk ? ilk.dataset.deger : ''; if(ilk){ as.dataset.deger = a; as.querySelector('.ks-deger').textContent = ilk.dataset.ad; ops.forEach(function(o){ o.classList.toggle('is-sec', o === ilk); }); } }
      as.hidden = Array.prototype.filter.call(ops, function(o){ return !o.hidden; }).length < 2;
    }
    a = a || (as ? as.dataset.deger : '');
    gizle('.q5-kalip-havuz[data-kalip]', function(h){ return h.dataset.kalip === k && (!h.dataset.alt || h.dataset.alt === a); });
    var bas = document.querySelector('[data-q5-havuz-bas]'), gor = document.querySelector('.q5-kalip-havuz:not([hidden])');
    if(bas && gor) bas.textContent = gor.dataset.ad || '';
  }
  if(document.querySelector('[data-q5-havuz-kalip]')) havuz(null, null);
  suz();
})();
