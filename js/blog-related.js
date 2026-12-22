// Renders the "More From the Blog" strip on a blog post page,
// showing the latest post from the shared catalog in blog-posts-data.js
// and excluding the post currently being viewed.
(function(){
  var grid = document.getElementById('more-posts-grid');
  if(!grid || !window.BLOG_POSTS) return;
  var exclude = grid.getAttribute('data-exclude');
  // Only the most recently published post, not counting the current one.
  var posts = window.BLOG_POSTS.filter(function(p){ return p.slug !== exclude; })
    .sort(function(x, y){ return new Date(y.dateDisplay) - new Date(x.dateDisplay); })
    .slice(0, 1);
  if(!posts.length){ grid.closest('.more-posts').style.display = 'none'; return; }
  grid.innerHTML = posts.map(function(p){
    return '<a href="' + p.url + '" class="blog-strip-item">' +
      '<img class="blog-strip-thumb" src="' + p.image + '" alt="' + p.imageAlt + '" loading="lazy">' +
      '<div class="blog-strip-body">' +
        '<span class="blog-strip-eyebrow">Next Article</span>' +
        '<h3 class="blog-strip-title">' + p.title + '</h3>' +
      '</div>' +
      '<svg class="blog-strip-arrow" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" style="transform:rotate(-90deg);transform-origin:50% 50%;"/></svg>' +
    '</a>';
  }).join('');
})();
