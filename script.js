// Simulador de prova - lógica
const UNITS = {
  U2: { name: "Unidade 2", subtitle: "Capítulos 6, 7, 8 e 9", total: 40, bank: QUESTIONS_U2 },
  U3: { name: "Unidade 3", subtitle: "Capítulos 10 e 11",     total: 30, bank: QUESTIONS_U3 }
};

let currentUnit = null;
let currentQuiz = [];
let userAnswers = [];

// Embaralha array (Fisher-Yates)
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Seleciona N questões aleatórias do banco
function pickRandomQuestions(n, bank) {
  const pool = shuffle(bank);
  return pool.slice(0, Math.min(n, pool.length));
}

// Embaralha as alternativas/opções da direita de cada questão,
// mantendo registro do índice "correto" original
function prepareQuestion(q) {
  if (q.type === "multi") {
    // Embaralha opções e remapeia índices corretos
    const indexed = q.options.map((opt, i) => ({ opt, original: i }));
    const shuffled = shuffle(indexed);
    const newOptions = shuffled.map(o => o.opt);
    const newCorrect = shuffled
      .map((o, newIdx) => q.correct.includes(o.original) ? newIdx : -1)
      .filter(i => i !== -1);
    return { ...q, options: newOptions, correct: newCorrect };
  } else if (q.type === "match") {
    // As "direitas" únicas (algumas podem repetir, como em Design Sprint/Thinking)
    const allRights = q.pairs.map(p => p.correctRight);
    const uniqueRights = [...new Set(allRights)];
    return { ...q, rightOptions: shuffle(uniqueRights) };
  }
  return q;
}

// ----------- TELAS -----------
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo(0, 0);
}

function startQuiz(unitKey) {
  currentUnit = UNITS[unitKey];
  document.getElementById('header-subtitle').textContent =
    `${currentUnit.name} · ${currentUnit.subtitle}`;
  currentQuiz = pickRandomQuestions(currentUnit.total, currentUnit.bank).map(prepareQuestion);
  userAnswers = currentQuiz.map(q => {
    if (q.type === "multi") return [];
    if (q.type === "match") return q.pairs.map(() => "");
    return null;
  });
  renderQuiz();
  showScreen('quiz-screen');
}

function renderQuiz() {
  const container = document.getElementById('quiz-container');
  container.innerHTML = '';

  currentQuiz.forEach((q, qIdx) => {
    const block = document.createElement('div');
    block.className = 'question';
    block.id = `question-${qIdx}`;

    const num = document.createElement('div');
    num.className = 'question-number';
    num.textContent = `Questão ${qIdx + 1}`;
    block.appendChild(num);

    const text = document.createElement('div');
    text.className = 'question-text';
    text.textContent = q.text;
    block.appendChild(text);

    if (q.type === 'multi') {
      q.options.forEach((opt, oIdx) => {
        const optDiv = document.createElement('div');
        optDiv.className = 'option';
        const id = `q${qIdx}_o${oIdx}`;
        optDiv.innerHTML = `
          <input type="checkbox" id="${id}" data-question="${qIdx}" data-option="${oIdx}">
          <label for="${id}">${opt}</label>
        `;
        block.appendChild(optDiv);

        const checkbox = optDiv.querySelector('input');
        checkbox.addEventListener('change', (e) => {
          const qi = +e.target.dataset.question;
          const oi = +e.target.dataset.option;
          if (e.target.checked) {
            if (!userAnswers[qi].includes(oi)) userAnswers[qi].push(oi);
          } else {
            userAnswers[qi] = userAnswers[qi].filter(x => x !== oi);
          }
          updateProgress();
        });
      });
    } else if (q.type === 'match') {
      q.pairs.forEach((pair, pIdx) => {
        const row = document.createElement('div');
        row.className = 'match-row';

        const leftSpan = document.createElement('span');
        leftSpan.textContent = pair.left;

        const arrow = document.createElement('span');
        arrow.className = 'arrow';
        arrow.textContent = '→';

        const select = document.createElement('select');
        select.dataset.question = qIdx;
        select.dataset.pair = pIdx;
        const placeholder = document.createElement('option');
        placeholder.value = '';
        placeholder.textContent = '— selecione —';
        select.appendChild(placeholder);
        q.rightOptions.forEach(opt => {
          const o = document.createElement('option');
          o.value = opt;
          o.textContent = opt;
          select.appendChild(o);
        });
        select.addEventListener('change', (e) => {
          const qi = +e.target.dataset.question;
          const pi = +e.target.dataset.pair;
          userAnswers[qi][pi] = e.target.value;
          updateProgress();
        });

        row.appendChild(leftSpan);
        row.appendChild(arrow);
        row.appendChild(select);
        block.appendChild(row);
      });
    }

    container.appendChild(block);
  });
  updateProgress();
}

function updateProgress() {
  let answered = 0;
  currentQuiz.forEach((q, i) => {
    if (q.type === 'multi' && userAnswers[i].length > 0) answered++;
    else if (q.type === 'match' && userAnswers[i].every(v => v !== '')) answered++;
  });
  document.getElementById('progress-info').textContent =
    `${answered} de ${currentQuiz.length} respondidas`;
  const pct = (answered / currentQuiz.length) * 100;
  document.getElementById('progress-fill').style.width = pct + '%';
}

