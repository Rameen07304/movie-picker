// Envelope page — letter typewriter + envelope opening animation

const letterLines = [
  { id: "lt0", text: "A letter for you", delay: 0 },
  { id: "lt1", text: "Dear friend,", delay: 600 },
  { id: "lt2", text: "I've been meaning to ask — would you want to watch a movie together sometime soon?", delay: 1400 },
  { id: "lt3", text: "I've picked out a few options. There will be snacks. There will be no plans beyond that.", delay: 3200 },
  { id: "lt4", text: "Hoping you'll say yes.", delay: 5000 },
  { id: "lt5", text: "Let me know!", delay: 6400 },
  { id: "lt6", text: "Talk soon,", delay: 7600 },
  { id: "lt7", text: "Your friend 🎀", delay: 8400 },
];

function typeLine(id, text, cb) {
  const el = document.getElementById(id);
  if (!el) return;
  el.style.opacity = 1;
  let i = 0;
  const t = setInterval(() => {
    el.textContent += text[i];
    i++;
    if (i >= text.length) {
      clearInterval(t);
      if (cb) cb();
    }
  }, 28);
}

function revealLines() {
  letterLines.forEach((line, idx) => {
    setTimeout(() => {
      typeLine(line.id, line.text, idx === letterLines.length - 1 ? showOpenButton : null);
    }, line.delay);
  });
}

function showOpenButton() {
  setTimeout(() => {
    document.getElementById("openInviteBtn").classList.add("visible");
  }, 600);
}

function openEnvelope() {
  const seal       = document.getElementById("waxSeal");
  const flap       = document.getElementById("envFlap");
  const peek       = document.getElementById("letterPeek");
  const wrapper    = document.getElementById("envWrapper");
  const letterPage = document.getElementById("letterPage");

  seal.classList.add("cracked");

  setTimeout(() => { flap.classList.add("open"); }, 400);
  setTimeout(() => { peek.classList.add("peeking"); }, 900);
  setTimeout(() => {
    wrapper.classList.add("hiding");
    letterPage.classList.add("visible");
    revealLines();
  }, 1600);
}