/* q5-sosyal.js — Sosyal medya (Hesaplar, Yayın Takvimi) için çekirdekte karşılığı olmayan küçük prototip davranışları.
   Dada'da bunları sunucu ve köprü (parca/hesaplar-kopru, parca/akis-durumu) yapar; burada yalnız görünüm canlandırılır.
   - Yayın Takvimi ?hesap=<id>: listeyi o hesabın gönderimlerine süzer (çekirdek L._kbGez, satırın data-hesap'ı) ve alt başlığa
     "<hesap> hesabı süzülüyor" ekler; Süzgeçleri Temizle hem süzgeci hem adres parametresini kaldırır.
   - Hesaplar ⋯ › Yayın Takviminde Gör: adrese satırın hesabını ekler (kuyruk.html?hesap=<id>).
   - Bağlantı hatası kutusu › Kapat: kutuyu kapatır (kayıt denetim izinde durur).
   - Akış bandı › Yoğun gün modu anahtarı: bandın tonu ve metni değişir. */
(function(){
  'use strict';
  function bildir(m){ if(window.kbBildir) window.kbBildir(m); }
  function saat(){ var d = new Date(); return ('0' + d.getHours()).slice(-2) + '.' + ('0' + d.getMinutes()).slice(-2); }

  /* Yayın Takvimi: ?hesap= süzgeci */
  function hesapSuz(){
    var id = new URLSearchParams(location.search).get('hesap'), veri = document.getElementById('q5HesapAdlari');
    if(!id || !veri) return;
    var adlar = {}; try{ adlar = JSON.parse(veri.textContent); }catch(e){}
    if(!adlar[id]) return;
    var L = document.querySelector('[data-liste][data-liste-ad="gönderim"]');
    if(!L || !L._kbGez) return;
    L._kbGez('hesap', id);
    var alt = document.querySelector('.pnl-page-head .ph-sub');
    if(alt){
      var e = document.createElement('span'); e.setAttribute('data-hesap-suzgeci', id);
      e.appendChild(document.createTextNode(' · ')); var b = document.createElement('b'); b.textContent = adlar[id]; e.appendChild(b);
      e.appendChild(document.createTextNode(' hesabı süzülüyor')); alt.appendChild(e);
    }
    L.querySelectorAll('[data-suz-temizle]').forEach(function(t){
      t.addEventListener('click', function(){
        L._kbGez('hesap', '');
        var e = document.querySelector('[data-hesap-suzgeci]'); if(e) e.remove();
        var u = new URL(location.href); u.searchParams.delete('hesap'); history.replaceState(null, '', u);
      });
    });
  }

  document.addEventListener('click', function(e){
    /* Hesaplar ⋯ › Yayın Takviminde Gör (yakalama evresinde, gezinmeden önce) */
    var git = e.target.closest && e.target.closest('a[data-sh-git="kuyruk"]');
    if(git){
      var m = git.closest('.kb-diger-menu'), r = m && m._satir;
      var id = r && (r.getAttribute('data-satir') || '').replace(/r$/, '');
      if(id){ var u = new URL(git.getAttribute('href'), location.href); u.searchParams.set('hesap', id); git.setAttribute('href', u.pathname.split('/').pop() + u.search); }
      return;
    }
    /* Bağlantı hatası kutusu › Kapat */
    var k = e.target.closest && e.target.closest('[data-sh-hata-kapat]');
    if(k){ var kutu = k.closest('[data-baglanti-hatasi]'); if(kutu) kutu.hidden = true; bildir('Hata kutusu kapatıldı; kayıt denetim izinde durur'); }
  }, true);

  /* Yayın Takvimi: yoğun gün modu */
  document.addEventListener('change', function(e){
    var k = e.target.closest && e.target.closest('[data-yogun-anahtar]'); if(!k) return;
    var bant = k.closest('[data-akis-bant]'), acik = k.checked; if(!bant) return;
    bant.setAttribute('data-yogun-gun', acik ? 'acik' : 'kapali');
    bant.classList.toggle('uyari', acik); bant.classList.toggle('bilgi', !acik);
    bant.querySelector('[data-yogun-metin]').textContent = acik
      ? 'Açık · ' + saat() + ' · bugün aynı kategoriden art arda sınırı uygulanmıyor; 24.00’te kendiliğinden kapanır'
      : 'Kapalı · derbi, seçim ya da büyük olay günlerinde açın: kategori sırası (aynı kategoriden en çok iki haber art arda) o gün uygulanmaz, öteki kurallar sürer';
    bildir(acik ? 'Yoğun gün modu açıldı; 24.00’te kendiliğinden kapanır' : 'Yoğun gün modu kapatıldı; kategori sırası yeniden uygulanıyor');
  });

  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function(){ setTimeout(hesapSuz, 0); });
  else setTimeout(hesapSuz, 0);
})();
