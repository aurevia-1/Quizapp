const question = [
    {
        question: "Which keyword is used to declare a variable in JavaScript?",
        options: ["var", "let", "const", "All of the above"],
        correctAnsware: "All of the above",
        time: 60,
        marks: 2
    },
    {
        question: "What will `typeof null` return in JavaScript?",
        options: ["null", "undefined", "object", "number"],
        correctAnsware: "object",
        time: 60,
        marks: 2
    },
    {
        question: "Which method is used to convert JSON string into a JavaScript object?",
        options: ["JSON.stringify()", "JSON.parse()", "parse.JSON()", "toJSON()"],
        correctAnsware: "JSON.parse()",
        time: 60,
        marks: 2
    },
    {
        question: "Which operator is used for strict equality comparison in JavaScript?",
        options: ["=", "==", "===", "!=="],
        correctAnsware: "===",
        time: 60,
        marks: 2
    },
    {
        question: "What is the default value of an uninitialized variable in JavaScript?",
        options: ["null", "0", "undefined", "NaN"],
        correctAnsware: "undefined",
        time: 60,
        marks: 2
    },
    {
        question: "Which method adds one or more elements to the end of an array?",
        options: ["push()", "pop()", "shift()", "unshift()"],
        correctAnsware: "push()",
        time: 60,
        marks: 2
    },
    {
        question: "Which company developed JavaScript?",
        options: ["Microsoft", "Netscape", "Sun Microsystems", "Oracle"],
        correctAnsware: "Netscape",
        time: 60,
        marks: 2
    }
];

const totalQ = question.length;
let index = 0;
let userAnswers = new Array(totalQ).fill(null); 
let timeLeft = 60; 

const qIndexEl = document.getElementById('qIndex');
const qTotalEl = document.getElementById('qTotal');
const questionText = document.getElementById('questionText');
const optionsContainer = document.getElementById('optionsContainer');
const timeDisplay = document.getElementById('timeDisplay');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const submitBtn = document.getElementById('submitBtn');
const resultScreen = document.getElementById('resultScreen');
const quizScreen = document.getElementById('quizScreen');
const scoreText = document.getElementById('scoreText');
const scoreDetail = document.getElementById('scoreDetail');
const restartBtn = document.getElementById('restartBtn');
const reviewList = document.getElementById('reviewList');

function pad(n){ return String(n).padStart(2,'0'); }
function clearTimer(){ if(timerId) { clearInterval(timerId); timerId = null; } }

function renderQuestion(){
  const q = question[index];
  qIndexEl.textContent = index + 1;
  qTotalEl.textContent = totalQ;
  questionText.textContent = q.question;
  optionsContainer.innerHTML = '';

  q.options.forEach(opt => {
    const btn = document.createElement('button');
    btn.className = 'option';
    btn.type = 'button';
    btn.textContent = opt;
    btn.setAttribute('data-opt', opt);

    if(userAnswers[index] === opt){
      btn.classList.add('selected');
      if(userAnswers[index + '_auto']) btn.classList.add('auto');
    }

    btn.addEventListener('click', ()=> {
      userAnswers[index] = opt;
      delete userAnswers[index + '_auto'];
      optionsContainer.querySelectorAll('.option').forEach(b=> b.classList.remove('selected','auto'));
      btn.classList.add('selected');
    });

    optionsContainer.appendChild(btn);
  });

  prevBtn.disabled = index === 0;
  nextBtn.disabled = index === totalQ - 1;

  startTimerForCurrentQuestion();
}

function startTimerForCurrentQuestion(){
  clearTimer();
  timeLeft = question[index].time || 60;
  updateTimeDisplay();
  timerId = setInterval(()=>{
    timeLeft--;
    updateTimeDisplay();
    if(timeLeft <= 0){
      clearTimer();
      if(userAnswers[index] === null){
        autoFillCurrent();
      }
      if(index < totalQ - 1){
        index++;
        renderQuestion();
      } else {

      }
    }
  }, 1000);
}

