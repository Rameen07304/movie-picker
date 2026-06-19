// ============================================
//   MOVIE DATE — main.js
// ============================================

// --- Falling Hearts ---
(function spawnHearts() {
  const container = document.getElementById("heartsContainer");
  if (!container) return;
  const symbols = ["🩷", "💕", "💗", "💖", "🌸", "✨", "💝", "🎀"];
  for (let i = 0; i < 18; i++) {
    const heart = document.createElement("span");
    heart.className = "heart";
    heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    heart.style.cssText = `
      left: ${Math.random() * 100}%;
      font-size: ${0.9 + Math.random() * 0.8}rem;
      animation-delay: ${Math.random() * 10}s;
      animation-duration: ${7 + Math.random() * 8}s;
    `;
    container.appendChild(heart);
  }
})();

// --- Music — persists across pages ---
(function initMusic() {
  const btn  = document.getElementById("musicBtn");
  const audio = document.getElementById("bgMusic");
  const icon  = document.getElementById("musicIcon");
  if (!btn || !audio) return;

  audio.volume = 0.35;

  const savedTime  = parseFloat(sessionStorage.getItem("musicTime") || "0");
  const wasPlaying = sessionStorage.getItem("musicPlaying") === "true";
  audio.currentTime = savedTime;

  let playing = false;

  function setPlaying(state) {
    playing = state;
    icon.textContent = state ? "🎶" : "🎵";
    btn.classList.toggle("playing", state);
    sessionStorage.setItem("musicPlaying", state);
  }

  function startMusic() {
    audio.play().then(() => setPlaying(true)).catch(() => {});
  }

  setInterval(() => {
    if (playing) sessionStorage.setItem("musicTime", audio.currentTime);
  }, 1000);

  if (wasPlaying) startMusic();

  function onFirstInteraction() {
    if (!playing) startMusic();
    document.removeEventListener("click",      onFirstInteraction);
    document.removeEventListener("keydown",    onFirstInteraction);
    document.removeEventListener("touchstart", onFirstInteraction);
  }
  document.addEventListener("click",      onFirstInteraction);
  document.addEventListener("keydown",    onFirstInteraction);
  document.addEventListener("touchstart", onFirstInteraction);

  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (playing) { audio.pause(); setPlaying(false); }
    else startMusic();
  });
})();