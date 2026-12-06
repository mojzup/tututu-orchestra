/* Stretch the last photo(s) so the final row of the gallery never has a hole. */
(function () {
  function fill() {
    var g = document.querySelector('.gallery'); if (!g) return;
    var items = g.querySelectorAll('.gallery-item'); if (!items.length) return;
    var last = items[items.length - 1];
    last.style.gridColumnEnd = '';
    var gr = g.getBoundingClientRect(), lr = last.getBoundingClientRect();
    var pad = parseFloat(getComputedStyle(g).paddingRight) || 0;
    if (gr.right - pad - lr.right > 20) last.style.gridColumnEnd = '-1';
  }
  window.addEventListener('load', fill); window.addEventListener('resize', fill);
})();
