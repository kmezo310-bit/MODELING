// ===== STATE =====
let currentChapter = 0;
let showArabic = true;
let openCards = {};
let activeQuizzes = {};
let progress = {};
let quizAllQ = [];
let quizIdx = 0;
let quizScore = 0;
let quizMode = 'mcq';

// ===== INIT =====
window.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    document.getElementById('splash-screen').style.display = 'none';
    document.getElementById('app').classList.remove('hidden');
    buildNav();
    buildDots();
    renderChapter(0);
    loadProgress();
  }, 900);
  document.getElementById('sidebar-toggle').addEventListener('click', toggleSidebar);
  document.getElementById('mobile-menu-btn').addEventListener('click', () => document.getElementById('sidebar').classList.toggle('mobile-open'));
  document.getElementById('prev-btn').addEventListener('click', () => goChapter(currentChapter - 1));
  document.getElementById('next-btn').addEventListener('click', () => goChapter(currentChapter + 1));
  document.getElementById('theme-toggle').addEventListener('click', toggleTheme);
  document.getElementById('lang-toggle').addEventListener('click', toggleLang);
  document.getElementById('quiz-mode-btn').addEventListener('click', openQuizMode);
  document.getElementById('quiz-close').addEventListener('click', () => document.getElementById('quiz-modal').classList.add('hidden'));
});

function buildNav() {
  const nav = document.getElementById('chapter-nav');
  nav.innerHTML = CHAPTERS.map((ch, i) => `<li><a href="#" class="${i===0?'active':''}" onclick="goChapter(${i});return false;" id="nav-ch-${i}"><span class="ch-icon">${ch.icon}</span><span class="ch-label">${ch.badge}<br><small>${ch.title}</small></span><span class="ch-badge">${ch.concepts.length}</span></a></li>`).join('');
}

function buildDots() {
  const dots = document.getElementById('chapter-dots');
  dots.innerHTML = CHAPTERS.map((_, i) => `<div class="dot ${i===0?'active':''}" onclick="goChapter(${i})" title="Ch ${i+1}"></div>`).join('');
}

function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('collapsed');
  document.getElementById('main-content').classList.toggle('expanded');
}

function goChapter(idx) {
  if (idx < 0 || idx >= CHAPTERS.length) return;
  currentChapter = idx;
  renderChapter(idx);
  updateNav(idx);
  window.scrollTo(0,0);
}

function updateNav(idx) {
  document.querySelectorAll('#chapter-nav a').forEach((a,i) => a.classList.toggle('active', i===idx));
  document.querySelectorAll('.dot').forEach((d,i) => d.classList.toggle('active', i===idx));
  document.getElementById('prev-btn').disabled = idx === 0;
  document.getElementById('next-btn').disabled = idx === CHAPTERS.length - 1;
  document.getElementById('top-bar-chapter').textContent = `${CHAPTERS[idx].badge} — ${CHAPTERS[idx].title}`;
}

function renderChapter(idx) {
  const ch = CHAPTERS[idx];
  const wrapper = document.getElementById('content-wrapper');
  wrapper.innerHTML = `
    <div class="chapter-heading">
      <div class="chapter-badge">${ch.badge}</div>
      <h2>${ch.icon} ${ch.title}</h2>
      <div class="ch-ar">${ch.titleAr}</div>
    </div>
    ${ch.concepts.map(c => renderCard(c)).join('')}`;
  ch.concepts.forEach(c => { if (openCards[c.id]) openCardById(c.id); });
  if (window.MathJax) MathJax.typesetPromise && MathJax.typesetPromise();
}

