const music = document.getElementById("bgMusic");
const soundToggle = document.getElementById("soundToggle");
const soundLabel = document.getElementById("soundLabel");
const letterCard = document.getElementById("letterCard");
const letterPanel = document.getElementById("letterPanel");

async function toggleMusic() {
  if (music.paused) {
    try {
      await music.play();
      soundToggle.classList.add("playing");
      soundLabel.textContent = "SOUND ON";
      soundToggle.setAttribute("aria-label", "Pause background music");
    } catch (error) {
      soundLabel.textContent = "ADD SONG FILE";
    }
  } else {
    music.pause();
    soundToggle.classList.remove("playing");
    soundLabel.textContent = "SOUND OFF";
    soundToggle.setAttribute("aria-label", "Play background music");
  }
}
soundToggle.addEventListener("click", toggleMusic);

document.getElementById("beginBtn").addEventListener("click", () => {
  document.getElementById("message").scrollIntoView({ behavior: "smooth" });
  if (music.paused) toggleMusic();
});

letterCard.addEventListener("click", () => {
  const isOpening = !letterCard.classList.contains("open");
  letterCard.classList.toggle("open", isOpening);
  letterCard.setAttribute("aria-expanded", String(isOpening));
  if (isOpening) {
    window.setTimeout(() => {
      letterPanel.hidden = false;
      letterPanel.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 650);
  } else {
    letterPanel.hidden = true;
  }
});
