(function () {
  const HD = window.HD, ROUND = 8;
  const root = document.getElementById('screen-quiz');
  let qs, i, score, locked;

  function start() {
    const pool = HD.QUESTIONS.filter(HD.forGrade);
    qs = HD.shuffle(pool).slice(0, ROUND).map(q => {
      const opts = HD.shuffle(q.o.map((t, idx) => ({ t, ok: idx === q.a })));
      return { q: q.q, why: q.why, opts };
    });
    i = 0; score = 0; render();
  }

  function render() {
    locked = false;
    if (i >= qs.length) return end();
    const q = qs[i];
    root.innerHTML = `
      <div class="screen-head"><h2>🧠 חידון חנוכה – כיתה ${HD.state.grade === 1 ? "א'" : "ו'"}</h2>
        <div class="progress"><div style="width:${i / qs.length * 100}%"></div></div>
        <p>שאלה ${i + 1} מתוך ${qs.length} · ניקוד: <b>${score}</b></p></div>
      <div class="quiz-card">
        <h3 class="question">${q.q} ${HD.sayBtn(q.q)}</h3>
        <div class="answers">${q.opts.map((o, k) => `<button class="answer" data-k="${k}">${o.t}</button>`).join('')}</div>
        <div class="feedback" id="fb" hidden></div>
        <button class="btn big" id="next" hidden>${i === qs.length - 1 ? 'לסיכום 🏆' : 'השאלה הבאה ⬅'}</button>
      </div>`;
    root.querySelectorAll('.answer').forEach(b => b.onclick = () => answer(+b.dataset.k, b));
    root.querySelector('#next').onclick = () => { i++; render(); };
  }

  function answer(k, btn) {
    if (locked) return; locked = true;
    const q = qs[i], ok = q.opts[k].ok, fb = root.querySelector('#fb');
    root.querySelectorAll('.answer').forEach((b, idx) => { b.disabled = true; if (q.opts[idx].ok) b.classList.add('right'); });
    if (ok) { score++; HD.addStars(1); const r = btn.getBoundingClientRect(); HD.confetti(r.left + r.width / 2, r.top, 28); }
    else btn.classList.add('wrong');
    fb.hidden = false; fb.className = 'feedback ' + (ok ? 'good' : 'bad');
    fb.innerHTML = (ok ? HD.pick(['🎉 כל הכבוד!', '⭐ מעולה!', '🕎 נכון מאוד!', '👏 יפה מאוד!']) : HD.pick(['🙂 כמעט! נסו שוב בשאלה הבאה.', '💪 לא נורא, לומדים!'])) + '<br><small>' + q.why + '</small>';
    root.querySelector('#next').hidden = false;
  }

  function end() {
    const stars = score >= 7 ? 3 : score >= 5 ? 2 : score >= 3 ? 1 : 0;
    const msg = ['לא נורא, אפשר לנסות שוב! 💪', 'התחלה טובה! 🙂', 'כל הכבוד! 👏', 'אלופי חנוכה! 🏆'][stars];
    root.innerHTML = `<div class="quiz-card center"><h2>סיימתם!</h2><div class="big-stars">${'⭐'.repeat(stars) || '🕯️'}</div>
      <p class="score">${score} תשובות נכונות מתוך ${qs.length}</p><p>${msg}</p>
      <button class="btn big" id="again">🔁 סבב חדש</button></div>`;
    root.querySelector('#again').onclick = start;
    if (stars >= 2) { HD.confetti(innerWidth / 2, innerHeight / 3, 120); }
  }

  HD.quiz = { start, onShow() { if (!qs) start(); }, onGradeChange() { if (qs) start(); } };
})();
