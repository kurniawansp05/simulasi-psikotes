/* =============================================
   SIMULASI PSIKOTEST — app.js
   App engine: routing, timer, scoring, localStorage, corrections
   ============================================= */

'use strict';

/* ---- Subtes Registry ---- */
const SUBTES_LIST = [
  { id:'a', label:'A', title:'Deret Angka & Pola Bilangan',               icon:'🔢', timer:10, desc:'Temukan pola pada deret angka dan tentukan bilangan berikutnya secara logis.' },
  { id:'b', label:'B', title:'Aritmatika & Soal Cerita',                   icon:'➕', timer:13, desc:'Selesaikan operasi hitung dan soal cerita matematika sehari-hari.' },
  { id:'c', label:'C', title:'Logika Penalaran & Silogisme',               icon:'🧩', timer:12, desc:'Uji kemampuan bernalar lewat silogisme, deduksi, dan induksi logis.' },
  { id:'d', label:'D', title:'Sinonim & Antonim',                          icon:'📚', timer:10, desc:'Tentukan persamaan kata (sinonim) atau lawan kata (antonim) dari kata yang diberikan.' },
  { id:'e', label:'E', title:'Analogi Verbal',                             icon:'🔗', timer:10, desc:'Temukan hubungan logis antar pasangan kata dan terapkan pola yang sama.' },
  { id:'f', label:'F', title:'Pemahaman Bacaan & Wacana',                  icon:'📖', timer:15, desc:'Baca wacana singkat lalu jawab pertanyaan tentang isi, makna, dan simpulan.' },
  { id:'g', label:'G', title:'Ketelitian & Kecepatan (Kode/Angka/Huruf)', icon:'⚡', timer:8,  desc:'Temukan kesamaan, perbedaan, atau pasangan kode dengan cepat dan tepat.' },
  { id:'h', label:'H', title:'Penalaran Spasial & Bangun Ruang',           icon:'📐', timer:12, desc:'Visualisasikan dan analisis bangun dua/tiga dimensi serta transformasinya.' },
  { id:'i', label:'I', title:'Pola Gambar & Rotasi',                       icon:'🔄', timer:12, desc:'Identifikasi pola, urutan, dan rotasi gambar dalam matriks atau deret.' },
  { id:'j', label:'J', title:'Aljabar & Perbandingan Kuantitatif',         icon:'📊', timer:14, desc:'Selesaikan persamaan aljabar, pertidaksamaan, dan perbandingan kuantitatif.' },
  { id:'k', label:'K', title:'Interpretasi Data & Tabel/Grafik',           icon:'📈', timer:14, desc:'Baca, interpretasikan, dan hitung berdasarkan data dalam tabel atau deskripsi grafik.' },
  { id:'l', label:'L', title:'Penalaran Analitis & Aturan Posisi',         icon:'🗺️', timer:15, desc:'Tentukan posisi, urutan, dan hubungan antar objek berdasarkan sekumpulan aturan.' },
  { id:'m', label:'M', title:'Kelancaran Bahasa & Ejaan/Tata Bahasa',      icon:'✍️', timer:10, desc:'Uji penguasaan ejaan, tanda baca, struktur kalimat, dan tata bahasa Indonesia.' },
  { id:'n', label:'N', title:'Memori Jangka Pendek / Hafalan Terstruktur', icon:'🧠', timer:10, desc:'Ingat dan reproduksi informasi terstruktur yang diberikan dalam soal.' },
  { id:'o', label:'O', title:'Kraepelin / Pauli (Ketahanan Kerja)',        icon:'⚙️', timer:10, desc:'Hitung penjumlahan beruntun angka satu digit dengan cepat dan konsisten.' },
  { id:'p', label:'P', title:'Situational Judgment / Keputusan Kerja',    icon:'💼', timer:12, desc:'Pilih respons paling tepat terhadap situasi kerja profesional nyata.' },
  { id:'q', label:'Q', title:'Pemecahan Masalah Teknis & Sistematis',      icon:'🔧', timer:15, desc:'Analisis masalah kompleks dan pilih solusi paling logis dan efisien.' },
];

/* ---- Question bank accessor (each subtes-x.js exposes window.SUBTES_X) ---- */
function getQuestions(id) {
  const key = 'SUBTES_' + id.toUpperCase();
  return window[key] || [];
}