function renderCard(c) {
  return `
  <div class="concept-card" id="card-${c.id}">
    <div class="card-header" onclick="toggleCard('${c.id}')" id="header-${c.id}">
      <div class="card-icon">${c.icon}</div>
      <div class="card-titles">
        <div class="card-en" dir="auto">${c.en}</div>
        <div class="card-ar" dir="auto">${c.ar}</div>
      </div>
      <span class="card-toggle">▼</span>
    </div>
    <div class="card-body collapsed" id="body-${c.id}">
      ${renderExplain(c)}
      ${c.formula ? renderFormula(c.formula) : ''}
      ${c.whenToUse ? renderWhen(c.whenToUse) : ''}
      ${c.steps ? renderSteps(c.steps) : ''}
      ${c.example ? renderExample(c.example) : ''}
      <div class="quiz-trigger">
        <button class="btn-quiz" onclick="toggleInlineQuiz('${c.id}')">🎯 Quiz Me</button>
      </div>
      <div id="quiz-${c.id}"></div>
    </div>
  </div>`;
}

function renderExplain(c) {
  return `<div class="explain-block">
    <h4 dir="auto">📖 Explanation</h4>
    <div class="explain-en" dir="auto">${c.explain.en}</div>
    <div class="explain-ar ${showArabic?'':'hidden-ar'}" dir="auto">${c.explain.ar}</div>
  </div>`;
}

function renderFormula(f) {
  return `<div class="formula-block">
    <div class="formula-label" dir="auto">📐 ${f.label}</div>
    <div class="formula-body" dir="ltr">${f.body.replace(/\n/g,'<br>')}</div>
    ${f.vars ? `<div class="formula-vars">${f.vars.map(v=>`<div class="var-row"><span class="var-name" dir="ltr">${v.name}</span><span class="var-desc" dir="auto">${v.desc}</span></div>`).join('')}</div>` : ''}
    ${f.note ? `<div class="formula-note" dir="auto">💡 ${f.note}</div>` : ''}
  </div>`;
}

function renderWhen(w) {
  return `<div class="when-block">
    <h4 dir="auto">✅ When to Use — متى تستخدمه؟</h4>
    <ul class="card-list">${w.map(i=>`<li dir="auto">${i}</li>`).join('')}</ul>
  </div>`;
}

function renderSteps(steps) {
  return `<div class="explain-block">
    <h4 dir="auto">📋 Steps — خطوات الحل</h4>
    <ol class="steps-list">${steps.map(s=>`<li dir="auto">${s}</li>`).join('')}</ol>
  </div>`;
}

function renderExample(ex) {
  return `<div class="example-block">
    <div class="example-header" dir="auto">💡 Worked Example — مثال محلول</div>
    <div class="example-q" dir="auto"><strong>Q:</strong> ${ex.q}</div>
    <div class="example-sol" dir="auto">${ex.sol.replace(/\n/g,'<br>')}</div>
  </div>`;
}

function toggleCard(id) {
  const body = document.getElementById(`body-${id}`);
  const header = document.getElementById(`header-${id}`);
  const isOpen = !body.classList.contains('collapsed');
  body.classList.toggle('collapsed', isOpen);
  header.classList.toggle('open', !isOpen);
  openCards[id] = !isOpen;
  if (!isOpen) markProgress(id);
}

function openCardById(id) {
  const body = document.getElementById(`body-${id}`);
  const header = document.getElementById(`header-${id}`);
  if (body) { body.classList.remove('collapsed'); header.classList.add('open'); }
}

function markProgress(id) {
  progress[id] = true;
  saveProgress();
  updateProgressBar();
}

function updateProgressBar() {
  const total = CHAPTERS.reduce((s,ch) => s + ch.concepts.length, 0);
  const done = Object.keys(progress).length;
  const pct = Math.round((done/total)*100);
  document.getElementById('progress-bar').style.width = pct + '%';
  document.getElementById('progress-pct').textContent = pct + '%';
}

function saveProgress() { try { localStorage.setItem('ms_progress', JSON.stringify(progress)); } catch(e){} }
function loadProgress() {
  try { const p = localStorage.getItem('ms_progress'); if(p) progress = JSON.parse(p); } catch(e){}
  updateProgressBar();
}

function toggleTheme() {
  const isDark = !document.documentElement.hasAttribute('data-theme');
  document.documentElement.setAttribute('data-theme', isDark ? 'light' : '');
  document.getElementById('theme-toggle').textContent = isDark ? '☀️' : '🌙';
}

