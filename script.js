
const experience = document.getElementById("experience");
const openButton = document.getElementById("openButton");
const revealMessage = document.getElementById("revealMessage");
const headline = document.getElementById("headline");
const subtitle = document.getElementById("subtitle");
const snowLayer = document.getElementById("snow");

let isOpened = false;

// Создание декоративного снега
function createSnow() {
  if (!snowLayer) return;

  const count = window.innerWidth < 650 ? 22 : 38;
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < count; i++) {
    const flake = document.createElement("span");

    flake.className = "snowflake";
    flake.textContent = Math.random() > 0.7 ? "✦" : "•";

    flake.style.left = `${Math.random() * 100}%`;
    flake.style.fontSize = `${4 + Math.random() * 8}px`;
    flake.style.animationDuration = `${9 + Math.random() * 15}s`;
    flake.style.animationDelay = `${Math.random() * -20}s`;
    flake.style.opacity = `${0.2 + Math.random() * 0.45}`;

    fragment.appendChild(flake);
  }

  snowLayer.replaceChildren(fragment);
}

// Открытие подарка
function openGift() {
  if (isOpened) return;

  isOpened = true;

  // Запускаем анимацию шкатулки
  experience.classList.add("is-open");

  // Изменяем текст вступления
  headline.innerHTML = 'У нас начинается<br><em>новая история</em>';

  subtitle.textContent = "И теперь я хочу поделиться с тобой самым важным.";

  // Скрываем кнопку и показываем послание
  openButton.disabled = true;

  // Показываем финальный текст после открытия шкатулки
  window.setTimeout(() => {
    revealMessage.hidden = false;

    revealMessage.scrollIntoView({
      behavior: "smooth",
      block: "nearest"
    });
  }, 1600);
}

// События
openButton.addEventListener("click", openGift);

// Запуск снега
createSnow();

// Пересоздание снега при изменении размера окна
let resizeTimeout;

window.addEventListener("resize", () => {
  window.clearTimeout(resizeTimeout);

  resizeTimeout = window.setTimeout(createSnow, 200);
});
