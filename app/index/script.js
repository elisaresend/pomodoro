//main elements
const html = document.querySelector('html');
const img = document.querySelector('.app__image');
const title1 = document.querySelector('.app__title');
const title2 = document.querySelector('.app__title-strong');
const startPauseBt = document.getElementById('start-pause');
const startPauseIcon = startPauseBt.querySelector('img');
const timerDisplay = document.getElementById('timer');

//audio elements
const audio = document.getElementById('audio-foco');
const audioPlay = document.getElementById('audio-play');
const audioPause = document.getElementById('audio-pause');
const audioBeep = document.getElementById('audio-beep');

//music toggle
const music = document.getElementById('alternar-musica');

//timer state
let durationSeconds = 5 * 60;
let timeInterval = null;

//context buttons mapping
const buttons = [
  {
    element: document.querySelector('.app__card-button--foco'),
    context: 'foco',
    image: '../index/imagens/foco.png',
    text1: 'Otimize sua produtividade,',
    text2: 'mergulhe no que importa',
    time: 25 * 60

  },
  {
    element: document.querySelector('.app__card-button--curto'),
    context: 'descanso-curto',
    image: '../index/imagens/descanso-curto.png',
    text1: 'Que tal dar uma respirada?',
    text2: 'Faça uma pausa curta!',
    time: 5 * 60
  },
  {
    element: document.querySelector('.app__card-button--longo'),
    context: 'descanso-longo',
    image: '../index/imagens/descanso-longo.png',
    text1: 'Hora de voltar à superfície.',
    text2: 'Faça uma pausa longa.',
    time: 15 * 60
  }
];

//formats time as MM:SS
function formatTime(seconds) {
  const min = Math.floor(seconds / 60);
  const sec = seconds % 60;
  return `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
}

//updates the display with current formatted time
function updateTimerDisplay() {
  timerDisplay.textContent = formatTime(durationSeconds);
}

//stops the countdown and clears the interval
function stopCountdown() {
  clearInterval(timeInterval);
  timeInterval = null;
}

//resets the button to start
function resetStartPauseButton() {
  startPauseBt.querySelector('span').textContent = 'Começar';
  startPauseIcon.src = '../index/imagens/play_arrow.png';
}

//function to change context
function setContext({ element, context, image, text1, text2, time }) {
  buttons.forEach(({ element }) => element.classList.remove('active'));
  element.classList.add('active');

  html.setAttribute('data-contexto', context);
  img.setAttribute('src', image);
  title1.childNodes[0].textContent = text1;
  title2.textContent = text2;
  durationSeconds = time;

  updateTimerDisplay();
  stopCountdown();
  resetStartPauseButton();
}

//countdown function
function countdown() {
  if (durationSeconds <= 0) {
    stopCountdown();
    timerDisplay.textContent = '00:00';
    resetStartPauseButton();
    audioBeep.play();
    return;
  }

  durationSeconds--;
  updateTimerDisplay();
}

//toggles background music
function toggleMusic() {
  if (music.checked) {
    audio.play();
  } else {
    audio.pause();
    audio.currentTime = 0;
  }
}

//starts or pauses the timer
function toggleTimer() {
  if (!timeInterval) {
    timeInterval = setInterval(countdown, 1000);
    startPauseBt.querySelector('span').textContent = 'Pausar';
    startPauseIcon.src = '../index/imagens/pause.png';
    audioPlay.play();
  } else {
    stopCountdown();
    resetStartPauseButton();
    audioPause.play();
  }
}

//events
buttons.forEach(buttonData => {
  buttonData.element.addEventListener('click', () => setContext(buttonData));
});

music.addEventListener('change', toggleMusic);
startPauseBt.addEventListener('click', toggleTimer);

//initializes the screen
buttons[0].element.click();
updateTimerDisplay();

//stretching alert every 20 minutes
function showAlertstretching() {
  const alerta = document.createElement('div');
  alerta.className = 'alert-stretching'; 
  alerta.textContent = '🧘 Faça uma pausa para se alongar!';
  document.body.appendChild(alerta);

  //remove after 6 seconds
  setTimeout(() => {
    alerta.classList.add('fade-out');
    setTimeout(() => {
      alerta.remove();
    }, 1000); 
  }, 5000);
}
setInterval(showAlertstretching, 1 * 60 * 1000);