(function(){
  var STORAGE_KEY = 'ahmd_nl_popup_dismissed';
  var cfg = window.AHMD_NL_POPUP_CONFIG || {};
  var MODE = cfg.mode || 'scroll-threshold'; // 'scroll-threshold' (default) or 'scroll-delay'
  var SCROLL_THRESHOLD = cfg.scrollThreshold || 0.5; // 50% of page scrolled
  var TIME_THRESHOLD_MS = cfg.timeThresholdMs || 25000; // 25 seconds
  var SCROLL_DELAY_MS = cfg.scrollDelayMs || 3000; // for 'scroll-delay' mode

  try {
    if (localStorage.getItem(STORAGE_KEY)) return;
  } catch (e) {
    // localStorage unavailable; proceed without persistence
  }

  var overlay, triggered = false, scrollDelayTimer = null;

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

  function checkScrollThreshold(){
    var doc = document.documentElement;
    var scrollTop = window.scrollY || doc.scrollTop;
    var scrollHeight = doc.scrollHeight - doc.clientHeight;
    if (scrollHeight > 0 && (scrollTop / scrollHeight) >= SCROLL_THRESHOLD) {
      showPopup();
      window.removeEventListener('scroll', checkScrollThreshold);
    }
  }

  function onFirstScrollStartDelay(){
    if (scrollDelayTimer || triggered) return;
    scrollDelayTimer = window.setTimeout(showPopup, SCROLL_DELAY_MS);
    window.removeEventListener('scroll', onFirstScrollStartDelay);
  }

  if (MODE === 'scroll-delay') {
    // Starts a short timer the moment the visitor begins scrolling, instead of
    // waiting for a scroll-depth percentage or a long flat timeout.
    window.addEventListener('scroll', onFirstScrollStartDelay, { passive: true });
  } else {
    window.addEventListener('scroll', checkScrollThreshold, { passive: true });
    window.setTimeout(showPopup, TIME_THRESHOLD_MS);
  }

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
