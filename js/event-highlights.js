// Event Highlights grid: click a card to play its video in a modal lightbox.
// Cards with no data-video (future entries, e.g. an Instagram-only recap) just
// behave as normal links (opened via their href) and never touch the modal.
(function () {
  var overlay = document.getElementById('ehl-modal-overlay');
  if (!overlay) return;

  var video = overlay.querySelector('video');
  var source = video ? video.querySelector('source') : null;
  var closeBtn = overlay.querySelector('.ehl-modal-close');

  function openModal(src, poster) {
    if (!video || !source || !src) return;
    source.src = src;
    if (poster) video.setAttribute('poster', poster);
    video.load();
    overlay.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    video.play().catch(function () {});
  }

  function closeModal() {
    overlay.classList.remove('is-open');
    document.body.style.overflow = '';
    if (video) {
      video.pause();
      video.currentTime = 0;
    }
  }

  document.querySelectorAll('.event-highlight-card[data-video]').forEach(function (card) {
    card.addEventListener('click', function (e) {
      e.preventDefault();
      openModal(card.getAttribute('data-video'), card.getAttribute('data-poster'));
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  overlay.addEventListener('click', function (e) {
    if (e.target === overlay) closeModal();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeModal();
  });
})();
