(function () {
  const HD = window.HD;
  const screens = ['home', 'quiz', 'donuts', 'field', 'dreidel'];
  const mods = { quiz: HD.quiz, donuts: HD.donuts, field: HD.field, dreidel: HD.dreidel };

  const CARDS = [
    ['quiz', '🧠', 'חידון חנוכה', 'שאלות מפתיעות ומשוב מיידי', '#2f6fed'],
    ['donuts', '🍩', 'סופגנייה-מאניה', 'לחצו וראו קונפטי סופגניות', '#e0245e'],
    ['field', '🏃', 'משימות שטח', 'אתגרי תנועה לחצר', '#19b36b'],
    ['dreidel', '🎲', 'יומן סביבון', 'האות שיצאה = משימה חדשה', '#7b3fe4']
  ];
  document.getElementById('homeCards').innerHTML = CARDS.map(c =>
    `<button class="card" data-screen="${c[0]}" style="--c:${c[4]}"><span class="ci">${c[1]}</span><h3>${c[2]}</h3><p>${c[3]}</p></button>`).join('');

  function show(name) {
    if (!screens.includes(name)) name = 'home';
    if (name !== 'donuts') HD.donuts.onHide();
    screens.forEach(s => document.getElementById('screen-' + s).classList.toggle('active', s === name));
    document.querySelectorAll('.tab').forEach(t => t.classList.toggle('active', t.dataset.screen === name));
    if (mods[name]) mods[name].onShow();
    if (location.hash !== '#' + name) history.replaceState(null, '', '#' + name);
    scrollTo(0, 0);
  }
  document.addEventListener('click', e => { const t = e.target.closest('[data-screen]'); if (t) show(t.dataset.screen); });

  const sel = document.getElementById('grade');
  sel.value = HD.state.grade;
  sel.onchange = () => {
    HD.state.grade = +sel.value; HD.store.set('grade', HD.state.grade);
    Object.values(mods).forEach(m => m.onGradeChange && m.onGradeChange());
    HD.toast('עברנו לכיתה ' + (HD.state.grade === 1 ? "א'" : "ו'"));
  };

  document.getElementById('starCount').textContent = HD.state.stars;

  /* בדיקת תקינות לתוכן: כל משימת סביבון חייבת להתחיל באות שלה */
  Object.entries(HD.DREIDEL).forEach(([l, d]) => d.tasks.forEach(t => {
    if (t.text.charAt(0) !== l) console.warn('משימה לא מתחילה באות', l, t.text);
  }));

  show(location.hash.slice(1) || 'home');
})();