function toggleLang() {
  showArabic = !showArabic;
  document.querySelectorAll('.explain-ar').forEach(el => el.classList.toggle('hidden-ar', !showArabic));
  document.querySelectorAll('.card-ar').forEach(el => el.style.display = showArabic ? '' : 'none');
  showToast(showArabic ? '🌐 Arabic ON' : '🌐 Arabic OFF');
}

function toggleInlineQuiz(cid) {
  const container = document.getElementById(`quiz-${cid}`);
  if (container.innerHTML) { container.innerHTML = ''; return; }
  const concept = findConcept(cid);
  if (!concept) return;
  activeQuizzes[cid] = { mode: 'mcq', answered: false };
  container.innerHTML = renderInlineQuiz(concept, 'mcq');
}

function renderInlineQuiz(c, mode) {
  const q = c.quiz;
  return `<div class="inline-quiz" id="iq-${c.id}">
    <div class="quiz-q">
      <div class="q-en" dir="auto">❓ ${q.q}</div>
      <div class="q-ar" dir="auto" style="${showArabic?'':'display:none'}">${q.qAr}</div>
    </div>
    <div class="quiz-mode-picker">
      <button class="mode-btn ${mode==='mcq'?'active':''}" onclick="switchMode('${c.id}','mcq')">📋 Multiple Choice</button>
      <button class="mode-btn ${mode==='essay'?'active':''}" onclick="switchMode('${c.id}','essay')">✏️ Essay</button>
    </div>
    ${mode==='mcq' ? renderMCQ(c) : renderEssay(c)}
  </div>`;
}

function renderMCQ(c) {
  const letters = ['A','B','C','D'];
  return `<div class="mcq-options">${c.quiz.options.map((opt,i) => `<button class="mcq-option" id="opt-${c.id}-${i}" onclick="checkMCQ('${c.id}','${opt.replace(/'/g,"\\'")}')"><span class="opt-letter">${letters[i]}</span><span dir="auto">${opt}</span></button>`).join('')}</div><div id="fb-${c.id}"></div>`;
}

function renderEssay(c) {
  return `<textarea class="essay-area" id="essay-${c.id}" placeholder="Write your answer... اكتب إجابتك..."></textarea><button class="btn-submit" onclick="checkEssay('${c.id}')">✔ Submit</button><div id="fb-${c.id}"></div>`;
}

function switchMode(cid, mode) {
  const concept = findConcept(cid);
  if (!concept) return;
  activeQuizzes[cid] = { mode, answered: false };
  const container = document.getElementById(`quiz-${cid}`);
  container.innerHTML = renderInlineQuiz(concept, mode);
}

function checkMCQ(cid, selected) {
  const concept = findConcept(cid);
  if (!concept || activeQuizzes[cid]?.answered) return;
  activeQuizzes[cid].answered = true;
  const correct = concept.quiz.answer;
  const isCorrect = selected === correct;
  concept.quiz.options.forEach((opt, i) => {
    const btn = document.getElementById(`opt-${cid}-${i}`);
    if (!btn) return;
    btn.classList.add('disabled');
    if (opt === correct) btn.classList.add('correct');
    else if (opt === selected && !isCorrect) btn.classList.add('wrong');
  });
  document.getElementById(`fb-${cid}`).innerHTML = isCorrect
    ? `<div class="quiz-feedback success">✅ Correct! أحسنت 🎉</div>`
    : `<div class="quiz-feedback info">❌ Answer: <strong>${correct}</strong></div>`;
  if (isCorrect) markProgress(cid);
}

function checkEssay(cid) {
  const concept = findConcept(cid);
  if (!concept) return;
  const val = (document.getElementById(`essay-${cid}`)?.value || '').trim();
  if (!val) { showToast('Write an answer first!'); return; }
  document.getElementById(`fb-${cid}`).innerHTML = `<div class="quiz-feedback info">📝 Model Answer: <strong>${concept.quiz.answer}</strong></div>`;
  markProgress(cid);
}

