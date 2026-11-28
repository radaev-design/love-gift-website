
"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const experience = document.getElementById("experience");
  const openButton = document.getElementById("openButton");
  const revealMessage = document.getElementById("revealMessage");
  const snowLayer = document.getElementById("snow");

  if (!experience || !openButton || !revealMessage) {
    console.error("MOMENTO: не найдены необходимые элементы страницы.");
    return;
  }

  let isOpened = false;
  let resizeTimer;

  // Создание снега
  function createSnow() {
    if (!snowLayer) return;

    const count = window.innerWidth < 650 ? 20 : 38;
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

  // Открытие подарка
  function openGift() {
    if (isOpened) return;

    isOpened = true;
    openButton.disabled = true;
    openButton.setAttribute("aria-label", "Подарок открыт");

    // Запуск анимации мишки и шкатулки
    experience.classList.add("is-open");

    // Появление финального сообщения
    window.setTimeout(() => {
      revealMessage.hidden = false;

      // Мягкое перемещение к финальному посланию
      if (window.innerWidth < 650) {
        revealMessage.scrollIntoView({
          behavior: "smooth",
          block: "nearest"
        });
      }
    }, 2300);
  }

  // Обработчик кнопки
  openButton.addEventListener("click", openGift);

  // Дополнительная поддержка клавиатуры
  openButton.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openGift();
    }
  });

  // Запуск декоративного снега
  createSnow();

  window.addEventListener("resize", () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(createSnow, 250);
  });

  console.log("MOMENTO: сайт успешно инициализирован.");
});
