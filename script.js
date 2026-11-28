
const page = document.getElementById("page");
const openButton = document.getElementById("openButton");
const revealMessage = document.getElementById("revealMessage");
const snowLayer = document.getElementById("snow");

let isOpened = false;
let snowResizeTimer;

function createSnow() {
  if (!snowLayer) return;

  const count = window.innerWidth < 650 ? 22 : 38;
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < count; i++) {
    const flake = document.createElement("span");

    flake.className = "snowflake";
    flake.textContent = Math.random() > 0.75 ? "✦" : "•";
    flake.style.left = `${Math.random() * 100}%`;
    flake.style.fontSize = `${4 + Math.random() * 8}px`;
    flake.style.animationDuration = `${10 + Math.random() * 15}s`;
    flake.style.animationDelay = `${Math.random() * -20}s`;
    flake.style.opacity = `${0.2 + Math.random() * 0.45}`;

    fragment.appendChild(flake);
  }

  snowLayer.replaceChildren(fragment);
}

function openGift() {
  if (isOpened) return;

  isOpened = true;
  openButton.disabled = true;

  // Первая часть: мишка реагирует, крышка начинает открываться.
  page.classList.add("is-open");

  // Вторая часть: появляется эмоциональное сообщение.
  window.setTimeout(() => {
    revealMessage.hidden = false;

    // На небольших экранах аккуратно показываем результат.
    if (window.innerWidth < 650) {
      revealMessage.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
      });
    }
  }, 2350);
}

openButton.addEventListener("click", openGift);

createSnow();

window.addEventListener("resize", () => {
  window.clearTimeout(snowResizeTimer);
  snowResizeTimer = window.setTimeout(createSnow, 250);
});
