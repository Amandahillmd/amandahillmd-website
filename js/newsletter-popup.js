(function(){
  var STORAGE_KEY = 'ahmd_nl_popup_dismissed';
  var SCROLL_THRESHOLD = 0.5; // 50% of page scrolled
  var TIME_THRESHOLD_MS = 25000; // 25 seconds

  try {
    if (localStorage.getItem(STORAGE_KEY)) return;
  } catch (e) {
    // localStorage unavailable; proceed without persistence
  }

  var overlay, triggered = false;

  function showPopup(){
    if (triggered) return;
    triggered = true;
    overlay = document.getElementById('nl-popup-overlay');
    if (!overlay) return;
    overlay.classList.add('is-open');
    document.body.classList.add('nl-popup-lock');
  }

  function dismissPopup(){
    if (overlay) {
      overlay.classList.remove('is-open');
      document.body.classList.remove('nl-popup-lock');
    }
    try { localStorage.setItem(STORAGE_KEY, '1'); } catch (e) {}
  }

  function checkScroll(){
    var doc = document.documentElement;
    var scrollTop = window.scrollY || doc.scrollTop;
    var scrollHeight = doc.scrollHeight - doc.clientHeight;
    if (scrollHeight > 0 && (scrollTop / scrollHeight) >= SCROLL_THRESHOLD) {
      showPopup();
      window.removeEventListener('scroll', checkScroll);
    }
  }

  window.addEventListener('scroll', checkScroll, { passive: true });
  window.setTimeout(showPopup, TIME_THRESHOLD_MS);

  document.addEventListener('DOMContentLoaded', function(){
    var closeBtn = document.getElementById('nl-popup-close');
    var overlayEl = document.getElementById('nl-popup-overlay');
    if (closeBtn) closeBtn.addEventListener('click', dismissPopup);
    if (overlayEl) overlayEl.addEventListener('click', function(e){
      if (e.target === overlayEl) dismissPopup();
    });
    document.addEventListener('keydown', function(e){
      if (e.key === 'Escape') dismissPopup();
    });
  });
})();
