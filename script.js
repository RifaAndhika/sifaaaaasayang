/* =========================================================
   SETUP DASAR DARI CONFIG
========================================================= */
document.getElementById('namaDia').textContent = CONFIG.namaDia;
document.getElementById('confessQuestion').textContent = CONFIG.pertanyaan;
document.querySelector('.popup-title').textContent = CONFIG.popupTitle;
document.querySelector('.popup-text').textContent = CONFIG.popupText;
document.getElementById('bgMusic').querySelector('source').src = CONFIG.musicSrc;
document.getElementById('tahun').textContent = new Date().getFullYear();

/* =========================================================
   1. TYPEWRITER DI GATE
========================================================= */
(function typewriter(){
  const el = document.getElementById('gateSub');
  const text = CONFIG.gateSub || "";
  if(!text){ return; }
  let i = 0;
  const cursor = document.createElement('span');
  cursor.className = 'cursor';

  function tick(){
    if(i <= text.length){
      el.textContent = text.slice(0, i);
      el.appendChild(cursor);
      i++;
      setTimeout(tick, 28);
    }
  }
  setTimeout(tick, 600);
})();

/* =========================================================
   2. MUSIK BACKGROUND
========================================================= */
const music = document.getElementById('bgMusic');
const musicToggle = document.getElementById('musicToggle');
const musicLabel = musicToggle.querySelector('.music-label');

function playMusic(){
  music.volume = 0.55;
  music.play().then(() => {
    musicToggle.dataset.playing = "true";
    musicLabel.textContent = "musik on";
  }).catch(() => {
    // browser block autoplay, biarin user klik tombol musik sendiri
    musicToggle.dataset.playing = "false";
    musicLabel.textContent = "putar musik";
  });
}

musicToggle.addEventListener('click', () => {
  if(music.paused){
    playMusic();
  } else {
    music.pause();
    musicToggle.dataset.playing = "false";
    musicLabel.textContent = "musik off";
  }
});

/* =========================================================
   3. TOMBOL "BUKA PELAN-PELAN" -> mulai musik & scroll
========================================================= */
document.getElementById('btnMasuk').addEventListener('click', () => {
  playMusic();
  document.getElementById('scene-story').scrollIntoView({ behavior:'smooth' });
});

/* =========================================================
   4. REVEAL ANIMATION UNTUK STORY CARDS (scroll-triggered)
========================================================= */
const storyCards = document.querySelectorAll('.story-card');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, idx) => {
    if(entry.isIntersecting){
      setTimeout(() => entry.target.classList.add('in-view'), idx * 90);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });
storyCards.forEach(card => revealObserver.observe(card));

/* =========================================================
   5. MINI GAME — KUMPULIN BINTANG (LOVE METER)
========================================================= */
const gameStage = document.getElementById('gameStage');
const meterFill = document.getElementById('meterRingFill');
const meterPercent = document.getElementById('meterPercent');
const meterLabel = document.getElementById('meterLabel');
const confessSection = document.getElementById('scene-confess');

const TOTAL_STARS = CONFIG.totalBintang || 16;
const CIRCUMFERENCE = 2 * Math.PI * 60; // r=60 di SVG
let collected = 0;
let gameStarted = false;
let spawnTimer = null;

const meterMessages = [
  "baru mulai nih...",
  "lumayan, terus klik!",
  "asik, jalan terus~",
  "dikit lagi lho",
  "wah udah deket banget",
  "penuh! lanjut ke bawah ya"
];

function updateMeter(){
  const pct = Math.min(100, Math.round((collected / TOTAL_STARS) * 100));
  const offset = CIRCUMFERENCE - (pct / 100) * CIRCUMFERENCE;
  meterFill.style.strokeDasharray = CIRCUMFERENCE;
  meterFill.style.strokeDashoffset = offset;
  meterPercent.textContent = pct + '%';

  const msgIdx = Math.min(meterMessages.length - 1, Math.floor((pct / 100) * (meterMessages.length - 1)));
  meterLabel.textContent = meterMessages[msgIdx];

  if(pct >= 100){
    unlockConfess();
  }
}

function unlockConfess(){
  if(confessSection.classList.contains('unlocked')) return;
  confessSection.classList.add('unlocked');
  clearInterval(spawnTimer);
  setTimeout(() => {
    confessSection.scrollIntoView({ behavior:'smooth' });
  }, 500);
}

const STAR_EMOJI = ['⭐','✨','💫'];

