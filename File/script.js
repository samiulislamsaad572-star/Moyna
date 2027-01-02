// =====================================================
//  A Letter For You
//  Lekha bodlate chaile shudhu REASONS ar PROMISES bodlao
// =====================================================

const reasons = [
  "আপনার সঙ্গে কথা বললে সময়টা সুন্দর হয়ে যায়। ❤️",
  "আপনার ছোট ছোট বিষয়গুলোও আমার কাছে বিশেষ লাগে।",
  "আপনার হাসি আমার মন ভালো করে দেয়। সত্যি বলতে আপনার হাসিটা আমার কাছে অনেক ভালো লাগে অনেক, যা আপনাকে আমি বোঝাতে পারবো না।",
  "আপনার সঙ্গে নিজের মনের কথা বলতে ভালো লাগে।",
  "আপনার স্বপ্নগুলো জানতে ও শুনতে ভালো লাগে।",
  "আপনার যত্নশীল মনটা আমার অনেক ভালো লাগে, মনে হয় আপনার কাছে আমি বাচ্চা হয়ে যাই🥲।",
  "আপনার সঙ্গে নতুন স্মৃতি তৈরি করতে চাই।",
  "আপনার আলাদা ব্যক্তিত্ব আমাকে মুগ্ধ করে, আর আপনার সেই চঞ্চলতা 😌🫶🏻।",
  "আপনার সঙ্গে ভবিষ্যৎ নিয়ে স্বপ্ন দেখতে ভালো লাগে।",
  "সবকিছুর পরেও তোমাকে তোমার মতো করেই ভালো লাগে। ❤️"
];

const promises = [
  "অভিমান জমিয়ে না রেখে কথা বলে সবকিছু সমাধানের চেষ্টা করব।",
  "একে অপরের অনুভূতিকে কখনো ছোট করে দেখব না।",
  "কঠিন সময়েও একে অপরকে সাহস দেব।",
  "একে অপরের স্বপ্ন ও লক্ষ্যকে সম্মান করব।",
  "ভুল হলে অহংকার না করে ক্ষমা চাইতে শিখব।",
  "একে অপরের বিশ্বাস ও আস্থার মর্যাদা রাখব।",
  "ব্যস্ততার মাঝেও একে অপরের জন্য সময় রাখব।",
  "রাগের মুহূর্তে কষ্টদায়ক কথা বলা থেকে বিরত থাকব।",
  "একে অপরকে বুঝতে শিখব, পরিবর্তন করতে বাধ্য করব না।",
  "প্রতিদিন আরও ভালো মানুষ ও ভালো সঙ্গী হওয়ার চেষ্টা করব।"
];

const totalPages = 6;
const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const music = document.getElementById("bgm");

let currentPage = 1;
let isTurning = false;


// ---------- PAGE TURN ----------

function updateNavigation() {
  document.getElementById("pageNumber").textContent =
    currentPage + " / " + totalPages;
  document.getElementById("prevBtn").disabled = currentPage === 1;
  document.getElementById("nextBtn").disabled = currentPage === totalPages;
}

function changePage(direction) {
  if (isTurning) return;

  const number = currentPage + direction;
  if (number < 1 || number > totalPages) return;

  isTurning = true;

  const oldPage = document.getElementById("page" + currentPage);
  const newPage = document.getElementById("page" + number);

  newPage.classList.add("active");
  newPage.scrollTop = 0;

  if (direction === 1) {
    oldPage.classList.add("turn-next");
  } else {
    newPage.classList.add("turn-prev");
  }

  currentPage = number;
  updateNavigation();

  setTimeout(() => {
    oldPage.classList.remove("active", "turn-next");
    newPage.classList.remove("turn-prev");
    isTurning = false;

    if (currentPage === totalPages) celebrate(6);
  }, 900);
}

function nextPage() {
  changePage(1);
}

function prevPage() {
  changePage(-1);
}

// Angul diye swipe
const book = document.getElementById("book");
let startX = 0;
let startY = 0;

book.addEventListener("touchstart", (e) => {
  startX = e.touches[0].clientX;
  startY = e.touches[0].clientY;
}, { passive: true });

book.addEventListener("touchend", (e) => {
  const dx = e.changedTouches[0].clientX - startX;
  const dy = e.changedTouches[0].clientY - startY;

  if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.5) {
    changePage(dx < 0 ? 1 : -1);
  }
}, { passive: true });

document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") nextPage();
  if (e.key === "ArrowLeft") prevPage();
  if (e.key === "Escape") lightbox.classList.remove("show");
});


// ---------- GAAN ----------

const musicBtn = document.querySelector("body > button");
musicBtn.removeAttribute("style");
musicBtn.className = "music-btn";
musicBtn.setAttribute("aria-label", "গান চালু বা বন্ধ করো");

music.addEventListener("play", () => musicBtn.classList.add("playing"));
music.addEventListener("pause", () => musicBtn.classList.remove("playing"));

// Prothom tap e gaan shuru
document.addEventListener("click", () => {
  music.play().catch(() => {});
}, { once: true });


// ---------- CHITHI ----------

const envelope = document.querySelector(".envelope");
envelope.innerHTML = '<span class="flap"></span><span class="seal">♥</span>';
envelope.setAttribute("tabindex", "0");
envelope.setAttribute("role", "button");
envelope.setAttribute("aria-label", "চিঠি খোলো");

let letterOpened = false;

function openMyLetter() {
  if (letterOpened) return;
  letterOpened = true;

  const button = document.getElementById("openLetter");
  button.disabled = true;
  envelope.classList.add("open");

  setTimeout(() => {
    const letter = document.getElementById("letterText");

    envelope.classList.add("gone");
    button.style.display = "none";
    letter.classList.remove("hidden");
  }, calm ? 0 : 1000);
}

