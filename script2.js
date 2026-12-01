// ===================================
// BIRTHDAY WEBSITE FOR AJENG 💗
// ===================================


// ELEMENTS
const musicButton = document.getElementById('musicButton');
const startButton = document.getElementById('startButton');
const blowButton = document.getElementById('blowButton');
const celebrateButton = document.getElementById('celebrateButton');


// ===================================
// NAVIGATION
// ===================================

function nextSection(id) {
  document.getElementById(id).scrollIntoView({
    behavior: 'smooth'
  });
}

document.querySelectorAll('[data-next]').forEach(button => {
  button.addEventListener('click', () => {
    nextSection(button.dataset.next);
  });
});


// ===================================
// ROMANTIC PIANO BACKSOUND 🎵
// ===================================

let audioContext = null;
let musicPlaying = false;
let musicTimer = null;
let noteIndex = 0;

const melody = [
  [261.63, 329.63, 392.00],
  [293.66, 349.23, 440.00],
  [329.63, 392.00, 493.88],
  [261.63, 329.63, 392.00],
  [220.00, 261.63, 329.63],
  [246.94, 293.66, 369.99],
  [261.63, 329.63, 392.00],
  [293.66, 349.23, 440.00]
];

function playPiano() {

  if (!musicPlaying || !audioContext) return;

  const chord = melody[noteIndex % melody.length];

  chord.forEach((frequency, i) => {

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.type = 'sine';
    oscillator.frequency.value = frequency;

    const now = audioContext.currentTime;

    gain.gain.setValueAtTime(0.0001, now);

    gain.gain.exponentialRampToValueAtTime(
      0.035,
      now + 0.1
    );

    gain.gain.exponentialRampToValueAtTime(
      0.0001,
      now + 2
    );

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.start(now);
    oscillator.stop(now + 2.1);

  });

  noteIndex++;

  musicTimer = setTimeout(playPiano, 1800);

}

async function startMusic() {

  if (musicPlaying) return;

  const AudioContextClass =
    window.AudioContext || window.webkitAudioContext;

  if (!AudioContextClass) {
    alert('Browser kamu belum mendukung audio.');
    return;
  }

  if (!audioContext) {
    audioContext = new AudioContextClass();
  }

  try {

    await audioContext.resume();

    musicPlaying = true;

    musicButton.innerHTML = '🎵 Musik ON';

    playPiano();

  } catch (error) {

    console.log('Audio tidak dapat diputar:', error);

  }

}

function stopMusic() {

  musicPlaying = false;

  clearTimeout(musicTimer);

  if (audioContext) {
    audioContext.suspend();
  }

  musicButton.innerHTML = '🔇 Musik OFF';

}

musicButton.addEventListener('click', () => {

  if (musicPlaying) {
    stopMusic();
  } else {
    startMusic();
  }

});


// ===================================
// OPENING SURPRISE 🎁
// ===================================

let letterStarted = false;

startButton.addEventListener('click', async () => {

  await startMusic();

  nextSection('letter');

  typeLetter();

  celebrate();

});


// ===================================
// LOVE LETTER 💌
// ===================================

const message = `Untuk Ajeng Khadijah Saputra... 💗

Happy 18th Birthday, My Princess!

Selamat ulang tahun yang ke-18, sayangku!

Hari ini adalah hari yang sangat istimewa,
karena seseorang yang luar biasa sedang merayakan hari lahirnya.

Aku berharap kamu selalu bahagia,
selalu sehat, dan semua impianmu bisa terwujud.

Terima kasih sudah menjadi kamu.
Terima kasih sudah hadir dalam hidupku.

Kalau suatu hari dunia terasa berat,
ingatlah bahwa kamu tidak harus menghadapi semuanya sendirian.

Aku mungkin bukan orang paling sempurna,
tetapi aku ingin terus belajar menjadi yang terbaik untukmu.

Semoga suatu hari nanti,
kita bisa merayakan ulang tahunmu
sebagai suami dan istri.

Sekali lagi, happy birthday, my princess!

I LOVE YOU SO MUCH! 💗`;

