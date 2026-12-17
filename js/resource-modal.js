// Resources page: click a podcast/webinar cover to open a detail modal
// (cover photo, title, date, short description, and an external link).
(function () {
  var overlay = document.getElementById('resource-modal-overlay');
  if (!overlay) return;

  var coverImg = overlay.querySelector('.resource-modal-cover img');
  var badgeEl = overlay.querySelector('.resource-modal-badge');
  var dateEl = overlay.querySelector('.resource-modal-date');
  var titleEl = overlay.querySelector('.resource-modal-title');
  var descEl = overlay.querySelector('.resource-modal-desc');
  var linkEl = overlay.querySelector('.resource-modal-link');
  var closeBtn = overlay.querySelector('.resource-modal-close');

  function openModal(card) {
    var cover = card.getAttribute('data-cover') || '';
    var title = card.getAttribute('data-title') || '';
    if (coverImg) { coverImg.src = cover; coverImg.alt = title; }
    if (badgeEl) {
      var badgeName = card.getAttribute('data-badge') || '';
      var badgeType = card.getAttribute('data-type') || '';
      badgeEl.textContent = (badgeType && badgeType.toLowerCase() !== badgeName.toLowerCase())
        ? (badgeType + ' \u00b7 ' + badgeName)
        : badgeName;
    }
    if (dateEl) dateEl.textContent = card.getAttribute('data-date') || '';
    if (titleEl) titleEl.textContent = title;
    if (descEl) descEl.textContent = card.getAttribute('data-desc') || '';
    if (linkEl) {
      var link = card.getAttribute('data-link') || '#';
      linkEl.href = link;
      linkEl.textContent = (card.getAttribute('data-cta') || 'View') + ' →';
      linkEl.target = link.indexOf('/videos/') === 0 ? '_self' : '_blank';
    }
    overlay.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    overlay.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.resource-card').forEach(function (card) {
    card.addEventListener('click', function () { openModal(card); });
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(card); }
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  overlay.addEventListener('click', function (e) { if (e.target === overlay) closeModal(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });
})();
