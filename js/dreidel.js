(function () {
  const HD = window.HD, LETTERS = ['נ', 'ג', 'ה', 'פ'];
  const root = document.getElementById('screen-dreidel');
  let log = HD.store.get('dreidelLog', []);       // [{l, text}]
  let current = null;

  /* מחזיר משימה שמתחילה באות המדויקת ומתאימה לכיתה; נמנע מחזרה על הקודמת */
  function taskFor(letter) {
    let pool = HD.DREIDEL[letter].tasks.filter(HD.forGrade).filter(t => t.text.charAt(0) === letter);
    if (!pool.length) pool = HD.DREIDEL[letter].tasks.filter(t => t.text.charAt(0) === letter);
    const alt = pool.filter(t => !current || t.text !== current.text);
    return HD.pick(alt.length ? alt : pool);
  }

  function render() {
    const counts = LETTERS.map(l => log.filter(e => e.l === l).length);
    root.innerHTML = `<div class="screen-head"><h2>🎲 יומן תוצאות סביבון</h2>
      <p>סובבו סביבון אמיתי, ולחצו על האות שיצאה (אפשר גם להקליד אותה במקלדת).</p></div>
      <div class="letters">${LETTERS.map((l, k) => `<button class="letter" style="--c:${HD.DREIDEL[l].color}" data-l="${l}">
        <span class="lt">${l}</span><span class="lw">${HD.DREIDEL[l].word}</span><span class="cnt">${counts[k]}</span></button>`).join('')}</div>
      <div class="task-reveal" id="reveal">${current ? revealHtml() : '<p class="hint">👆 בחרו אות כדי לקבל משימה!</p>'}</div>
      <div class="log"><h3>היומן שלנו (${log.length} הטלות) <button class="btn small" id="lClear">ניקוי</button></h3>
        <ul>${log.slice().reverse().slice(0, 12).map(e => `<li><b style="color:${HD.DREIDEL[e.l].color}">${e.l}</b> – ${e.text}</li>`).join('') || '<li class="hint">עדיין אין הטלות.</li>'}</ul></div>`;
    root.querySelectorAll('.letter').forEach(b => b.onclick = () => choose(b.dataset.l));
    root.querySelector('#lClear').onclick = () => { log = []; current = null; HD.store.set('dreidelLog', log); render(); };
    const a = root.querySelector('#another');
    if (a) a.onclick = () => { current = { l: current.l, text: taskFor(current.l).text }; log[log.length - 1].text = current.text; HD.store.set('dreidelLog', log); render(); };
    const d = root.querySelector('#taskDone');
    if (d) d.onclick = () => { HD.addStars(2); const r = d.getBoundingClientRect(); HD.confetti(r.left + r.width / 2, r.top, 50); d.disabled = true; d.textContent = '✔ כל הכבוד!'; };
  }

  function revealHtml() {
    const l = current.l;
    return `<div class="reveal-card" style="--c:${HD.DREIDEL[l].color}"><div class="rl">${l}</div>
      <div><h3>המשימה שלכם:</h3><p class="rt">${current.text} ${HD.sayBtn(current.text)}</p>
      <button class="btn" id="taskDone">ביצענו! +2 ⭐</button>
      <button class="btn ghost" id="another">משימה אחרת 🔄</button></div></div>`;
  }

  function choose(l) {
    const t = taskFor(l);
    current = { l, text: t.text };
    log.push({ l, text: t.text }); if (log.length > 200) log.shift();
    HD.store.set('dreidelLog', log);
    render();
    root.querySelector('#reveal').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  addEventListener('keydown', e => {
    if (!root.classList.contains('active') || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
    if (LETTERS.includes(e.key)) choose(e.key);
  });

  HD.dreidel = { onShow: render, onGradeChange() { current = null; render(); } };
})();