envelope.addEventListener("click", openMyLetter);
envelope.addEventListener("keydown", (e) => {
  if (e.key === "Enter") openMyLetter();
});


// ---------- CHOBI ----------

const lightbox = document.createElement("div");
lightbox.className = "lightbox";
lightbox.innerHTML = '<figure><img alt=""><figcaption></figcaption></figure>';
lightbox.addEventListener("click", () => lightbox.classList.remove("show"));
document.body.appendChild(lightbox);

document.querySelectorAll(".photo").forEach((photo) => {
  const img = photo.querySelector("img");
  const missing = () => photo.classList.add("missing");

  img.addEventListener("error", missing);
  if (img.complete && !img.naturalWidth) missing();

  const open = () => {
    if (photo.classList.contains("missing")) return;
    lightbox.querySelector("img").src = img.src;
    lightbox.querySelector("figcaption").textContent =
      photo.querySelector("p").textContent;
    lightbox.classList.add("show");
  };

  photo.setAttribute("tabindex", "0");
  photo.addEventListener("click", open);
  photo.addEventListener("keydown", (e) => {
    if (e.key === "Enter") open();
  });
});


// ---------- REASONS AR PROMISES ----------

let reasonIndex = 0;
let promiseIndex = 0;

function addCard(listId, className, number, text) {
  const list = document.getElementById(listId);
  const card = document.createElement("div");

  card.className = className;
  card.innerHTML =
    `<span class="card-number">${number}</span><p>${text}</p>`;
  list.appendChild(card);

  list.scrollTo({ top: list.scrollHeight, behavior: "smooth" });
}

function revealReason() {
  if (reasonIndex >= reasons.length) return;

  addCard("reasons", "reason-card", reasonIndex + 1, reasons[reasonIndex]);
  reasonIndex++;

  if (reasonIndex === reasons.length) {
    const button = document.getElementById("reasonBtn");
    button.textContent = "All Reasons Revealed ❤️";
    button.disabled = true;
    throwHearts();
  }
}

function revealPromise() {
  if (promiseIndex >= promises.length) return;

  addCard("promises", "promise-card", promiseIndex + 1, promises[promiseIndex] + " ❤️");
  promiseIndex++;

  if (promiseIndex === promises.length) {
    document.getElementById("promiseBtn").classList.add("hidden");
    document.getElementById("finalPromise").classList.remove("hidden");
    throwHearts();
  }
}


// ---------- ATOSHBAJI (fireworks) ----------

const sky = document.createElement("canvas");
sky.className = "sky";
document.body.appendChild(sky);

const pen = sky.getContext("2d");
const colors = ["#f4a62a", "#ec4d82", "#4a8cec", "#b25cf0", "#ff7a59"];
let sparks = [];
let drawing = false;

function sizeSky() {
  const ratio = window.devicePixelRatio || 1;
  sky.width = window.innerWidth * ratio;
  sky.height = window.innerHeight * ratio;
  pen.setTransform(ratio, 0, 0, ratio, 0, 0);
}

function burst(x, y) {
  const color = colors[Math.floor(Math.random() * colors.length)];

  for (let i = 0; i < 44; i++) {
    const angle = (Math.PI * 2 * i) / 44;
    const speed = 1.5 + Math.random() * 3;

    sparks.push({
      x, y, color,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 1
    });
  }

  if (!drawing) {
    drawing = true;
    requestAnimationFrame(drawSky);
  }
}

function drawSky() {
  pen.clearRect(0, 0, window.innerWidth, window.innerHeight);
  sparks = sparks.filter((s) => s.life > 0);

  sparks.forEach((s) => {
    s.x += s.vx;
    s.y += s.vy;
    s.vx *= 0.98;
    s.vy = s.vy * 0.98 + 0.04;
    s.life -= 0.014;

    pen.globalAlpha = Math.max(s.life, 0);
    pen.fillStyle = s.color;
    pen.beginPath();
    pen.arc(s.x, s.y, 2.5, 0, Math.PI * 2);
    pen.fill();
  });

  if (sparks.length) {
    requestAnimationFrame(drawSky);
  } else {
    drawing = false;
  }
}

function celebrate(count) {
  if (calm) return;

  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      burst(
        window.innerWidth * (0.15 + Math.random() * 0.7),
        window.innerHeight * (0.12 + Math.random() * 0.4)
      );
    }, i * 330);
  }
}


// ---------- HEARTS AR PETALS ----------

function throwHearts() {
  if (calm) return;

  const shapes = ["❤️", "💙", "💗", "🌹"];

  for (let i = 0; i < 18; i++) {
    const heart = document.createElement("span");

    heart.className = "float-heart";
    heart.textContent = shapes[i % shapes.length];
    heart.style.left = 5 + Math.random() * 85 + "vw";
    heart.style.animationDelay = Math.random() * 0.7 + "s";
    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 3700);
  }
}

const bigHeart = document.querySelector(".heart");
bigHeart.setAttribute("tabindex", "0");
bigHeart.setAttribute("role", "button");

function celebrateLove() {
  throwHearts();
  celebrate(4);
}

bigHeart.addEventListener("click", celebrateLove);
bigHeart.addEventListener("keydown", (e) => {
  if (e.key === "Enter") celebrateLove();
});

if (!calm) {
  for (let i = 0; i < 9; i++) {
    const petal = document.createElement("span");

    petal.className = "petal";
    petal.style.left = Math.random() * 95 + "vw";
    petal.style.animationDuration = 9 + Math.random() * 8 + "s";
    petal.style.animationDelay = -Math.random() * 12 + "s";
    document.body.appendChild(petal);
  }
}


// ---------- SHURU ----------

window.addEventListener("resize", sizeSky);
sizeSky();
updateNavigation();
celebrate(4);