function openQuizMode() {
  quizAllQ = [];
  CHAPTERS.forEach(ch => ch.concepts.forEach(c => { if(c.quiz) quizAllQ.push({...c.quiz, cid: c.id}); }));
  quizAllQ = quizAllQ.sort(() => Math.random() - 0.5);
  quizIdx = 0; quizScore = 0; quizMode = 'mcq';
  document.getElementById('quiz-modal').classList.remove('hidden');
  renderQuizQuestion();
}

function renderQuizQuestion() {
  const body = document.getElementById('quiz-body');
  if (quizIdx >= quizAllQ.length) {
    const pct = Math.round((quizScore/quizAllQ.length)*100);
    body.innerHTML = `<div class="qm-score"><div class="score-num">${pct}%</div><p>${quizScore}/${quizAllQ.length} correct</p><p style="font-family:var(--font-ar);color:var(--accent)">${pct>=70?'ممتاز 🎉':'استمر في الدراسة 📚'}</p><button class="qm-restart" onclick="openQuizMode()">🔄 Restart</button></div>`;
    return;
  }
  const q = quizAllQ[quizIdx];
  const letters = ['A','B','C','D'];
  body.innerHTML = `
    <div class="qm-num">Q ${quizIdx+1}/${quizAllQ.length} | Score: ${quizScore}</div>
    <div class="qm-q" dir="auto">${q.q}</div>
    <div class="qm-q-ar" dir="auto" style="${showArabic?'':'display:none'}">${q.qAr}</div>
    <div class="qm-mode-picker">
      <button class="mode-btn ${quizMode==='mcq'?'active':''}" onclick="setQMode('mcq')">📋 MCQ</button>
      <button class="mode-btn ${quizMode==='essay'?'active':''}" onclick="setQMode('essay')">✏️ Essay</button>
    </div>
    ${quizMode==='mcq'
      ? `<div class="qm-options">${q.options.map((opt,i)=>`<button class="mcq-option" id="qopt-${i}" onclick="checkQMCQ('${opt.replace(/'/g,"\\'")}','${q.answer.replace(/'/g,"\\'")}')"><span class="opt-letter">${letters[i]}</span><span dir="auto">${opt}</span></button>`).join('')}</div>`
      : `<textarea class="essay-area" id="qm-essay" placeholder="Write..."></textarea><button class="btn-submit" onclick="checkQEssay('${q.answer.replace(/'/g,"\\'")}')">✔ Submit</button>`}
    <div id="qm-fb"></div>`;
}

function setQMode(mode) { quizMode = mode; renderQuizQuestion(); }

function checkQMCQ(selected, correct) {
  const isCorrect = selected === correct;
  if (isCorrect) quizScore++;
  const q = quizAllQ[quizIdx];
  document.querySelectorAll('.qm-options .mcq-option').forEach((btn, i) => {
    btn.classList.add('disabled'); btn.onclick = null;
    if (q.options[i] === correct) btn.classList.add('correct');
    else if (q.options[i] === selected && !isCorrect) btn.classList.add('wrong');
  });
  document.getElementById('qm-fb').innerHTML = `<div class="quiz-feedback ${isCorrect?'success':'info'}" style="margin-top:12px">${isCorrect?'✅ Correct!':'❌ Answer: <strong>'+correct+'</strong>'}</div><button class="qm-next" onclick="nextQ()" style="margin-top:12px">Next →</button>`;
}

function checkQEssay(correct) {
  const val = (document.getElementById('qm-essay')?.value||'').trim();
  if (!val) { showToast('Write first!'); return; }
  document.getElementById('qm-fb').innerHTML = `<div class="quiz-feedback info" style="margin-top:12px">📝 Model: <strong>${correct}</strong></div><button class="qm-next" onclick="nextQ()" style="margin-top:12px">Next →</button>`;
}

function nextQ() { quizIdx++; renderQuizQuestion(); }
function findConcept(cid) { for(const ch of CHAPTERS) for(const c of ch.concepts) if(c.id===cid) return c; return null; }
function showToast(msg) { const t=document.getElementById('toast'); t.textContent=msg; t.classList.remove('hidden'); setTimeout(()=>t.classList.add('hidden'),2500); }
