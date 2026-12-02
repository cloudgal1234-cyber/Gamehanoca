(function () {
  const HD = window.HD;
  const root = document.getElementById('screen-field');
  let done = HD.store.get('fieldDone', {});

  function render() {
    const list = HD.FIELD_TASKS.map((t, idx) => ({ t, idx })).filter(x => HD.forGrade(x.t));
    const n = list.filter(x => done[x.idx]).length;
    root.innerHTML = `<div class="screen-head"><h2>🏃 משימות שטח בחצר</h2>
      <p>בצעו את המשימות עם הקבוצה וסמנו ✔ כשהצלחתם. כל משימה = 3 ⭐</p>
      <div class="progress"><div style="width:${list.length ? n / list.length * 100 : 0}%"></div></div>
      <p><b>${n}</b> מתוך ${list.length} משימות בוצעו <button class="btn small" id="fReset">איפוס</button></p></div>
      <div class="task-grid">${list.map(({ t, idx }) => `
        <article class="task ${done[idx] ? 'done' : ''}">
          <div class="task-icon">${t.icon}</div>
          <h3>${t.title}</h3>
          <p>${t.text} ${HD.sayBtn(t.text)}</p>
          <button class="btn ${done[idx] ? 'ghost' : ''}" data-i="${idx}">${done[idx] ? '✔ בוצע (לחצו לביטול)' : 'ביצענו! 🎉'}</button>
        </article>`).join('')}</div>`;
    root.querySelectorAll('.task .btn').forEach(b => b.onclick = e => {
      const i = b.dataset.i;
      if (done[i]) { delete done[i]; HD.addStars(-3); }
      else { done[i] = 1; HD.addStars(3); const r = b.getBoundingClientRect(); HD.confetti(r.left + r.width / 2, r.top, 40); }
      HD.store.set('fieldDone', done); render();
    });
    root.querySelector('#fReset').onclick = () => { done = {}; HD.store.set('fieldDone', done); render(); };
  }
  HD.field = { onShow: render, onGradeChange: render };
})();
