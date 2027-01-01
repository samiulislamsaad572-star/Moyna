let currentPage = 1;
let isTurning = false;

const totalPages = 6;

function updateNavigation() {
  document.getElementById("pageNumber").textContent =
    currentPage + " / " + totalPages;

  document.getElementById("prevBtn").disabled =
    currentPage === 1;

  document.getElementById("nextBtn").disabled =
    currentPage === totalPages;
}

function changePage(direction) {
  if (isTurning) return;

  const nextPageNumber = currentPage + direction;

  if (nextPageNumber < 1 || nextPageNumber > totalPages) {
    return;
  }

  isTurning = true;

  const oldPage = document.getElementById("page" + currentPage);
  const newPage = document.getElementById("page" + nextPageNumber);

  newPage.classList.add("active");

  if (direction === 1) {
    oldPage.classList.add("turn-next");
  } else {
    oldPage.classList.add("turn-prev");
  }

  currentPage = nextPageNumber;
  updateNavigation();

  setTimeout(() => {
    oldPage.classList.remove(
      "active",
      "turn-next",
      "turn-prev"
    );

    isTurning = false;
  }, 900);
}

function nextPage() {
  changePage(1);
}

function prevPage() {
  changePage(-1);
}


// OPEN LETTER

function openMyLetter() {
  document.getElementById("letterText")
    .classList.remove("hidden");

  document.getElementById("openLetter")
    .style.display = "none";
}


// 10 REASONS

const reasons = [
  "আপনার সঙ্গে কথা বললে সময়টা সুন্দর হয়ে যায়। ❤️",
  "আপনার ছোট ছোট বিষয়গুলোও আমার কাছে বিশেষ লাগে।",
  "আপনার  হাসি আমার মন ভালো করে দেয় সত্যি বলতে অপনার হাসি টা আমার কাছে অনেক ভালো লাগে অনেক, যা আপনাকে আমি বোঝাতে পারবো না ।",
  "আপনার  সঙ্গে নিজের মনের কথা বলতে ভালো লাগে।",
  "আপনার  স্বপ্নগুলো জানতে ও শুনতে ভালো লাগে।",
  "আপনার যত্নশীল মনটা আমার আনেক ভালো লাগে মনে হয় আপনার কাছে আমি বাচ্চা হয়ে যাই🥲।",
  "আপনার  সঙ্গে নতুন স্মৃতি তৈরি করতে চাই।",
  "আপনার  আলাদা ব্যক্তিত্ব আমাকে মুগ্ধ করে, আর আপনার সেই চঞ্চলতা 😌🫶🏻।",
  "আপনার  সঙ্গে ভবিষ্যৎ নিয়ে স্বপ্ন দেখতে ভালো লাগে।",
  "সবকিছুর পরেও তোমাকে তোমার মতো করেই ভালো লাগে। ❤️"
];

let reasonIndex = 0;

function revealReason() {
  if (reasonIndex >= reasons.length) return;

  const card = document.createElement("div");

  card.className = "reason-card";

  card.innerHTML =
    `<span class="card-number">
    ${String(reasonIndex + 1).padStart(2, "0")}.
    </span> ${reasons[reasonIndex]}`;

  document.getElementById("reasons").appendChild(card);

  reasonIndex++;

  if (reasonIndex === reasons.length) {
    document.getElementById("reasonBtn").textContent =
      "All Reasons Revealed ❤️";

    document.getElementById("reasonBtn").disabled = true;
  }
}


// OUR PROMISES

const promises = [
  "অভিমান জমিয়ে না রেখে কথা বলে সবকিছু সমাধানের চেষ্টা করব।",
  "একে অপরের অনুভূতিকে কখনো ছোট করে দেখব না।",
  "কঠিন সময়েও একে অপরকে সাহস দেব।",
  "একে অপরের স্বপ্ন ও লক্ষ্যকে সম্মান করব।",
  "ভুল হলে অহংকার না করে ক্ষমা চাইতে শিখব।",
  "একে অপরের বিশ্বাস ও আস্থার মর্যাদা রাখব।",
  "ব্যস্ততার মাঝেও একে অপরের জন্য সময় রাখব।",
  "রাগের মুহূর্তে কষ্টদায়ক কথা বলা থেকে বিরত থাকব।",
  "একে অপরকে বুঝতে শিখব, পরিবর্তন করতে বাধ্য করব না।",
  "প্রতিদিন আরও ভালো মানুষ ও ভালো সঙ্গী হওয়ার চেষ্টা করব।"
];

let promiseIndex = 0;

function revealPromise() {
  if (promiseIndex >= promises.length) return;

  const card = document.createElement("div");

  card.className = "promise-card";

  card.innerHTML =
    `<span class="card-number">
    ${String(promiseIndex + 1).padStart(2, "0")}.
    </span> ${promises[promiseIndex]} ❤️`;

  document.getElementById("promises").appendChild(card);

  promiseIndex++;

  if (promiseIndex === promises.length) {
    document.getElementById("promiseBtn").textContent =
      "All Promises Revealed ❤️";

    document.getElementById("promiseBtn").disabled = true;

    document.getElementById("finalPromise")
      .classList.remove("hidden");
  }
}


// INITIALIZE

updateNavigation();
