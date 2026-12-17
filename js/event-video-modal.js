// Events page: click an event highlight card to play its video inline in a
// modal (no separate "watch" link, no static cover photo once open).
(function () {
  var overlay = document.getElementById('evh-modal-overlay');
  if (!overlay) return;

  var video = overlay.querySelector('.evh-modal-video');
  var source = video ? video.querySelector('source') : null;
  var badgeEl = overlay.querySelector('.evh-modal-badge');
  var dateEl = overlay.querySelector('.evh-modal-date');
  var eventEl = overlay.querySelector('#evh-modal-event');
  var descEl = overlay.querySelector('.evh-modal-desc');
  var closeBtn = overlay.querySelector('.resource-modal-close');

  function openModal(card) {
    var src = card.getAttribute('data-video');
    var poster = card.getAttribute('data-poster') || '';
    if (!video || !source || !src) return;
    source.src = src;
    video.setAttribute('poster', poster);
    video.load();
    if (badgeEl) badgeEl.textContent = card.getAttribute('data-badge') || '';
    if (dateEl) dateEl.textContent = card.getAttribute('data-date') || '';
    if (eventEl) eventEl.textContent = card.getAttribute('data-event') || '';
    if (descEl) descEl.textContent = card.getAttribute('data-desc') || '';
    overlay.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    video.play().catch(function () {});
  }

  function closeModal() {
    overlay.classList.remove('is-open');
    document.body.style.overflow = '';
    if (video) {
      video.pause();
      if (source) source.src = '';
      video.load();
    }
  }

  document.querySelectorAll('.evh-card').forEach(function (card) {
    card.addEventListener('click', function () { openModal(card); });
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(card); }
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  overlay.addEventListener('click', function (e) { if (e.target === overlay) closeModal(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });
})();