// ----------- CORREÇÃO -----------
// Pontuação proporcional (igual ao padrão Aprender3/Moodle "Multiple Choice")
function scoreMulti(q, userSelected) {
  const totalOpts = q.options.length;
  const correctSet = new Set(q.correct);
  // Peso de cada opção: +1/N_corretas se correta marcada,
  // -1/N_incorretas se incorreta marcada (regra padrão Moodle multichoice)
  // Como queremos algo próximo do Aprender3, uso:
  // score = max(0, (acertos_corretas - marcadas_incorretas) / total_corretas)
  let acertosCorretas = 0;
  let marcadasIncorretas = 0;
  userSelected.forEach(idx => {
    if (correctSet.has(idx)) acertosCorretas++;
    else marcadasIncorretas++;
  });
  const totalCorretas = q.correct.length || 1;
  const score = (acertosCorretas - marcadasIncorretas) / totalCorretas;
  return Math.max(0, Math.min(1, score));
}

function scoreMatch(q, userMatches) {
  let acertos = 0;
  q.pairs.forEach((pair, i) => {
    if (userMatches[i] === pair.correctRight) acertos++;
  });
  return acertos / q.pairs.length;
}

function gradeQuiz() {
  let totalScore = 0;
  const perQuestion = currentQuiz.map((q, i) => {
    let s = 0;
    if (q.type === 'multi') s = scoreMulti(q, userAnswers[i]);
    if (q.type === 'match') s = scoreMatch(q, userAnswers[i]);
    totalScore += s;
    return s;
  });
  return { totalScore, perQuestion };
}

function finishQuiz() {
  const { totalScore, perQuestion } = gradeQuiz();
  renderReview(perQuestion);

  const grade = (totalScore / currentQuiz.length) * 10;
  document.getElementById('final-grade').textContent = grade.toFixed(2).replace('.', ',');
  document.getElementById('points-detail').textContent =
    `${totalScore.toFixed(2).replace('.', ',')} / ${currentQuiz.length},00 pontos`;
  showScreen('result-screen');
}

function renderReview(perQuestion) {
  const container = document.getElementById('review-container');
  container.innerHTML = '';

  currentQuiz.forEach((q, qIdx) => {
    const score = perQuestion[qIdx];
    const block = document.createElement('div');
    block.className = 'review-question ' +
      (score === 1 ? 'correct' : (score === 0 ? 'wrong' : 'partial'));

    const statusClass = score === 1 ? 'status-correct'
                      : score === 0 ? 'status-wrong'
                      : 'status-partial';
    const statusText = score === 1 ? '✓ Correta'
                      : score === 0 ? '✗ Incorreta'
                      : '◐ Parcialmente correta';

    let html = `<span class="review-status ${statusClass}">${statusText}</span>`;
    html += `<div class="question-number">Questão ${qIdx + 1}</div>`;
    html += `<div class="question-text">${escapeHtml(q.text)}</div>`;

    if (q.type === 'multi') {
      const correctSet = new Set(q.correct);
      const userSet = new Set(userAnswers[qIdx]);
      q.options.forEach((opt, oIdx) => {
        const isCorrect = correctSet.has(oIdx);
        const userPicked = userSet.has(oIdx);
        let cls = 'neutral';
        let icon = '';
        if (userPicked && isCorrect)      { cls = 'correct-selected'; icon = '✓'; }
        else if (userPicked && !isCorrect){ cls = 'wrong-selected';   icon = '✗'; }
        else if (!userPicked && isCorrect){ cls = 'correct-missed';   icon = '!'; }
        html += `<div class="review-option ${cls}"><span class="icon">${icon}</span>${escapeHtml(opt)}</div>`;
      });
    } else if (q.type === 'match') {
      q.pairs.forEach((pair, pIdx) => {
        const userChoice = userAnswers[qIdx][pIdx] || '(não respondida)';
        const isCorrect = userChoice === pair.correctRight;
        const cls = isCorrect ? 'match-correct' : 'match-wrong';
        const expected = isCorrect ? '' : ` (correto: ${escapeHtml(pair.correctRight)})`;
        html += `
          <div class="review-match-row ${cls}">
            <span>${escapeHtml(pair.left)}</span>
            <span class="arrow">→</span>
            <strong>${escapeHtml(userChoice)}</strong>
            <span>${isCorrect ? '✓' : '✗' + expected}</span>
          </div>`;
      });
    }

    html += `<div class="score-info">Pontuação nesta questão: ${score.toFixed(2).replace('.', ',')} / 1,00</div>`;
    block.innerHTML = html;
    container.appendChild(block);
  });
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// ----------- BIND -----------
document.querySelectorAll('.unit-btn').forEach(btn => {
  btn.addEventListener('click', () => startQuiz(btn.dataset.unit));
});
document.getElementById('finish-btn').addEventListener('click', () => {
  const unanswered = currentQuiz.filter((q, i) => {
    if (q.type === 'multi') return userAnswers[i].length === 0;
    if (q.type === 'match') return userAnswers[i].some(v => v === '');
    return false;
  }).length;
  if (unanswered > 0) {
    if (!confirm(`Você tem ${unanswered} questão(ões) sem resposta. Finalizar mesmo assim?`)) {
      return;
    }
  }
  finishQuiz();
});
document.getElementById('restart-btn').addEventListener('click', () => {
  document.getElementById('header-subtitle').textContent = 'Escolha a unidade';
  showScreen('start-screen');
});
