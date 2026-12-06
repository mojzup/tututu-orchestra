/* Floating fireflies + drifting suns. Purely decorative; off for "reduce motion". */
(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var c = document.createElement('canvas');
  c.className = 'fireflies';
  c.setAttribute('aria-hidden', 'true');
  document.body.appendChild(c);
  var ctx = c.getContext('2d'), W, H, dpr = Math.min(window.devicePixelRatio || 1, 2);
  function size() { W = window.innerWidth; H = window.innerHeight; c.width = W * dpr; c.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
  size(); window.addEventListener('resize', size);

  var small = W < 700, flies = [], suns = [], i;
  var colours = ['252,211,77', '255,236,160', '255,170,90', '180,255,230'];
  for (i = 0; i < (small ? 18 : 38); i++) flies.push({
    x: Math.random() * W, y: Math.random() * H, r: 1 + Math.random() * 2.2,
    a: Math.random() * Math.PI * 2, s: .15 + Math.random() * .45, t: Math.random() * 100,
    f: .01 + Math.random() * .03, col: colours[(Math.random() * colours.length) | 0]
  });
  var img = new Image(); img.src = '/images/sun.png';
  for (i = 0; i < (small ? 2 : 4); i++) suns.push({
    x: Math.random() * W, y: Math.random() * H, size: 26 + Math.random() * 34,
    vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .25,
    rot: Math.random() * 6, vr: (Math.random() - .5) * .004, t: Math.random() * 100
  });

  function frame() {
    ctx.clearRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'lighter';
    flies.forEach(function (p) {
      p.t += p.f; p.a += (Math.random() - .5) * .25;
      p.x += Math.cos(p.a) * p.s; p.y += Math.sin(p.a) * p.s - .05;
      if (p.x < -20) p.x = W + 20; if (p.x > W + 20) p.x = -20;
      if (p.y < -20) p.y = H + 20; if (p.y > H + 20) p.y = -20;
      var glow = .35 + .65 * Math.max(0, Math.sin(p.t)), R = p.r * 7;
      var g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, R);
      g.addColorStop(0, 'rgba(' + p.col + ',' + (.9 * glow) + ')');
      g.addColorStop(.25, 'rgba(' + p.col + ',' + (.35 * glow) + ')');
      g.addColorStop(1, 'rgba(' + p.col + ',0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, R, 0, 7); ctx.fill();
    });
    ctx.globalCompositeOperation = 'source-over';
    if (img.complete && img.naturalWidth) suns.forEach(function (s) {
      s.t += .01; s.x += s.vx + Math.sin(s.t) * .15; s.y += s.vy + Math.cos(s.t * .8) * .15; s.rot += s.vr;
      if (s.x < -80) s.x = W + 80; if (s.x > W + 80) s.x = -80;
      if (s.y < -80) s.y = H + 80; if (s.y > H + 80) s.y = -80;
      ctx.save(); ctx.globalAlpha = .55 + .25 * Math.sin(s.t * 1.7);
      ctx.translate(s.x, s.y); ctx.rotate(s.rot);
      ctx.drawImage(img, -s.size / 2, -s.size / 2, s.size, s.size); ctx.restore();
    });
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