/* ---- localStorage helpers ---- */
const LS_KEY = 'psikotest_v1';
function loadState() {
  try { return JSON.parse(localStorage.getItem(LS_KEY)) || {}; } catch { return {}; }
}
function saveState(state) {
  localStorage.setItem(LS_KEY, JSON.stringify(state));
}
function getSubtesRecord(id) {
  const s = loadState();
  return s[id] || null;
}
function saveSubtesRecord(id, record) {
  const s = loadState();
  s[id] = record;
  saveState(s);
}
function clearAllState() {
  localStorage.removeItem(LS_KEY);
}

/* ---- App State ---- */
let currentSubtesId  = null;
let currentQuestions = [];
let currentAnswers   = {};   // { qIndex: optionIndex }
let currentQIndex    = 0;
let timerInterval    = null;
let timerRemaining   = 0;

/* ---- Screen router ---- */
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById('screen-' + id).classList.add('active');
  window.scrollTo(0,0);
}

/* ============================================
   DASHBOARD
   ============================================ */
function renderDashboard() {
  renderRecap();
  renderSubtesGrid();
  showScreen('dashboard');
}

function renderRecap() {
  const grid    = document.getElementById('recap-grid');
  const summary = document.getElementById('recap-summary');
  const state   = loadState();

  let html = '';
  let totalDone = 0, totalScore = 0;

  SUBTES_LIST.forEach(s => {
    const rec = state[s.id];
    let scoreHTML, badgeClass;
    if (rec && rec.score !== undefined) {
      totalDone++;
      totalScore += rec.score;
      if (rec.score >= 80)      { scoreHTML = `<span class="ri-score high">${rec.score}</span>`; }
      else if (rec.score >= 60) { scoreHTML = `<span class="ri-score mid">${rec.score}</span>`; }
      else                      { scoreHTML = `<span class="ri-score low">${rec.score}</span>`; }
    } else {
      scoreHTML = `<span class="ri-score none">—</span>`;
    }
    html += `<div class="recap-item">
      <span class="ri-label">${s.label}. ${s.title}</span>
      ${scoreHTML}
    </div>`;
  });

  grid.innerHTML = html;

  if (totalDone > 0) {
    const avg = Math.round(totalScore / totalDone);
    summary.style.display = '';
    summary.innerHTML = `<strong>${totalDone}</strong> dari <strong>17</strong> subtes selesai &nbsp;|&nbsp; Rata-rata skor: <strong style="color:var(--primary)">${avg}/100</strong>`;
  } else {
    summary.style.display = 'none';
  }
}

function renderSubtesGrid() {
  const grid  = document.getElementById('subtes-grid');
  const state = loadState();
  let html = '';

  SUBTES_LIST.forEach(s => {
    const rec = state[s.id];
    let badge = '';
    if (rec && rec.score !== undefined) {
      if (rec.score >= 80)      badge = `<span class="subtes-card-score-badge badge-done">✓ ${rec.score}</span>`;
      else if (rec.score >= 60) badge = `<span class="subtes-card-score-badge badge-mid">~ ${rec.score}</span>`;
      else                      badge = `<span class="subtes-card-score-badge badge-low">✗ ${rec.score}</span>`;
    } else {
      badge = `<span class="subtes-card-score-badge badge-none">Belum</span>`;
    }

    html += `
    <div class="subtes-card" data-id="${s.id}">
      ${badge}
      <div class="subtes-card-header">
        <span class="subtes-card-icon">${s.icon}</span>
        <div>
          <div class="subtes-card-label">Subtes ${s.label}</div>
          <div class="subtes-card-title">${s.title}</div>
        </div>
      </div>
      <div class="subtes-card-meta">
        <span>📋 35 soal</span>
        <span>⏱️ ${s.timer} menit</span>
      </div>
    </div>`;
  });

  grid.innerHTML = html;
  grid.querySelectorAll('.subtes-card').forEach(card => {
    card.addEventListener('click', () => openIntro(card.dataset.id));
  });
}

/* ============================================
   INTRO
   ============================================ */