function updateTimeDisplay(){
  timeDisplay.textContent = pad(Math.floor(timeLeft/60)) + ':' + pad(timeLeft%60);
}

function autoFillCurrent(){
  const q = question[index];
  const randI = Math.floor(Math.random() * q.options.length);
  const randOpt = q.options[randI];
  userAnswers[index] = randOpt;
  userAnswers[index + '_auto'] = true;

  const btns = optionsContainer.querySelectorAll('.option');
  btns.forEach(b=>{
    const val = b.getAttribute('data-opt');
    b.classList.remove('selected','auto');
    if(val === randOpt){
      b.classList.add('selected','auto');
    }
  });
}

function nextQuestion(){
  if(index < totalQ - 1){
    index++;
    renderQuestion();
  }
}
function prevQuestion(){
  if(index > 0){
    index--;
    renderQuestion();
  }
}


function submitQuiz(){

  const firstUn = userAnswers.findIndex(ans => ans === null);
  if(firstUn !== -1){
    alert('Pehele question ' + (firstUn + 1) + ' attempt karo, phir submit karo.');

    index = firstUn;
    renderQuestion();
    return;
  }


  let totalMarks = 0;
  let gained = 0;
  question.forEach((q, i) => totalMarks += (q.marks || 1));
  question.forEach((q, i) => {
    const chosen = userAnswers[i];
    if(chosen === q.correctAnsware){
      gained += (q.marks || 1);
    }
  });


  quizScreen.classList.add('hidden');
  resultScreen.classList.remove('hidden');
  scoreText.textContent = Math.round((gained / totalMarks) * 100) + '%';
  scoreDetail.textContent = `You scored ${gained} out of ${totalMarks} marks.`;


  reviewList.innerHTML = '';
  question.forEach((q, i) => {
    const container = document.createElement('div');
    container.style.borderTop = '1px solid rgba(255,255,255,.03)';
    container.style.padding = '10px 0';
    const qh = document.createElement('div');
    qh.textContent = `Q${i+1}. ${q.question}`;
    qh.style.fontWeight = '600';
    const your = document.createElement('div');
    your.innerHTML = `Your answer: <strong>${escapeHtml(userAnswers[i])}</strong>` + (userAnswers[i + '_auto'] ? ' <span style="color:var(--muted); font-size:13px"> (auto-picked)</span>' : '');
    const corr = document.createElement('div');
    corr.innerHTML = `Correct answer: <strong>${escapeHtml(q.correctAnsware)}</strong>`;
    container.appendChild(qh);
    container.appendChild(your);
    container.appendChild(corr);
    reviewList.appendChild(container);
  });
  reviewList.classList.remove('hidden');

  clearTimer();
}


function escapeHtml(str){
  if(!str) return '';
  return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

prevBtn.addEventListener('click', ()=> { prevQuestion(); });
nextBtn.addEventListener('click', ()=> { nextQuestion(); });
submitBtn.addEventListener('click', ()=> { submitQuiz(); });
restartBtn.addEventListener('click', ()=> {

  userAnswers = new Array(totalQ).fill(null);
  for(let k=0;k<userAnswers.length;k++) delete userAnswers[k + '_auto'];
  index = 0;
  quizScreen.classList.remove('hidden');
  resultScreen.classList.add('hidden');
  renderQuestion();
});


document.addEventListener('keydown', (e)=> {
  if(resultScreen.classList.contains('hidden')){
    if(['1','2','3','4'].includes(e.key)){
      const i = Number(e.key) - 1;
      const q = question[index];
      if(q.options[i] !== undefined){

        const optButtons = optionsContainer.querySelectorAll('.option');
        if(optButtons[i]) optButtons[i].click();
      }
    }
    if(e.key === 'ArrowRight') nextQuestion();
    if(e.key === 'ArrowLeft') prevQuestion();
    if(e.key === 'Enter') submitQuiz();
  }
});


(function boot(){
  qTotalEl.textContent = totalQ;
  renderQuestion();
})();
