
const enterBtn = document.getElementById('enterBtn');
const welcome = document.getElementById('welcome');
const main = document.getElementById('main');
const music = document.getElementById('music');
const playBtn = document.getElementById('playBtn');
const progress = document.getElementById('progress');
const time = document.getElementById('time');

enterBtn.addEventListener('click', async () => {
  welcome.classList.add('hidden');
  main.classList.remove('hidden');

  try {
    await music.play();
    playBtn.textContent = 'Ⅱ';
  } catch {
    playBtn.textContent = '▶';
  }
});

playBtn.addEventListener('click', async () => {
  if (music.paused) {
    try {
      await music.play();
      playBtn.textContent = 'Ⅱ';
    } catch {
      playBtn.textContent = '▶';
    }
  } else {
    music.pause();
    playBtn.textContent = '▶';
  }
});

music.addEventListener('timeupdate', () => {
  if (!music.duration || !Number.isFinite(music.duration)) return;

  progress.value = (music.currentTime / music.duration) * 100;

  const minutes = Math.floor(music.currentTime / 60);
  const seconds = Math.floor(music.currentTime % 60);

  time.textContent = `${minutes}:${String(seconds).padStart(2, '0')}`;
});

progress.addEventListener('input', () => {
  if (music.duration && Number.isFinite(music.duration)) {
    music.currentTime = (progress.value / 100) * music.duration;
  }
});

music.addEventListener('ended', () => {
  playBtn.textContent = '▶';
});

document.getElementById('letterBtn').addEventListener('click', () => {
  document.getElementById('letter').classList.toggle('hidden');
});
