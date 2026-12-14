/* Çoklu dil davranışı: panel arayüz dili seçimi ve formlardaki içerik dili düğmeleri. */
(function(){
  'use strict';
  var AD = {tr:'Türkçe', en:'English', de:'Deutsch', ru:'Русский', ar:'العربية'};
  var DURUM = {ok:'editör onaylı', oto:'otomatik çeviri · onay bekliyor', eski:'asıl metin değişti · çeviri güncel değil', eksik:'çeviri yok'};
  function oku(a){ try{ return localStorage.getItem(a); }catch(e){ return null; } }
  function yaz(a, d){ try{ localStorage.setItem(a, d); }catch(e){} }

  /* --- panel arayüz dili (üst bar) --- */
  var etk = document.getElementById('panelDilAd');
  function panelDil(k){
    if(!AD[k]) k = 'tr';
    if(etk) etk.textContent = k.toUpperCase();
    document.querySelectorAll('[data-panel-dil]').forEach(function(b){
      var on = b.getAttribute('data-panel-dil') === k;
      b.classList.toggle('is-on', on); b.setAttribute('aria-checked', on ? 'true' : 'false');
    });
  }
  panelDil(oku('trabzoon-panel-dil') || 'tr');
  document.querySelectorAll('[data-panel-dil]').forEach(function(b){
    b.addEventListener('click', function(){ var k = b.getAttribute('data-panel-dil'); yaz('trabzoon-panel-dil', k); panelDil(k); });
  });

  /* --- içerik dili (form başlığı) --- */
  document.querySelectorAll('[data-form]').forEach(function(form){
    var dugmeler = form.querySelectorAll('.kb-dil button[data-dil]');
    if(!dugmeler.length) return;
    var bant = form.querySelector('[data-dil-bant]');
    function sec(k){
      dugmeler.forEach(function(b){
        var on = b.getAttribute('data-dil') === k;
        b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      form.setAttribute('data-dil-etkin', k);
      if(!bant) return;
      if(k === 'tr'){ bant.hidden = true; return; }
      var b = form.querySelector('.kb-dil button[data-dil="' + k + '"] .dl-n');
      var d = b ? (b.className.replace('dl-n', '').trim() || 'eksik') : 'eksik';
      bant.hidden = false;
      bant.className = 'kb-bant ' + (d === 'ok' ? 'tamam' : d === 'oto' ? 'bilgi' : 'uyari') + ' kb-alt-bosluk';
      bant.querySelector('span').innerHTML = '<b>' + AD[k] + '</b> sürümünü düzenliyorsunuz · durum: ' + DURUM[d] +
        '. Adres, tarih, konum, görsel ve yayın durumu bütün dillerde ortaktır; burada yalnız metin alanları değişir.' +
        (k === 'ar' ? ' Metin alanları sağdan sola yazılır.' : '');
    }
    dugmeler.forEach(function(b){ b.addEventListener('click', function(){ sec(b.getAttribute('data-dil')); }); });
    form.querySelectorAll('[data-dil-ac]').forEach(function(b){
      b.addEventListener('click', function(){
        var ilk = form.querySelector('.sa-form-tab'); if(ilk) ilk.click();
        sec(b.getAttribute('data-dil-ac'));
        form.scrollIntoView({block:'start'});
      });
    });
  });
})();