function openIntro(id) {
  const s   = SUBTES_LIST.find(x => x.id === id);
  const rec = getSubtesRecord(id);

  document.getElementById('intro-icon').textContent        = s.icon;
  document.getElementById('intro-title').textContent       = `Subtes ${s.label}: ${s.title}`;
  document.getElementById('intro-desc').textContent        = s.desc;
  document.getElementById('intro-timer-label').textContent = `${s.timer} menit`;

  const prevEl = document.getElementById('intro-prev-score');
  if (rec && rec.score !== undefined) {
    prevEl.innerHTML = `Skor terakhir: <strong style="color:var(--primary)">${rec.score}/100</strong> (${rec.correct}/${rec.total} benar) &nbsp;|&nbsp; <a href="#" id="link-review-intro">Lihat Koreksi</a>`;
    document.getElementById('link-review-intro')?.addEventListener('click', e => {
      e.preventDefault();
      openReview(id);
    });
  } else {
    prevEl.textContent = 'Belum pernah dikerjakan.';
  }

  currentSubtesId = id;
  showScreen('intro');
}

/* ============================================
   START TEST
   ============================================ */
function startTest(id) {
  currentSubtesId  = id;
  currentQuestions = getQuestions(id);
  currentAnswers   = {};
  currentQIndex    = 0;

  const s = SUBTES_LIST.find(x => x.id === id);
  timerRemaining   = s.timer * 60;

  document.getElementById('test-title-bar').textContent = `Subtes ${s.label}: ${s.title}`;

  renderTestQuestion();
  startTimer();
  showScreen('test');
}

function renderTestQuestion() {
  const q    = currentQuestions[currentQIndex];
  const total= currentQuestions.length;

  document.getElementById('question-number').textContent =
    `Soal ${currentQIndex + 1} dari ${total}`;
  document.getElementById('test-progress-label').textContent =
    `${currentQIndex + 1}/${total}`;
  document.getElementById('question-text').textContent = q.question;

  const prog = ((currentQIndex + 1) / total) * 100;
  document.getElementById('test-progress-bar').style.width = prog + '%';

  // Options
  const optList = document.getElementById('options-list');
  const keys = ['A','B','C','D','E'];
  optList.innerHTML = q.options.map((opt, i) => {
    const sel = currentAnswers[currentQIndex] === i ? 'selected' : '';
    return `<button class="option-btn ${sel}" data-idx="${i}">
      <span class="option-key">${keys[i]}.</span>
      <span class="option-text">${opt}</span>
    </button>`;
  }).join('');

  optList.querySelectorAll('.option-btn').forEach(btn => {
    btn.addEventListener('click', () => selectOption(parseInt(btn.dataset.idx)));
  });

  // Dots
  renderDots();

  // Nav buttons
  document.getElementById('btn-prev-q').disabled = (currentQIndex === 0);
  document.getElementById('btn-next-q').disabled = (currentQIndex === total - 1);
}

function selectOption(idx) {
  currentAnswers[currentQIndex] = idx;
  renderTestQuestion();
}

function renderDots() {
  const dots  = document.getElementById('question-dots');
  const total = currentQuestions.length;
  dots.innerHTML = Array.from({length: total}, (_, i) => {
    let cls = 'q-dot';
    if (currentAnswers[i] !== undefined) cls += ' answered';
    if (i === currentQIndex) cls += ' current';
    return `<button class="${cls}" data-qi="${i}">${i+1}</button>`;
  }).join('');
  dots.querySelectorAll('.q-dot').forEach(d => {
    d.addEventListener('click', () => {
      currentQIndex = parseInt(d.dataset.qi);
      renderTestQuestion();
    });
  });
}

/* ---- Timer ---- */
function startTimer() {
  clearInterval(timerInterval);
  updateTimerDisplay();
  timerInterval = setInterval(() => {
    timerRemaining--;
    updateTimerDisplay();
    if (timerRemaining <= 0) {
      clearInterval(timerInterval);
      submitTest(true);
    }
  }, 1000);
}

