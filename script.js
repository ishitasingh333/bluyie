
// Smooth scrolling for all internal links
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function(event) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Gentle sparkle effect
const sparkleContainer = document.querySelector('.sparkle-bg');

for (let i = 0; i < 25; i++) {
  const sparkle = document.createElement('span');
  sparkle.textContent = '✦';
  sparkle.className = 'sparkle';
  sparkle.style.left = Math.random() * 100 + '%';
  sparkle.style.top = Math.random() * 100 + '%';
  sparkle.style.animationDelay = Math.random() * 4 + 's';
  sparkleContainer.appendChild(sparkle);
}

const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicToggle");
const disc = document.querySelector(".music-disc");

musicButton.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
      musicButton.textContent = "Ⅱ";
      disc.style.animationPlayState = "running";
    } catch (error) {
      musicButton.textContent = "▶";
    }
  } else {
    music.pause();
    musicButton.textContent = "▶";
    disc.style.animationPlayState = "paused";
  }
});
