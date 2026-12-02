/* כלי עזר משותפים: אחסון, כוכבים, טוסט, קונפטי */
(function () {
  const HD = window.HD;

  HD.store = {
    get(k, d) { try { const v = localStorage.getItem('hd_' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('hd_' + k, JSON.stringify(v)); } catch (e) {} }
  };

  HD.state = { grade: HD.store.get('grade', 1) === 3 ? 1 : HD.store.get('grade', 1), stars: HD.store.get('stars', 0) };

  HD.shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  HD.pick = a => a[Math.floor(Math.random() * a.length)];
  HD.forGrade = (item) => item.level === 0 || item.level === HD.state.grade;

  HD.addStars = function (n) {
    HD.state.stars = Math.max(0, HD.state.stars + n);
    HD.store.set('stars', HD.state.stars);
    const el = document.getElementById('starCount');
    el.textContent = HD.state.stars;
    el.parentElement.classList.remove('pop'); void el.offsetWidth; el.parentElement.classList.add('pop');
  };

  let toastTimer;
  HD.toast = function (msg) {
    const t = document.getElementById('toast');
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
  };

  /* ---- קונפטי סופגניות על קנבס ---- */
  const canvas = document.getElementById('confetti');
  const ctx = canvas.getContext('2d');
  let parts = [], raf = null;
  const COLORS = ['#e0245e', '#f5a300', '#2f6fed', '#7b3fe4', '#19b36b'];

  function resize() { canvas.width = innerWidth * devicePixelRatio; canvas.height = innerHeight * devicePixelRatio; }
  addEventListener('resize', resize); resize();

  function drawMini(p) {
    const s = p.size * devicePixelRatio;
    ctx.save();
    ctx.translate(p.x * devicePixelRatio, p.y * devicePixelRatio);
    ctx.rotate(p.rot);
    ctx.globalAlpha = Math.min(1, p.life / 25);
    ctx.fillStyle = '#e8963a'; ctx.beginPath(); ctx.ellipse(0, 0, s, s * .75, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(0, -s * .22, s * .72, s * .38, 0, 0, 7); ctx.fill();
    ctx.fillStyle = p.color; ctx.beginPath(); ctx.arc(0, -s * .22, s * .2, 0, 7); ctx.fill();
    ctx.restore();
  }

  function tick() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    parts = parts.filter(p => p.life > 0 && p.y < innerHeight + 60);
    for (const p of parts) {
      p.vy += .25; p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.life--;
      drawMini(p);
    }
    raf = parts.length ? requestAnimationFrame(tick) : null;
    if (!raf) ctx.clearRect(0, 0, canvas.width, canvas.height);
  }

  HD.confetti = function (x, y, count) {
    count = count || 36;
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2, sp = 3 + Math.random() * 8;
      parts.push({ x, y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - 5, rot: Math.random() * 6, vr: (Math.random() - .5) * .3,
        size: 7 + Math.random() * 9, color: HD.pick(COLORS), life: 80 + Math.random() * 60 });
    }
    if (parts.length > 600) parts.splice(0, parts.length - 600);
    if (!raf) raf = requestAnimationFrame(tick);
  };

  /* הקראה בקול – עוזר לתלמידי כיתה א' שעוד לומדים לקרוא */
  HD.speak = function (text) {
    try { if (!window.speechSynthesis) return; speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text); u.lang = 'he-IL'; u.rate = .9; speechSynthesis.speak(u); } catch (e) {}
  };
  document.addEventListener('click', e => { const b = e.target.closest('[data-say]'); if (b) HD.speak(b.dataset.say.replace(/&quot;/g, '"')); });
  HD.sayBtn = t => '<button class="say" aria-label="הקראה" data-say="' + String(t).replace(/"/g, '&quot;') + '">🔊</button>';

  HD.sufgSvg = (cls) => '<svg class="' + (cls || '') + '" viewBox="0 0 100 100"><use href="#sufg"/></svg>';
})();