let index = 0;

function typeLetter() {

  if (letterStarted) return;

  letterStarted = true;

  const typing = document.getElementById('typing');

  function write() {

    if (index < message.length) {

      typing.textContent += message.charAt(index);

      index++;

      setTimeout(write, 35);

    }

  }

  write();

}


// ===================================
// BIRTHDAY CAKE 🎂
// ===================================

blowButton.addEventListener('click', () => {

  const flame = document.getElementById('flame');

  const cakeMessage = document.getElementById('cakeMessage');

  flame.classList.add('off');

  cakeMessage.innerHTML =
    'YAY!!! Semoga semua permohonanmu terkabul! 🎉💗';

  blowButton.innerHTML = 'Lilin Sudah Ditiup! 💗';

  blowButton.disabled = true;

  celebrate();

});


// ===================================
// FLOATING HEARTS 💗
// ===================================

function createHeart() {

  const heart = document.createElement('div');

  heart.className = 'heart';

  const hearts = [
    '💗',
    '💕',
    '💖',
    '💘',
    '🌸',
    '✨',
    '🩷'
  ];

  heart.innerHTML =
    hearts[Math.floor(Math.random() * hearts.length)];

  heart.style.left = Math.random() * 100 + 'vw';

  heart.style.fontSize =
    (15 + Math.random() * 30) + 'px';

  heart.style.animationDuration =
    (4 + Math.random() * 5) + 's';

  document.body.appendChild(heart);

  setTimeout(() => heart.remove(), 9000);

}

setInterval(createHeart, 400);


// ===================================
// FLOATING BALLOONS 🎈
// ===================================

function createBalloon() {

  const balloon = document.createElement('div');

  balloon.className = 'balloon';

  const balloons = [
    '🎈',
    '🎀',
    '💗',
    '🩷',
    '🎈'
  ];

  balloon.innerHTML =
    balloons[Math.floor(Math.random() * balloons.length)];

  balloon.style.left = Math.random() * 100 + 'vw';

  balloon.style.fontSize =
    (35 + Math.random() * 35) + 'px';

  balloon.style.animationDuration =
    (8 + Math.random() * 8) + 's';

  document.body.appendChild(balloon);

  setTimeout(() => balloon.remove(), 16000);

}

setInterval(createBalloon, 1800);


// ===================================
// CONFETTI PARTY 🎉
// ===================================

function celebrate() {

  const colors = [
    '#ff69a6',
    '#ffc0cb',
    '#ffffff',
    '#ffb347',
    '#d98aff',
    '#ff4f91'
  ];

  for (let i = 0; i < 120; i++) {

    const confetti = document.createElement('div');

    confetti.className = 'confetti';

    confetti.style.left = Math.random() * 100 + 'vw';

    confetti.style.background =
      colors[Math.floor(Math.random() * colors.length)];

    confetti.style.animationDuration =
      (2 + Math.random() * 4) + 's';

    confetti.style.animationDelay =
      Math.random() * 1.5 + 's';

    document.body.appendChild(confetti);

    setTimeout(() => confetti.remove(), 6500);

  }

}


// ===================================
// FINAL SURPRISE 💍
// ===================================

celebrateButton.addEventListener('click', () => {

  celebrate();

  const finalMessages = [
    'Ajeng, kamu adalah hadiah terindah dalam hidupku! 💗',
    'Aku sayang kamu, calon istriku! 💍',
    'Semoga kita bersama sampai selamanya! 🥹',
    'Happy 18th Birthday, Princess! 👑'
  ];

  const randomMessage =
    finalMessages[
      Math.floor(Math.random() * finalMessages.length)
    ];

  alert(randomMessage);

});


// ===================================
// INITIAL CELEBRATION
// ===================================

setTimeout(() => {
  celebrate();
}, 1000);