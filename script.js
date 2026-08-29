const loader = document.getElementById("loader");

window.addEventListener("load", () => {
  setTimeout(() => loader.classList.add("hide"), 1500);
});


/* =========================
   MOBILE MENU
========================= */

const menuBtn = document.getElementById("menuBtn");
const nav = document.querySelector(".nav");

menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
  });
});


/* =========================
   MUSIC
========================= */

const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");

music.volume = 0.12;

function updateMusic() {
  musicBtn.innerHTML = music.paused
    ? '♪ <span>Music</span>'
    : '❚❚ <span>Music</span>';
}

musicBtn.addEventListener("click", async () => {
  try {

    if (music.paused) {
      await music.play();
      localStorage.setItem("anniversaryMusic", "playing");

    } else {

      music.pause();
      localStorage.setItem("anniversaryMusic", "paused");

    }

  } catch (error) {

    alert("Please keep the music file inside the music folder.");

  }

  updateMusic();
});

music.addEventListener("play", updateMusic);
music.addEventListener("pause", updateMusic);


/* =========================
   CUTE QUESTION EXPERIENCE
========================= */

const gate = document.getElementById("questionGate");

const questions = [

  {
    q: "Do you remember that feeling?",
    t: "The one where a normal conversation somehow became one of your favorite moments?",
    a: [
      "Of course I do ♡",
      "Maybe... tell me again",
      "I want to remember everything"
    ]
  },

  {
    q: "Tiny question for you...",
    t: "If you could replay one little moment with me right now, would you?",
    a: [
      "Immediately ♡",
      "Only if you come too",
      "Every single one"
    ]
  },

  {
    q: "Be honest...",
    t: "Did you smile even a little while opening this?",
    a: [
      "Yes ♡",
      "Maybe a tiny bit",
      "I'm smiling now"
    ]
  },

  {
    q: "Last one...",
    t: "Are you ready for the little surprise I made for you?",
    a: [
      "Open it ♡",
      "I'm ready!",
      "Okay, show me"
    ]
  }

];

let qIndex = 0;

const qTitle = document.getElementById("questionTitle");
const qText = document.getElementById("questionText");
const answers = document.getElementById("answers");

const qCount = document.getElementById("questionCount");
const progress = document.getElementById("progressBar");
const qCard = document.getElementById("questionCard");


function renderQuestion() {

  const q = questions[qIndex];

  qCount.textContent = `0${qIndex + 1} / 04`;

  progress.style.width =
    `${((qIndex + 1) / questions.length) * 100}%`;

  qTitle.textContent = q.q;

  qText.textContent = q.t;

  answers.innerHTML = "";

  q.a.forEach(answer => {

    const button = document.createElement("button");

    button.className = "answer-btn";

    button.innerHTML = `
      <span>${answer}</span>
      <b>→</b>
    `;

    button.addEventListener("click", () => {
      nextQuestion();
    });

    answers.appendChild(button);

  });

}


function openGate() {

  gate.classList.add("open");

  gate.setAttribute("aria-hidden", "false");

  document.body.classList.add("gate-open");

  renderQuestion();

}


function closeGate() {

  gate.classList.remove("open");

  gate.setAttribute("aria-hidden", "true");

  document.body.classList.remove("gate-open");

}


function nextQuestion() {

  qCard.classList.add("answering");

  setTimeout(() => {

    if (qIndex < questions.length - 1) {

      qIndex++;

      qCard.classList.remove("answering");

      renderQuestion();

    } else {

      closeGate();

      playMusicSoftly();

      document
        .getElementById("home")
        .scrollIntoView({
          behavior: "smooth"
        });

    }

  }, 260);

}


/* Start question experience */

setTimeout(() => {

  openGate();

}, 1700);


/* Skip button */

document
  .getElementById("skipQuestion")
  .addEventListener("click", () => {

    closeGate();

    playMusicSoftly();

  });


/* =========================
   MUSIC AUTO START AFTER
   USER INTERACTION
========================= */

async function playMusicSoftly() {

  try {

    music.volume = 0.12;

    await music.play();

    updateMusic();

  } catch (error) {

    // Browser may block autoplay.
    // User can press Music button.

  }

}


/* =========================
   OPEN STORY
========================= */

document
  .getElementById("openStory")
  .addEventListener("click", () => {

    document
      .getElementById("story")
      .scrollIntoView({
        behavior: "smooth"
      });

    heartsAround(
      document.getElementById("openStory")
    );

  });


/* =========================
   SCROLL REVEAL
========================= */

const observer = new IntersectionObserver(
  entries => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add("visible");

        observer.unobserve(entry.target);

      }

    });

  },
  {
    threshold: 0.12
  }
);


document
  .querySelectorAll(".reveal")
  .forEach(element => {

    observer.observe(element);

  });


