// Sparkle trail and click burst. Off on touch screens and for people who ask for less motion.
if (matchMedia('(pointer:fine)').matches && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
  const arrow = fill => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="30" height="30"><path d="M3 3l8 23 4-9 9-4z" fill="${fill}" stroke="#15131f" stroke-width="2.5" stroke-linejoin="round"/></svg>`)}") 3 3`;
  document.head.appendChild(document.createElement('style')).textContent =
    `body{cursor:${arrow('#4f5dff')},auto}a,button,summary,.worker{cursor:${arrow('#ffd84d')},pointer}`;
  const c = document.body.appendChild(document.createElement('canvas')), g = c.getContext('2d');
  c.id = 'magic'; c.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:99';
  const fit = () => { c.width = innerWidth; c.height = innerHeight; }; fit(); addEventListener('resize', fit);
  const colors = ['#4f5dff', '#ff7aa8', '#ffd84d', '#12a873', '#ef4d3c'];
  let stars = [], running = false;
  const add = (x, y, n, force) => {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * 7, v = Math.random() * force;
      stars.push({x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1, r: 6 + Math.random() * 7, color: colors[Math.random() * 5 | 0]});
    }
    stars = stars.slice(-200);
    if (!running) { running = true; requestAnimationFrame(frame); }
  };
  function frame() {
    g.clearRect(0, 0, c.width, c.height);
    stars = stars.filter(s => (s.life -= .025) > 0);
    for (const s of stars) {
      s.x += s.vx; s.y += s.vy; s.vy += .05;
      const r = s.r * s.life;
      g.fillStyle = s.color; g.beginPath();                 // four-point sparkle
      g.moveTo(s.x, s.y - r); g.quadraticCurveTo(s.x, s.y, s.x + r, s.y); g.quadraticCurveTo(s.x, s.y, s.x, s.y + r);
      g.quadraticCurveTo(s.x, s.y, s.x - r, s.y); g.quadraticCurveTo(s.x, s.y, s.x, s.y - r); g.fill();
    }
    if (stars.length) requestAnimationFrame(frame); else running = false;
  }
  addEventListener('pointermove', e => add(e.clientX, e.clientY, 2, 1.2));
  addEventListener('pointerdown', e => add(e.clientX, e.clientY, 28, 6));
}
