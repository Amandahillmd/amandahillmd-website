(function(){
  var root = document.getElementById('speaking-stage');
  if(!root) return;
  var viewport = root.querySelector('.stage-carousel-viewport');
  var track = root.querySelector('.stage-carousel-slides');
  var slides = Array.prototype.slice.call(root.querySelectorAll('.stage-slide'));
  var prevBtn = root.querySelector('.stage-nav-prev');
  var nextBtn = root.querySelector('.stage-nav-next');
  if(!slides.length) return;

  function step(dir){
    var gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap || 24);
    var cardWidth = slides[0].getBoundingClientRect().width + gap;
    viewport.scrollBy({ left: dir * cardWidth, behavior: 'smooth' });
  }

  function updateButtons(){
    var maxScroll = track.scrollWidth - viewport.clientWidth - 2;
    prevBtn.disabled = viewport.scrollLeft <= 2;
    nextBtn.disabled = viewport.scrollLeft >= maxScroll;
  }

  if(prevBtn) prevBtn.addEventListener('click', function(){ step(-1); });
  if(nextBtn) nextBtn.addEventListener('click', function(){ step(1); });
  viewport.addEventListener('scroll', updateButtons);
  window.addEventListener('resize', updateButtons);
  updateButtons();
})();
