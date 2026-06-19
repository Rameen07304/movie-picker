// Detail page — pick movie, date/time picker, formspree submit, calendar save

let selectedSlot  = "";
let selectedDate  = "";
let selectedExact = "";

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("datePicker").addEventListener("change", checkReady);
  document.getElementById("exactTime").addEventListener("change", () => {
    selectedExact = document.getElementById("exactTime").value;
  });
});

function checkReady() {
  selectedDate = document.getElementById("datePicker").value;
  document.getElementById("confirmDateBtn").disabled = !(selectedDate && selectedSlot);
}

function selectSlot(btn, slot) {
  document.querySelectorAll(".time-slot").forEach(b => b.classList.remove("selected"));
  btn.classList.add("selected");
  selectedSlot = slot;
  document.getElementById("exactTimeWrap").style.display = "block";
  checkReady();
}

function formatDate(dateStr) {
  if (!dateStr) return "";
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-GB", {
    weekday: "long", day: "numeric", month: "long", year: "numeric"
  });
}

function formatTime(timeStr) {
  if (!timeStr) return "";
  const [h, m] = timeStr.split(":");
  const hr   = parseInt(h);
  const ampm = hr >= 12 ? "PM" : "AM";
  const hr12 = hr % 12 || 12;
  return `${hr12}:${m} ${ampm}`;
}

async function submitToFormspree(dateStr, timeStr) {
  try {
    await fetch(FORMSPREE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({
        movie:   MOVIE_TITLE,
        date:    dateStr,
        time:    timeStr,
        message: `he/she picked a movie date! \n\nMovie: ${MOVIE_TITLE}\nDate: ${dateStr}\nTime: ${timeStr}`
      })
    });
  } catch (e) {
    console.log("formspree error", e);
  }
}

function confirmDate() {
  selectedDate  = document.getElementById("datePicker").value;
  selectedExact = document.getElementById("exactTime").value;

  const dateStr = formatDate(selectedDate);
  const timeStr = selectedExact
    ? `${selectedSlot} — ${formatTime(selectedExact)}`
    : selectedSlot;

  submitToFormspree(dateStr, timeStr);

  document.getElementById("finalDetails").innerHTML = `
    <div class="final-row">📅 <span>${dateStr}</span></div>
    <div class="final-row">🕐 <span>${timeStr}</span></div>
  `;

  const stepPick  = document.getElementById("stepPick");
  const stepFinal = document.getElementById("stepFinal");
  stepPick.style.opacity   = "0";
  stepPick.style.transform = "scale(0.95)";

  setTimeout(() => {
    stepPick.style.display    = "none";
    stepFinal.style.display   = "block";
    stepFinal.style.opacity   = "0";
    stepFinal.style.transform = "scale(0.95)";
    setTimeout(() => {
      stepFinal.style.opacity   = "1";
      stepFinal.style.transform = "scale(1)";
    }, 50);
    setTimeout(() => {
      typeWriter(document.getElementById("dateText"), "It's officially a date!!", 70);
    }, 200);
  }, 300);

  confetti({ particleCount: 100, spread: 70, origin: { y: 0.5 }, colors: ["#ffb6c1","#ff85a1","#ffffff","#ff4d8d"] });
}

function typeWriter(el, text, speed, cb) {
  let i = 0;
  el.textContent = "";
  const t = setInterval(() => {
    el.textContent += text[i]; i++;
    if (i >= text.length) { clearInterval(t); if (cb) cb(); }
  }, speed);
}

function saveToCalendar() {
  const dateStr   = selectedDate.replace(/-/g, "");
  const exactTime = selectedExact;
  let startStr, endStr;

  if (exactTime) {
    const [h, m] = exactTime.split(":");
    const endH   = String(parseInt(h) + 2).padStart(2, "0");
    startStr = `${dateStr}T${h}${m}00`;
    endStr   = `${dateStr}T${endH}${m}00`;
  } else {
    startStr = dateStr;
    endStr   = dateStr;
  }

  const title   = encodeURIComponent(`🎬 Movie plan ${MOVIE_TITLE}`);
  const details = encodeURIComponent(`Movie plan 🎀\nMovie: ${MOVIE_TITLE}\nTime: ${selectedSlot}`);
  window.open(
    `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${startStr}/${endStr}&details=${details}`,
    "_blank"
  );
}

function closeFinal() {
  document.getElementById("dateConfirm").classList.remove("show");
}

function spawnPetals() {
  const shower = document.getElementById("petalShower");
  const shapes = ["🌸","🌺","💮","🩷","✨"];
  for (let i = 0; i < 20; i++) {
    const p = document.createElement("span");
    p.className = "petal";
    p.textContent = shapes[Math.floor(Math.random() * shapes.length)];
    p.style.left              = Math.random() * 100 + "%";
    p.style.animationDelay    = Math.random() * 3 + "s";
    p.style.animationDuration = (3 + Math.random() * 4) + "s";
    p.style.fontSize          = (0.8 + Math.random() * 0.8) + "rem";
    shower.appendChild(p);
  }
}

function pickThis() {
  document.getElementById("pickBtn").classList.add("picked");
  confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 }, colors: ["#ffb6c1","#ff85a1","#ffc8dd","#ffffff","#ff4d8d"] });
  setTimeout(() => {
    confetti({ particleCount: 80, angle: 60,  spread: 55, origin: { x: 0 }, colors: ["#ffb6c1","#ff85a1","#ffc8dd"] });
    confetti({ particleCount: 80, angle: 120, spread: 55, origin: { x: 1 }, colors: ["#ffb6c1","#ff85a1","#ffc8dd"] });
  }, 300);
  setTimeout(() => {
    spawnPetals();
    document.getElementById("dateConfirm").classList.add("show");
  }, 600);
}