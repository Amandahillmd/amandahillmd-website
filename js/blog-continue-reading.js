// Renders the "Continue Reading" card grid on a blog post page,
// pulling from the shared catalog in blog-posts-data.js and excluding
// the post currently being viewed.
(function(){
  var grid = document.getElementById('continue-reading-grid');
  if(!grid || !window.BLOG_POSTS) return;
  var exclude = grid.getAttribute('data-exclude');
  var posts = window.BLOG_POSTS.filter(function(p){ return p.slug !== exclude; });
  if(!posts.length){ grid.closest('.continue-reading').style.display = 'none'; return; }
  grid.innerHTML = posts.map(function(p){
    return '<a href="' + p.url + '" class="continue-reading-card">' +
      '<img src="' + p.image + '" alt="' + p.imageAlt + '" loading="lazy">' +
      '<span class="continue-reading-date">' + p.dateDisplay + '</span>' +
      '<h3>' + p.title + '</h3>' +
      '<p>' + p.excerpt + '</p>' +
      '<span class="continue-reading-link">View Details</span>' +
    '</a>';
  }).join('');
})();
