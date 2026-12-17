// Resources page: segmented tab filter (All / Newsletter / Podcasts / Blogs).
// Webinars are grouped under the "Podcasts" tab since both are recorded
// appearances. Deep links (e.g. /blog/#webinars from the nav dropdown)
// still work: the matching tab activates and the section scrolls into view.
(function () {
  var bar = document.querySelector('.resource-filter-tabs');
  if (!bar) return;

  var tabs = Array.prototype.slice.call(bar.querySelectorAll('.rf-tab'));
  var sections = Array.prototype.slice.call(document.querySelectorAll('[data-rf-category]'));
  var indicator = bar.querySelector('.rf-tab-indicator');

  var hashToFilter = {
    '#newsletter': 'newsletter',
    '#podcasts': 'podcasts',
    '#webinars': 'podcasts',
    '#articles': 'blogs'
  };

  function moveIndicator(tab) {
    if (!indicator || !tab) return;
    indicator.style.width = tab.offsetWidth + 'px';
    indicator.style.left = tab.offsetLeft + 'px';
  }

  function setActiveTab(filter) {
    var activeTab = null;
    tabs.forEach(function (t) {
      var isActive = t.getAttribute('data-filter') === filter;
      t.classList.toggle('is-active', isActive);
      t.setAttribute('aria-selected', isActive ? 'true' : 'false');
      if (isActive) activeTab = t;
    });
    moveIndicator(activeTab);
  }

  function applyFilter(filter) {
    sections.forEach(function (sec) {
      var match = filter === 'all' || sec.getAttribute('data-rf-category') === filter;
      sec.style.display = match ? '' : 'none';
    });
  }

  function handleHash(shouldScroll) {
    var h = window.location.hash;
    var filter = hashToFilter[h] || 'all';
    setActiveTab(filter);
    applyFilter(filter);
    if (shouldScroll && h) {
      var target = document.querySelector(h);
      if (target) {
        requestAnimationFrame(function () {
          target.scrollIntoView({ behavior: 'auto', block: 'start' });
        });
      }
    }
  }

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var filter = tab.getAttribute('data-filter');
      setActiveTab(filter);
      applyFilter(filter);
      var firstMatch = sections.filter(function (s) {
        return filter === 'all' || s.getAttribute('data-rf-category') === filter;
      })[0];
      if (window.history && history.replaceState) {
        history.replaceState(null, '', firstMatch ? '#' + firstMatch.id : window.location.pathname);
      }
    });
  });

  window.addEventListener('hashchange', function () { handleHash(true); });
  window.addEventListener('resize', function () {
    var active = tabs.filter(function (t) { return t.classList.contains('is-active'); })[0];
    moveIndicator(active);
  });

  handleHash(true);
})();
