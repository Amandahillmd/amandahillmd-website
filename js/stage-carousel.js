(function(){
  var root = document.getElementById('speaking-stage');
  if(!root) return;
  var track = root.querySelector('.stage-carousel-slides');
  var slides = Array.prototype.slice.call(root.querySelectorAll('.stage-slide'));
  var dots = Array.prototype.slice.call(root.querySelectorAll('.stage-dot'));
  var prevBtn = root.querySelector('.stage-nav-prev');
  var nextBtn = root.querySelector('.stage-nav-next');
  var index = 0;

  function go(i){
    index = (i + slides.length) % slides.length;
    track.style.transform = 'translateX(-' + (index * 100) + '%)';
    slides.forEach(function(s, si){ s.classList.toggle('is-active', si === index); });
    dots.forEach(function(d, di){ d.classList.toggle('is-active', di === index); });
  }

  if(prevBtn) prevBtn.addEventListener('click', function(){ go(index - 1); });
  if(nextBtn) nextBtn.addEventListener('click', function(){ go(index + 1); });
  dots.forEach(function(d, di){ d.addEventListener('click', function(){ go(di); }); });

  go(0);
})();