function updateTimerDisplay() {
  const m = Math.floor(timerRemaining / 60);
  const s = timerRemaining % 60;
  const display = `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
  document.getElementById('timer-display').textContent = display;

  const box = document.getElementById('timer-box');
  box.classList.remove('warning','danger');
  if (timerRemaining <= 60)      box.classList.add('danger');
  else if (timerRemaining <= 180) box.classList.add('warning');
}

function stopTimer() {
  clearInterval(timerInterval);
}

/* ---- Submit ---- */
function submitTest(timedOut = false) {
  stopTimer();

  const s     = SUBTES_LIST.find(x => x.id === currentSubtesId);
  const total = currentQuestions.length;
  let correct = 0;

  currentQuestions.forEach((q, i) => {
    if (currentAnswers[i] === q.answer) correct++;
  });

  const score = Math.round((correct / total) * 100);

  const record = {
    score, correct, total, timedOut,
    answers: { ...currentAnswers },
    date: new Date().toISOString()
  };
  saveSubtesRecord(currentSubtesId, record);

  showResult(currentSubtesId, record);
}

/* ============================================
   RESULT
   ============================================ */
function showResult(id, record) {
  const s = SUBTES_LIST.find(x => x.id === id);

  document.getElementById('result-title').textContent =
    `Subtes ${s.label}: ${s.title}`;

  const circle = document.getElementById('result-score-circle');
  circle.classList.remove('score-high','score-mid','score-low');
  if (record.score >= 80)      circle.classList.add('score-high');
  else if (record.score >= 60) circle.classList.add('score-mid');
  else                         circle.classList.add('score-low');

  document.getElementById('result-score-number').textContent = record.score;

  let summary = `${record.correct} benar dari ${record.total} soal`;
  if (record.timedOut) summary += ' — waktu habis';
  if (record.score >= 80)      summary += '. Hasil sangat baik! 🎉';
  else if (record.score >= 60) summary += '. Hasil cukup baik, terus berlatih.';
  else                         summary += '. Perlu lebih banyak latihan.';

  document.getElementById('result-summary-text').textContent = summary;

  showScreen('result');
}

/* ============================================
   REVIEW / CORRECTIONS
   ============================================ */
function openReview(id) {
  const s      = SUBTES_LIST.find(x => x.id === id);
  const rec    = getSubtesRecord(id);
  const qs     = getQuestions(id);
  const keys   = ['A','B','C','D','E'];

  document.getElementById('review-title').textContent =
    `Koreksi: Subtes ${s.label} — ${s.title}`;

  let html = '';

  qs.forEach((q, i) => {
    const userAns   = rec?.answers?.[i] ?? null;
    const correctIdx= q.answer;
    const isCorrect = userAns === correctIdx;
    const isUnanswered = userAns === null || userAns === undefined;

    let itemClass = isUnanswered ? 'unanswered' : (isCorrect ? 'correct' : 'wrong');
    let verdict   = isUnanswered
      ? `<span class="verdict verdict-unanswered">Tidak Dijawab</span>`
      : (isCorrect
        ? `<span class="verdict verdict-correct">✓ Benar</span>`
        : `<span class="verdict verdict-wrong">✗ Salah</span>`);

    // Options
    let optsHTML = q.options.map((opt, oi) => {
      let cls = '';
      if (oi === correctIdx)              cls = 'opt-correct';
      else if (!isCorrect && oi === userAns) cls = 'opt-user-wrong';
      return `<div class="review-option ${cls}">
        <span class="opt-key">${keys[oi]}.</span>
        <span>${opt}</span>
        ${oi === correctIdx ? ' <strong>✓</strong>' : ''}
        ${!isCorrect && oi === userAns ? ' <strong>✗ (Jawabanmu)</strong>' : ''}
      </div>`;
    }).join('');

    // Answer summary row
    let ansRow = '';
    if (!isUnanswered) {
      const userLabel    = keys[userAns];
      const correctLabel = keys[correctIdx];
      if (isCorrect) {
        ansRow = `<div class="review-answer-row"><span class="user-ans-correct">Jawabanmu: ${userLabel} ✓ Benar</span></div>`;
      } else {
        ansRow = `<div class="review-answer-row">
          <span class="user-ans-wrong">Jawabanmu: ${userLabel} ✗ &nbsp;|&nbsp;</span>
          <span>Jawaban benar: <strong>${correctLabel}</strong></span>
        </div>`;
      }
    } else {
      ansRow = `<div class="review-answer-row" style="color:var(--warning)">Tidak dijawab — Jawaban benar: <strong>${keys[correctIdx]}</strong></div>`;
    }

    // Explanation block
    const exp = q.explanation || {};
    let expHTML = `<div class="review-explanation">
      <h4>📝 Pembahasan</h4>
      <p><strong>Cara menjawab:</strong> ${exp.how || '—'}</p>
      <p><strong>Mengapa benar:</strong> ${exp.why_correct || '—'}</p>
      <p><strong>Mengapa opsi lain salah:</strong> ${exp.why_wrong || '—'}</p>
    </div>`;

    html += `<div class="review-item ${itemClass}">
      <div class="review-q-num">Soal ${i+1} ${verdict}</div>
      <div class="review-q-text">${q.question}</div>
      <div class="review-options">${optsHTML}</div>
      ${ansRow}
      ${expHTML}
    </div>`;
  });

  document.getElementById('review-body').innerHTML = html;
  showScreen('review');
}

/* ============================================
   MODAL
   ============================================ */
function showModal(message, onConfirm) {
  document.getElementById('modal-message').textContent = message;
  document.getElementById('modal-overlay').style.display = 'flex';
  document.getElementById('modal-confirm').onclick = () => {
    hideModal();
    onConfirm();
  };
}
function hideModal() {
  document.getElementById('modal-overlay').style.display = 'none';
}

/* ============================================
   EVENT LISTENERS
   ============================================ */
document.addEventListener('DOMContentLoaded', () => {

  /* Dashboard */
  document.getElementById('btn-reset-all').addEventListener('click', () => {
    showModal('Reset semua skor dan progres? Tindakan ini tidak dapat dibatalkan.', () => {
      clearAllState();
      renderDashboard();
    });
  });

  /* Intro back */
  document.getElementById('btn-intro-back').addEventListener('click', renderDashboard);

  /* Start subtes */
  document.getElementById('btn-start-subtes').addEventListener('click', () => {
    if (!currentSubtesId) return;
    const rec = getSubtesRecord(currentSubtesId);
    if (rec && rec.score !== undefined) {
      showModal('Kamu sudah pernah mengerjakan subtes ini. Mulai ulang dan timpa skor sebelumnya?', () => {
        startTest(currentSubtesId);
      });
    } else {
      startTest(currentSubtesId);
    }
  });

  /* Test exit */
  document.getElementById('btn-test-exit').addEventListener('click', () => {
    showModal('Keluar dari tes? Jawaban yang sudah diisi TIDAK akan disimpan.', () => {
      stopTimer();
      renderDashboard();
    });
  });

  /* Prev / Next question */
  document.getElementById('btn-prev-q').addEventListener('click', () => {
    if (currentQIndex > 0) { currentQIndex--; renderTestQuestion(); }
  });
  document.getElementById('btn-next-q').addEventListener('click', () => {
    if (currentQIndex < currentQuestions.length - 1) { currentQIndex++; renderTestQuestion(); }
  });

  /* Submit test */
  document.getElementById('btn-submit-test').addEventListener('click', () => {
    const answered = Object.keys(currentAnswers).length;
    const total    = currentQuestions.length;
    const msg = answered < total
      ? `Kamu baru menjawab ${answered} dari ${total} soal. Yakin ingin mengakhiri tes?`
      : 'Yakin ingin mengakhiri tes dan melihat hasil?';
    showModal(msg, () => submitTest(false));
  });

  /* Result buttons */
  document.getElementById('btn-review').addEventListener('click', () => openReview(currentSubtesId));
  document.getElementById('btn-retry').addEventListener('click', () => {
    showModal('Ulangi subtes ini dari awal?', () => startTest(currentSubtesId));
  });
  document.getElementById('btn-result-home').addEventListener('click', renderDashboard);

  /* Review back */
  document.getElementById('btn-review-back').addEventListener('click', () => {
    const rec = getSubtesRecord(currentSubtesId);
    if (rec) showResult(currentSubtesId, rec);
    else renderDashboard();
  });

  /* Modal cancel */
  document.getElementById('modal-cancel').addEventListener('click', hideModal);
  document.getElementById('modal-overlay').addEventListener('click', e => {
    if (e.target === document.getElementById('modal-overlay')) hideModal();
  });

  /* Init */
  renderDashboard();
});
