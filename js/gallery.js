/* Gallery: keeps the sizes you set (wide, tall, big) and fills any empty
   cell by stretching a neighbouring photo, so the grid never has holes. */
(function () {
  function layout() {
    var g = document.querySelector('.gallery'); if (!g) return;
    var items = [].slice.call(g.querySelectorAll('.gallery-item'));
    items.forEach(function (el) { el.style.gridColumn = ''; el.style.gridRow = ''; });
    var cs = getComputedStyle(g);
    var cols = cs.gridTemplateColumns.split(' ').length;
    var gap = parseFloat(cs.columnGap) || 0, rgap = parseFloat(cs.rowGap) || 0;
    var gr = g.getBoundingClientRect();
    var left = gr.left + (parseFloat(cs.paddingLeft) || 0), top = gr.top + (parseFloat(cs.paddingTop) || 0);
    var colW = (gr.width - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0) - gap * (cols - 1)) / cols;
    var rowH = parseFloat(cs.gridAutoRows) || 200;
    var boxes = items.map(function (el) {
      var r = el.getBoundingClientRect();
      var b = { el: el,
        c0: Math.round((r.left - left) / (colW + gap)), c1: Math.round((r.right - left + gap) / (colW + gap)),
        r0: Math.round((r.top - top) / (rowH + rgap)), r1: Math.round((r.bottom - top + rgap) / (rowH + rgap)) };
      return b;
    });
    var rows = 0; boxes.forEach(function (b) { rows = Math.max(rows, b.r1); });
    function pin(b) { b.el.style.gridColumn = (b.c0 + 1) + ' / ' + (b.c1 + 1); b.el.style.gridRow = (b.r0 + 1) + ' / ' + (b.r1 + 1); }
    boxes.forEach(pin);
    function at(r, c) { for (var i = 0; i < boxes.length; i++) { var b = boxes[i]; if (r >= b.r0 && r < b.r1 && c >= b.c0 && c < b.c1) return b; } return null; }
    var changed = true, guard = 0;
    while (changed && guard++ < 200) {
      changed = false;
      for (var r = 0; r < rows; r++) for (var c = 0; c < cols; c++) {
        if (at(r, c)) continue;
        var L = c > 0 ? at(r, c - 1) : null, R = c < cols - 1 ? at(r, c + 1) : null;
        if (L && L.r0 === r && L.r1 === r + 1) { L.c1 = c + 1; pin(L); changed = true; }
        else if (R && R.r0 === r && R.r1 === r + 1) { R.c0 = c; pin(R); changed = true; }
        else if (L && L.c1 === c) {
          // neighbour spans several rows: grow it if the whole column strip beside it is empty
          var ok = true; for (var k = L.r0; k < L.r1; k++) if (at(k, c)) ok = false;
          if (ok) { L.c1 = c + 1; pin(L); changed = true; }
        }
        if (!changed) {
          // grow the photo above downwards if the row beneath it is empty
          var U = r > 0 ? at(r - 1, c) : null;
          if (U && U.r1 === r) {
            var free = true; for (var q = U.c0; q < U.c1; q++) if (at(r, q)) free = false;
            if (free) { U.r1 = r + 1; pin(U); changed = true; }
          }
        }
      }
    }
  }
  var t; function later() { clearTimeout(t); t = setTimeout(layout, 120); }
  window.addEventListener('load', layout); window.addEventListener('resize', later);
})();