/* =========================
   PHOTO LIGHTBOX
========================= */

const gallery =
  document.getElementById("photoGallery");

const lightbox =
  document.getElementById("lightbox");

const lbImg =
  document.getElementById("lightboxImg");

const lbCap =
  document.getElementById("lightboxCaption");


gallery.addEventListener("click", event => {

  const card =
    event.target.closest(".gallery-card");

  if (!card) return;

  const img =
    card.querySelector("img");

  if (
    !img.complete ||
    img.naturalWidth === 0
  ) {
    return;
  }

  lbImg.src = img.src;

  lbImg.alt = img.alt;

  lbCap.textContent =
    card.querySelector("figcaption")?.textContent || "";

  lightbox.classList.add("open");

  lightbox.setAttribute(
    "aria-hidden",
    "false"
  );

});


function closeLightbox() {

  lightbox.classList.remove("open");

  lightbox.setAttribute(
    "aria-hidden",
    "true"
  );

  lbImg.src = "";

}


document
  .getElementById("closeLightbox")
  .addEventListener(
    "click",
    closeLightbox
  );


lightbox.addEventListener("click", event => {

  if (event.target === lightbox) {

    closeLightbox();

  }

});


/* =========================
   FINAL SURPRISE
========================= */

const modal =
  document.getElementById("surpriseModal");


document
  .getElementById("surpriseBtn")
  .addEventListener("click", () => {

    modal.classList.add("open");

    modal.setAttribute(
      "aria-hidden",
      "false"
    );

    burst();

    playMusicSoftly();

  });


document
  .getElementById("closeSurprise")
  .addEventListener("click", () => {

    modal.classList.remove("open");

    modal.setAttribute(
      "aria-hidden",
      "true"
    );

  });


/* =========================
   HEART BURST
========================= */

function burst() {

  for (let i = 0; i < 34; i++) {

    const heart =
      document.createElement("span");

    heart.textContent =
      Math.random() > 0.25
        ? "♥"
        : "♡";

    heart.className =
      "burst-heart";

    heart.style.left =
      (50 + (Math.random() * 60 - 30)) + "%";

    heart.style.top =
      (50 + (Math.random() * 30 - 15)) + "%";

    heart.style.fontSize =
      (10 + Math.random() * 22) + "px";

    modal.appendChild(heart);

    requestAnimationFrame(() => {

      heart.style.transform =
        `translate(
          ${Math.random() * 460 - 230}px,
          ${-120 - Math.random() * 320}px
        )
        rotate(
          ${Math.random() * 260 - 130}deg
        )`;

      heart.style.opacity = "0";

    });

    setTimeout(() => {

      heart.remove();

    }, 2300);

  }

}


/* =========================
   HEARTS AROUND BUTTON
========================= */

function heartsAround(target) {

  const rect =
    target.getBoundingClientRect();

  for (let i = 0; i < 10; i++) {

    const heart =
      document.createElement("span");

    heart.className =
      "click-heart";

    heart.textContent =
      Math.random() > 0.4
        ? "♡"
        : "♥";

    heart.style.left =
      (rect.left + rect.width / 2) + "px";

    heart.style.top =
      (rect.top + rect.height / 2) + "px";

    document.body.appendChild(heart);

    requestAnimationFrame(() => {

      heart.style.transform =
        `translate(
          ${Math.random() * 180 - 90}px,
          ${-60 - Math.random() * 130}px
        )
        rotate(
          ${Math.random() * 100 - 50}deg
        )`;

      heart.style.opacity = "0";

    });

    setTimeout(() => {

      heart.remove();

    }, 1200);

  }

}


/* =========================
   FLOATING HEART PARTICLES
========================= */

setInterval(() => {

  if (document.hidden) return;

  const particle =
    document.createElement("span");

  particle.className =
    "particle";

  particle.textContent =
    Math.random() > 0.35
      ? "♥"
      : "♡";

  particle.style.left =
    Math.random() * 100 + "%";

  particle.style.fontSize =
    8 + Math.random() * 12 + "px";

  particle.style.animationDuration =
    8 + Math.random() * 9 + "s";

  document
    .getElementById("particles")
    .appendChild(particle);

  setTimeout(() => {

    particle.remove();

  }, 18000);

}, 1400);


/* =========================
   MOUSE CURSOR GLOW
========================= */

const cursor =
  document.getElementById("cursorGlow");


window.addEventListener(
  "pointermove",
  event => {

    cursor.style.left =
      event.clientX + "px";

    cursor.style.top =
      event.clientY + "px";

  }
);


/* =========================
   ESC KEY
========================= */

document.addEventListener(
  "keydown",
  event => {

    if (event.key === "Escape") {

      closeLightbox();

      modal.classList.remove("open");

      closeGate();

    }

  }
);