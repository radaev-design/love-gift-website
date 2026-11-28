
"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const $ = (selector) => document.querySelector(selector);

  const experience = $("#experience");
  const openButton = $("#openButton");
  const revealMessage = $("#revealMessage");
  const bearScene = $("#bearScene");

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const hasGSAP = typeof window.gsap !== "undefined";

  let isOpened = false;
  let idleTimeline = null;
  let blinkTimer = null;
  let snowEngine = null;

  if (!experience || !openButton || !revealMessage || !bearScene) {
    console.error("MOMENTO: не найдены основные элементы.");
    return;
  }

  // =====================================
  // 1. SNOW PARTICLES
  // =====================================

  async function initSnow() {
    try {
      if (
        reducedMotion ||
        typeof tsParticles === "undefined" ||
        typeof loadSnowPreset !== "function"
      ) {
        return;
      }

      await loadSnowPreset(tsParticles);

      snowEngine = await tsParticles.load({
        id: "tsparticles",
        options: {
          fullScreen: {
            enable: false
          },

          fpsLimit: 35,

          particles: {
            number: {
              value: window.innerWidth < 650 ? 25 : 48
            },

            color: {
              value: ["#FFF4E5", "#EBD5B2", "#D9B77D"]
            },

            opacity: {
              value: {
                min: 0.15,
                max: 0.55
              },
              animation: {
                enable: true,
                speed: 0.35,
                minimumValue: 0.12,
                sync: false
              }
            },

            size: {
              value: {
                min: 1,
                max: 3.5
              }
            },

            move: {
              enable: true,
              direction: "bottom",
              speed: {
                min: 0.3,
                max: 1
              },
              straight: false,
              random: true
            }
          },

          preset: "snow",

          background: {
            color: {
              value: "transparent"
            }
          }
        }
      });
    } catch (error) {
      console.warn("MOMENTO: снег недоступен.", error);
    }
  }

  // =====================================
  // 2. CHARACTER EMOTIONS
  // =====================================

  function setEmotion(emotion) {
    if (!hasGSAP) return;

    const states = {
      neutral: {
        head: 0,
        brow: 0,
        mouth: 0,
        happyMouth: 0
      },

      curious: {
        head: 5,
        brow: -3,
        mouth: 0,
        happyMouth: 0
      },

      happy: {
        head: -3,
        brow: -2,
        mouth: 0,
        happyMouth: 1
      },

      excited: {
        head: 3,
        brow: -5,
        mouth: 0,
        happyMouth: 1
      }
    };

    const state = states[emotion] || states.neutral;

    gsap.to("#bearHead", {
      rotation: state.head,
      duration: 0.7,
      ease: "power2.out"
    });

    gsap.to("#bearBrows", {
      y: state.brow,
      duration: 0.5,
      ease: "power2.out"
    });

    gsap.to("#bearSmile", {
      opacity: state.mouth,
      duration: 0.35
    });

    gsap.to("#bearHappyMouth", {
      opacity: state.happyMouth,
      duration: 0.4
    });
  }

  // =====================================
  // 3. NATURAL BLINKING
  // =====================================

  function blink() {
    if (isOpened || !hasGSAP || reducedMotion) return;

    const timeline = gsap.timeline({
      onComplete: scheduleBlink
    });

    timeline
      .to(".eye-open", {
        scaleY: 0.08,
        duration: 0.09,
        transformOrigin: "center",
        ease: "power2.in"
      })
      .to(".eye-closed", {
        opacity: 1,
        duration: 0.05
      }, 0)
      .to(".eye-open", {
        scaleY: 1,
        duration: 0.12,
        ease: "power2.out"
      })
      .to(".eye-closed", {
        opacity: 0,
        duration: 0.1
      }, "-=0.1");
  }

  function scheduleBlink() {
    if (isOpened || reducedMotion) return;

    const delay = 2200 + Math.random() * 3000;

    blinkTimer = window.setTimeout(() => {
      if (isOpened) return;
      blink();
    }, delay);
  }

  // =====================================
  // 4. IDLE CHARACTER ANIMATION
  // =====================================

  function initIdleAnimation() {
    if (!hasGSAP || reducedMotion) return;

    gsap.set("#bearHead", {
      rotation: 0,
      transformOrigin: "200px 157px"
    });

    gsap.set("#bearBody", {
      scaleY: 1,
      transformOrigin: "200px 280px"
    });

    gsap.set("#bearArmLeft", {
      rotation: 0,
      transformOrigin: "145px 300px"
    });

    gsap.set("#bearArmRight", {
      rotation: 0,
      transformOrigin: "255px 300px"
    });

    gsap.set("#chestLid", {
      rotation: 0,
      transformOrigin: "200px 307px"
    });

    gsap.set("#test", {
      y: 25,
      opacity: 0,
      scale: 0.95
    });

    gsap.set(".magic-light", {
      opacity: 0,
      scale: 0.65
    });

    gsap.set("#bearHappyMouth", {
      opacity: 0
    });

    gsap.set("#bearSmile", {
      opacity: 1
    });

    gsap.set(".magic-aura", {
      opacity: 0,
      scale: 0.6
    });

    gsap.set("#boxSparkles", {
      opacity: 0
    });

    // Мягкое дыхание тела
    const breathing = gsap.timeline({
      repeat: -1,
      yoyo: true
    });

    breathing.to("#bearBody", {
      scaleY: 1.018,
      duration: 2.3,
      ease: "sine.inOut"
    });

    // Едва заметные движения головы
    const headMovement = gsap.timeline({
      repeat: -1,
      yoyo: true
    });

    headMovement.to("#bearHead", {
      rotation: 2,
      duration: 2.8,
      ease: "sine.inOut"
    });

    // Лёгкое движение корпуса
    const bodyMovement = gsap.to("#bear", {
      y: -3,
      duration: 3.6,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    // Почти незаметное движение лап
    const armsMovement = gsap.to(
      ["#bearArmLeft", "#bearArmRight"],
      {
        rotation: 1.5,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      }
    );

    idleTimeline = gsap.timeline();
    idleTimeline.add(breathing);
    idleTimeline.add(headMovement);
    idleTimeline.add(bodyMovement);
    idleTimeline.add(armsMovement);

    scheduleBlink();
  }

  // =====================================
  // 5. INTRO ANIMATION
  // =====================================

  function initIntro() {
    if (!hasGSAP || reducedMotion) return;

    gsap.fromTo(
      ".bear-scene",
      {
        opacity: 0,
        y: 32,
        scale: 0.95
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1.5,
        delay: 0.4,
        ease: "power3.out"
      }
    );

    gsap.fromTo(
      ".action-area",
      {
        opacity: 0,
        y: 18
      },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        delay: 1.1,
        ease: "power2.out"
      }
    );
  }

  // =====================================
  // 6. MAGIC EFFECTS
  // =====================================

  function createMagic() {
    if (reducedMotion) return;

    try {
      if (typeof party !== "undefined") {
        party.sparkles(bearScene);
      }
    } catch (error) {
      console.warn("MOMENTO: sparkles unavailable.", error);
    }
  }

  // =====================================
  // 7. GIFT OPENING SEQUENCE
  // =====================================

  function openGift() {
    if (isOpened) return;

    isOpened = true;

    openButton.disabled = true;
    openButton.setAttribute("aria-label", "Подарок открыт");

    experience.classList.add("is-open");

    if (blinkTimer) {
      window.clearTimeout(blinkTimer);
    }

    if (!hasGSAP || reducedMotion) {
      experience.classList.add("is-open");

      revealMessage.hidden = false;

      revealMessage.scrollIntoView({
        behavior: "auto",
        block: "nearest"
      });

      return;
    }

    // Останавливаем привычные движения
    if (idleTimeline) {
      idleTimeline.kill();
    }

    gsap.killTweensOf([
      "#bear",
      "#bearBody",
      "#bearHead",
      "#bearArmLeft",
      "#bearArmRight"
    ]);

    // Закрываем глаза и переводим взгляд к подарку
    const sequence = gsap.timeline({
      defaults: {
        ease: "power3.inOut"
      },
      onComplete: finishGift
    });

    // Сцена 1 — внимание мишки
    sequence
      .to(".action-area", {
        opacity: 0,
        y: 15,
        duration: 0.45
      }, 0)

      .to("#bearHead", {
        rotation: 7,
        y: 5,
        duration: 0.65,
        ease: "power2.out"
      }, 0.15)

      .to("#bearBrows", {
        y: -5,
        duration: 0.4
      }, 0.3)

      .to(".intro", {
        opacity: 0.72,
        y: -5,
        duration: 0.7
      }, 0)

      // Сцена 2 — мишка поднимает лапы
      .to("#bearArmLeft", {
        rotation: -12,
        x: 8,
        y: -5,
        duration: 0.6
      }, 0.65)

      .to("#bearArmRight", {
        rotation: 12,
        x: -8,
        y: -5,
        duration: 0.6
      }, 0.65)

      // Сцена 3 — золотое свечение
      .to(".magic-aura", {
        opacity: 1,
        scale: 1.15,
        duration: 1.1,
        ease: "power2.out"
      }, 1.15)

      .to(".magic-light", {
        opacity: 0.9,
        scale: 1.2,
        duration: 1.1,
        ease: "power2.out"
      }, 1.2)

      // Сцена 4 — крышка открывается
      .to("#chestLid", {
        rotation: -112,
        x: -9,
        y: -18,
        duration: 1.2,
        ease: "back.out(1.1)"
      }, 1.85)

      // Сцена 5 — свет усиливается
      .to(".magic-aura", {
        scale: 1.45,
        opacity: 1,
        duration: 1.2
      }, 2.3)

      .to(".magic-light", {
        scale: 1.55,
        opacity: 1,
        duration: 1.2
      }, 2.3)

      // Сцена 6 — тест выдвигается
      .to("#test", {
        y: -37,
        scale: 1.13,
        opacity: 1,
        duration: 1.5,
        ease: "elastic.out(1, 0.65)"
      }, 2.5)

      // Лапы мягко отпускают крышку
      .to("#bearArmLeft", {
        rotation: -5,
        x: 3,
        y: 2,
        duration: 0.8
      }, 3.15)

      .to("#bearArmRight", {
        rotation: 5,
        x: -3,
        y: 2,
        duration: 0.8
      }, 3.15)

      // Сцена 7 — праздничные искры
      .to("#boxSparkles", {
        opacity: 1,
        duration: 0.6
      }, 3.6)

      .call(createMagic, null, 3.7)

      // Сцена 8 — радость мишки
      .to("#bearHead", {
        rotation: -3,
        y: -3,
        duration: 0.7,
        ease: "back.out(1.5)"
      }, 3.8)

      .to("#bearHappyMouth", {
        opacity: 1,
        duration: 0.45
      }, 3.9)

      .to("#bearSmile", {
        opacity: 0,
        duration: 0.3
      }, 3.9)

      .to("#bearHead", {
        rotation: 0,
        duration: 0.8
      }, 4.5)

      .to("#bear", {
        y: -5,
        duration: 0.8,
        ease: "sine.inOut"
      }, 4.5)

      // Праздничное сияние
      .to(".magic-aura", {
        scale: 1.6,
        duration: 1.2,
        repeat: 1,
        yoyo: true,
        ease: "sine.inOut"
      }, 4.5)

      // Небольшая пауза перед посланием
      .to({}, {
        duration: 0.7
      });
  }

  // =====================================
  // 8. FINAL MESSAGE
  // =====================================

  function finishGift() {
    revealMessage.hidden = false;

    if (!hasGSAP || reducedMotion) {
      return;
    }

    gsap.fromTo(
      revealMessage,
      {
        opacity: 0,
        y: 35,
        scale: 0.97,
        filter: "blur(5px)"
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        filter: "blur(0px)",
        duration: 1.35,
        ease: "power3.out"
      }
    );

    gsap.fromTo(
      ".heart",
      {
        scale: 0.4,
        opacity: 0
      },
      {
        scale: 1,
        opacity: 1,
        duration: 0.8,
        delay: 0.8,
        ease: "back.out(2)"
      }
    );

    if (window.innerWidth < 650) {
      window.setTimeout(() => {
        revealMessage.scrollIntoView({
          behavior: "smooth",
          block: "nearest"
        });
      }, 350);
    }

    // Финальное праздничное конфетти
    try {
      if (typeof party !== "undefined") {
        party.confetti(bearScene, {
          count: 35,
          spread: 50
        });
      }
    } catch (error) {
      console.warn("MOMENTO: celebration unavailable.", error);
    }

    console.log("MOMENTO: сюрприз успешно открыт.");
  }

  // =====================================
  // 9. EVENTS
  // =====================================

  openButton.addEventListener("click", openGift);

  // =====================================
  // 10. START
  // =====================================

  initIntro();
  initIdleAnimation();
  initSnow();

  console.log("MOMENTO: character animation system ready.");
});
