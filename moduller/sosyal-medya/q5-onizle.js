/* Video Havuzu ve Sosyal Rehber · önizleme penceresi: düğmenin data-poster görselini pencere gövdesine yazar
   (Dada: parca/video-kopru · rehber-kopru, oynatıcıya adres yazan kısmın prototip karşılığı). Üretici: _uret_ek.py */
window.addEventListener('click', function(ev){ var b = ev.target.closest && ev.target.closest('[data-pencere][data-poster]'); if(!b) return;
  setTimeout(function(){ var g = document.querySelector('.kb-pencere [data-onizle-gorsel]'); if(g) g.style.backgroundImage = 'url(' + b.getAttribute('data-poster') + ')'; }, 0); }, true);
