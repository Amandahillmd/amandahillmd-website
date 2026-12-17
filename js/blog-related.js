// Renders the "More From the Blog" card grid on a blog post page,
// pulling from the shared catalog in blog-posts-data.js and excluding
// the post currently being viewed.
(function(){
  var grid = document.getElementById('more-posts-grid');
  if(!grid || !window.BLOG_POSTS) return;
  var exclude = grid.getAttribute('data-exclude');
  var posts = window.BLOG_POSTS.filter(function(p){ return p.slug !== exclude; });
  if(!posts.length){ grid.closest('.more-posts').style.display = 'none'; return; }
  grid.innerHTML = posts.map(function(p){
    return '<a href="' + p.url + '" class="blog-card">' +
      '<div class="blog-card-image"><img src="' + p.image + '" alt="' + p.imageAlt + '" loading="lazy"></div>' +
      '<div class="blog-card-body">' +
        '<span class="podcast-date">' + p.meta + '</span>' +
        '<h3>' + p.title + '</h3>' +
        '<p>' + p.excerpt + '</p>' +
        '<span class="podcast-link">Read &rarr;</span>' +
      '</div></a>';
  }).join('');
})();