function spawnStar(){
  if(collected >= TOTAL_STARS) return;

  const star = document.createElement('button');
  star.className = 'star';
  star.type = 'button';
  star.setAttribute('aria-label', 'kumpulkan bintang');
  star.textContent = STAR_EMOJI[Math.floor(Math.random() * STAR_EMOJI.length)];

  const stageRect = gameStage.getBoundingClientRect();
  const maxX = Math.max(20, stageRect.width - 40);
  const maxY = Math.max(20, stageRect.height - 40);
  star.style.left = (Math.random() * maxX) + 'px';
  star.style.top = (Math.random() * maxY) + 'px';
  star.style.animationDelay = (Math.random() * 1.5) + 's';

  let clicked = false;
  const pop = () => {
    if(clicked) return;
    clicked = true;
    star.classList.add('popped');
    collected++;
    updateMeter();
    setTimeout(() => star.remove(), 350);
  };
  star.addEventListener('click', pop);

  // bintang otomatis hilang kalau gak diklik, biar gamenya kerasa hidup
  setTimeout(() => {
    if(!clicked && star.isConnected){
      star.style.transition = 'opacity .6s ease';
      star.style.opacity = '0';
      setTimeout(() => star.remove(), 600);
    }
  }, 4200);

  gameStage.appendChild(star);
}

function startGame(){
  if(gameStarted) return;
  gameStarted = true;
  const hint = document.createElement('p');
  hint.className = 'game-hint';
  hint.id = 'gameHint';

  // spawn beberapa bintang awal
  for(let i=0; i<3; i++){ setTimeout(spawnStar, i * 300); }
  spawnTimer = setInterval(spawnStar, 900);
}

const gameObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      startGame();
      gameObserver.disconnect();
    }
  });
}, { threshold: 0.3 });
gameObserver.observe(gameStage);

updateMeter();

/* =========================================================
   6. TOMBOL "TIDAK" YANG KABUR
========================================================= */
const btnTidak = document.getElementById('btnTidak');
const btnYa = document.getElementById('btnYa');
const confessActions = document.getElementById('confessActions');
const confessNote = document.getElementById('confessNote');

let dodgeCount = 0;
const dodgeMessages = [
  "*tombol satunya agak susah dipegang, mohon dimaklumi 😅",
  "eh, kepencet apa? coba lagi deh~",
  "lho kok gerak sendiri ya tombolnya 👀",
  "sabar dong, dia emang agak pemalu",
  "udah, klik yang satunya aja yuk 🤍",
  "oke oke ini terakhir kali dia kabur, coba deh"
];

function moveTidakButton(){
  dodgeCount++;
  btnTidak.classList.add('dodging');

  const margin = 60;
  const maxX = window.innerWidth - btnTidak.offsetWidth - margin;
  const maxY = window.innerHeight - btnTidak.offsetHeight - margin;
  const newX = Math.max(margin, Math.random() * maxX);
  const newY = Math.max(margin, Math.random() * maxY);

  btnTidak.style.left = newX + 'px';
  btnTidak.style.top = newY + 'px';

  const msgIdx = Math.min(dodgeMessages.length - 1, dodgeCount - 1);
  confessNote.textContent = dodgeMessages[msgIdx];
}

// desktop: kabur begitu didekati kursor
btnTidak.addEventListener('mouseenter', moveTidakButton);
// mobile: kabur begitu disentuh
btnTidak.addEventListener('touchstart', (e) => {
  e.preventDefault();
  moveTidakButton();
}, { passive:false });
// jaga-jaga kalau berhasil ke-klik, tetap kabur & gak nge-submit apa-apa
btnTidak.addEventListener('click', (e) => {
  e.preventDefault();
  moveTidakButton();
});

/* =========================================================
   7. TOMBOL "YA" -> POPUP + CONFETTI HATI
========================================================= */
const overlay = document.getElementById('overlay');
const popupClose = document.getElementById('popupClose');
const popupOk = document.getElementById('popupOk');
const popupHearts = document.getElementById('popupHearts');

function spawnPopupHearts(){
  popupHearts.innerHTML = '';
  const emojis = ['🤍','💫','✨','💗'];
  for(let i=0; i<18; i++){
    const h = document.createElement('span');
    h.className = 'pop-heart';
    h.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    h.style.left = Math.random() * 100 + '%';
    h.style.animationDuration = (2.2 + Math.random() * 1.6) + 's';
    h.style.animationDelay = (Math.random() * 0.8) + 's';
    popupHearts.appendChild(h);
  }
}

function openPopup(){
  spawnPopupHearts();
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closePopup(){
  overlay.classList.remove('open');
  document.body.style.overflow = '';
}

btnYa.addEventListener('click', openPopup);
popupClose.addEventListener('click', closePopup);
popupOk.addEventListener('click', closePopup);
overlay.addEventListener('click', (e) => {
  if(e.target === overlay) closePopup();
});
document.addEventListener('keydown', (e) => {
  if(e.key === 'Escape') closePopup();
});
