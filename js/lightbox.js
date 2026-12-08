/* Click a photo to see it large, with photo credit and a download link. */
(function () {
  var imgs = [].slice.call(document.querySelectorAll('.gallery-item img, .bento img'));
  if (!imgs.length) return;
  var box = document.createElement('div');
  box.className = 'lightbox'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.hidden = true;
  box.innerHTML = '<button class="lb-close" aria-label="Close">×</button>' +
    '<button class="lb-prev" aria-label="Previous photo">‹</button>' +
    '<figure><img alt=""><figcaption><span class="lb-credit"></span><a class="lb-download" download>Download ↓</a></figcaption></figure>' +
    '<button class="lb-next" aria-label="Next photo">›</button>';
  document.body.appendChild(box);
  var big = box.querySelector('img'), credit = box.querySelector('.lb-credit'), dl = box.querySelector('.lb-download'), i = 0;
  function show(n) {
    i = (n + imgs.length) % imgs.length;
    var im = imgs[i], src = im.getAttribute('src'), alt = im.getAttribute('alt') || '';
    var m = alt.match(/photo by (.+)$/i);
    big.src = src; big.alt = alt;
    credit.textContent = m ? 'Credits: ' + m[1] : '';
    dl.href = src;
  }
  function open(n) { show(n); box.hidden = false; document.body.style.overflow = 'hidden'; }
  function close() { box.hidden = true; document.body.style.overflow = ''; }
  imgs.forEach(function (im, n) {
    im.style.cursor = 'zoom-in'; im.tabIndex = 0;
    im.addEventListener('click', function () { open(n); });
    im.addEventListener('keydown', function (e) { if (e.key === 'Enter') open(n); });
  });
  box.querySelector('.lb-close').onclick = close;
  box.querySelector('.lb-prev').onclick = function (e) { e.stopPropagation(); show(i - 1); };
  box.querySelector('.lb-next').onclick = function (e) { e.stopPropagation(); show(i + 1); };
  box.addEventListener('click', function (e) { if (e.target === box) close(); });
  document.addEventListener('keydown', function (e) {
    if (box.hidden) return;
    if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') show(i - 1); if (e.key === 'ArrowRight') show(i + 1);
  });
})();
