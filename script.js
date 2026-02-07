const actionArea = document.querySelector(".actions");
const noBtn = document.querySelector("#noBtn");
const yesBtn = document.querySelector("#yesBtn");
const celebrationLayer = document.querySelector(".celebration-layer");
const card = document.querySelector(".card");
const modal = document.querySelector(".modal");
const closeModal = document.querySelector(".modal__close");

const confettiColors = ["#ff6f91", "#ffc2a6", "#c9b6ff", "#ffd2ea", "#ffffff"];

const getRelativeRect = (rect, containerRect) => ({
  left: rect.left - containerRect.left,
  top: rect.top - containerRect.top,
  width: rect.width,
  height: rect.height,
});

const rectsOverlap = (a, b) =>
  a.left < b.left + b.width &&
  a.left + a.width > b.left &&
  a.top < b.top + b.height &&
  a.top + a.height > b.top;

const moveNoButton = () => {
  const areaRect = actionArea.getBoundingClientRect();
  const noRect = noBtn.getBoundingClientRect();
  const yesRect = yesBtn.getBoundingClientRect();
  const noRelative = getRelativeRect(noRect, areaRect);
  const yesRelative = getRelativeRect(yesRect, areaRect);

  const maxX = Math.max(0, areaRect.width - noRelative.width);
  const maxY = Math.max(0, areaRect.height - noRelative.height);

  let attempt = 0;
  let nextLeft = noRelative.left;
  let nextTop = noRelative.top;

  while (attempt < 12) {
    nextLeft = Math.random() * maxX;
    nextTop = Math.random() * maxY;
    const candidate = {
      left: nextLeft,
      top: nextTop,
      width: noRelative.width,
      height: noRelative.height,
    };

    if (!rectsOverlap(candidate, yesRelative)) {
      break;
    }
    attempt += 1;
  }

  noBtn.style.left = `${nextLeft}px`;
  noBtn.style.top = `${nextTop}px`;
  noBtn.style.right = "auto";
  noBtn.style.bottom = "auto";
};

const sprinkleHearts = () => {
  for (let i = 0; i < 12; i += 1) {
    const heart = document.createElement("div");
    heart.className = "float-heart";
    heart.innerHTML =
      "<svg viewBox='0 0 24 24' width='22' height='22' fill='none'><path d='M12 21s-7.5-5.5-9.5-9.1C0.7 8.4 2 5.2 4.8 4.2c2-.7 4 .1 5.2 1.7C11.2 4.3 13.2 3.5 15.2 4.2c2.8 1 4.1 4.2 2.3 7.7C19.5 15.5 12 21 12 21z' fill='#ff6f91'/></svg>";
    heart.style.left = `${20 + Math.random() * 60}%`;
    heart.style.top = `${40 + Math.random() * 40}%`;
    heart.style.animationDelay = `${Math.random() * 0.6}s`;
    celebrationLayer.appendChild(heart);
    setTimeout(() => heart.remove(), 3200);
  }
};

const burstConfetti = () => {
  const { innerWidth, innerHeight } = window;
  for (let i = 0; i < 38; i += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti";
    const startX = innerWidth / 2 + (Math.random() * 120 - 60);
    const startY = innerHeight / 2 + (Math.random() * 60 - 30);
    piece.style.left = `${startX}px`;
    piece.style.top = `${startY}px`;
    piece.style.background = confettiColors[i % confettiColors.length];
    piece.style.setProperty("--x", `${(Math.random() - 0.5) * 240}px`);
    piece.style.setProperty("--y", `${(Math.random() - 0.5) * 320}px`);
    piece.style.animationDelay = `${Math.random() * 0.2}s`;
    celebrationLayer.appendChild(piece);
    setTimeout(() => piece.remove(), 2400);
  }
};

const triggerCelebration = () => {
  burstConfetti();
  sprinkleHearts();
  card.classList.add("is-celebrating");
  modal.classList.add("is-visible");
};

yesBtn.addEventListener("click", triggerCelebration);
closeModal.addEventListener("click", () => modal.classList.remove("is-visible"));
modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    modal.classList.remove("is-visible");
  }
});

noBtn.addEventListener("mouseenter", moveNoButton);
noBtn.addEventListener("focus", moveNoButton);
window.addEventListener("resize", moveNoButton);

moveNoButton();
