(function () {
  const HD = window.HD;
  const field = document.getElementById('donutField');
  const counter = document.getElementById('donutCount');
  let total = 0;

  function build() {
    field.innerHTML = '';
    const n = innerWidth < 600 ? 20 : 32;
    for (let k = 0; k < n; k++) {
      const b = document.createElement('button');
      b.className = 'donut'; b.setAttribute('aria-label', 'סופגנייה');
      b.style.setProperty('--d', (Math.random() * 3).toFixed(2) + 's');
      b.style.setProperty('--r', (Math.random() * 20 - 10).toFixed(0) + 'deg');
      b.innerHTML = HD.sufgSvg();
      b.onclick = e => burst(b, e);
      field.appendChild(b);
    }
  }

  function burst(b, e) {
    const r = b.getBoundingClientRect();
    const x = e.clientX || r.left + r.width / 2, y = e.clientY || r.top + r.height / 2;
    b.classList.remove('squish'); void b.offsetWidth; b.classList.add('squish');
    HD.confetti(x, y, 40); total += 40; counter.textContent = total;
  }

  document.getElementById('donutRain').onclick = () => {
    let k = 0;
    const t = setInterval(() => {
      HD.confetti(Math.random() * innerWidth, -10, 18); total += 18; counter.textContent = total;
      if (++k > 25) clearInterval(t);
    }, 90);
  };

  HD.donuts = { onShow() { if (!field.children.length) build(); } };
})();
