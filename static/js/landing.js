// Landing page — nickname rotator + runaway No button

const nicknames = ["there", "you", "friend", "you there"];
let nicknameIndex = 0;
const nicknameEl = document.getElementById("nickname");

setInterval(() => {
  nicknameEl.style.opacity = 0;
  setTimeout(() => {
    nicknameIndex = (nicknameIndex + 1) % nicknames.length;
    nicknameEl.textContent = nicknames[nicknameIndex];
    nicknameEl.style.opacity = 1;
  }, 400);
}, 2500);

let noCount = 0;

function runAway(btn) {
  noCount++;
  const msg = document.getElementById("noMsg");

  if (noCount >= 4) {
    msg.textContent = "Okay fine... I give up 😭 Taking you anyway!";
    msg.style.opacity = 1;
    setTimeout(() => { window.location.href = "/venue"; }, 1500);
    return;
  }

  const messages = ["Ayyyy come back! 🥺", "That's not an option bestie 😂", "Stop running from me!!! 😭"];
  msg.textContent = messages[noCount - 1] || "";
  msg.style.opacity = 1;

  btn.style.position   = "fixed";
  btn.style.left       = Math.floor(Math.random() * (window.innerWidth  - 120)) + "px";
  btn.style.top        = Math.floor(Math.random() * (window.innerHeight -  60)) + "px";
  btn.style.zIndex     = 9999;
  btn.style.transition = "left 0.2s, top 0.2s";
}