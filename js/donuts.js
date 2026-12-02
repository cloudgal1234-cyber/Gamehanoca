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
    setTimeout(showTask, 450);
  }

  /* משימת שטח אקראית (מתאימה לכיתה), בלי לחזור על הקודמת */
  let last = -1;
  function showTask() {
    if (!document.getElementById('screen-donuts').classList.contains('active')) return;
    const pool = HD.DONUT_TASKS.map((t, i) => ({ t, i })).filter(x => HD.forGrade(x.t));
    const opts = pool.filter(x => x.i !== last);
    const pick = HD.pick(opts.length ? opts : pool);
    last = pick.i;
    const m = document.getElementById('taskModal'), t = pick.t;
    m.querySelector('#mIcon').textContent = t.icon;
    m.querySelector('#mTitle').textContent = t.title;
    m.querySelector('#mText').innerHTML = t.text + ' ' + HD.sayBtn(t.text);
    const done = m.querySelector('#mDone'); done.disabled = false; done.textContent = 'ביצענו! +3 ⭐';
    m.hidden = false;
  }
  const modal = document.getElementById('taskModal');
  modal.querySelector('#mClose').onclick = () => { modal.hidden = true; };
  modal.onclick = e => { if (e.target === modal) modal.hidden = true; };
  modal.querySelector('#mDone').onclick = e => {
    HD.addStars(3); const r = e.target.getBoundingClientRect(); HD.confetti(r.left + r.width / 2, r.top, 60);
    setTimeout(() => { modal.hidden = true; }, 700); e.target.disabled = true; e.target.textContent = '✔ כל הכבוד!';
  };

  document.getElementById('donutRain').onclick = () => {
    let k = 0;
    const t = setInterval(() => {
      HD.confetti(Math.random() * innerWidth, -10, 18); total += 18; counter.textContent = total;
      if (++k > 25) clearInterval(t);
    }, 90);
  };

  HD.donuts = { onHide() { document.getElementById('taskModal').hidden = true; }, onShow() { if (!field.children.length) build(); } };
})();
