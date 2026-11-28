
"use strict";

document.addEventListener("DOMContentLoaded", async () => {
  const experience = document.getElementById("experience");
  const openButton = document.getElementById("openButton");
  const revealMessage = document.getElementById("revealMessage");
  const bearScene = document.getElementById("bearScene");
  const intro = document.getElementById("intro");

  if (!experience || !openButton || !revealMessage || !bearScene) {
    console.error("MOMENTO: required elements not found.");
    return;
  }

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  let isOpened = false;
  let masterTimeline = null;
  let bearFloat = null;

  // --------------------------------
  // 1. WINTER PARTICLES
  // --------------------------------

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

      await tsParticles.load({
        id: "tsparticles",
        options: {
          fullScreen: {
            enable: false
          },

          fpsLimit: 35,

          particles: {
            number: {
              value: window.innerWidth < 650 ? 30 : 55,
              density: {
                enable: true,
                width: 1200,
                height: 900
              }
            },

            color: {
              value: ["#FFF4E5", "#EBD5B2", "#D9B77D"]
            },

            opacity: {
              value: {
                min: 0.15,
                max: 0.65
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
                max: 4
              }
            },

            move: {
              enable: true,
              direction: "bottom",
              speed: {
                min: 0.35,
                max: 1.1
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
      console.warn("MOMENTO: snow effect unavailable.", error);
    }
  }

  // --------------------------------
  // 2. GSAP INTRO ANIMATION
  // --------------------------------

  function initAnimations() {
    if (reducedMotion || typeof gsap === "undefined") {
      return;
    }

    gsap.fromTo(
      ".bear-scene",
      {
        opacity: 0,
        y: 35,
        scale: 0.94
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1.5,
        delay: 0.45,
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
        delay: 1.15,
        ease: "power2.out"
      }
    );

    bearFloat = gsap.to(".bear-scene", {
      y: -5,
      duration: 3.2,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      delay: 1.8
    });
  }

  // --------------------------------
  // 3. CELEBRATION EFFECTS
  // --------------------------------

  function celebrate() {
    if (reducedMotion || typeof party === "undefined") {
      return;
    }

    try {
      party.sparkles(bearScene);
    } catch (error) {
      console.warn("MOMENTO: sparkle effect unavailable.", error);
    }

    try {
      party.confetti(openButton, {
        count: 45,
        spread: 55
      });
    } catch (error) {
      console.warn("MOMENTO: confetti effect unavailable.", error);
    }
  }

  // --------------------------------
  // 4. OPEN GIFT SEQUENCE
  // --------------------------------

  function openGift() {
    if (isOpened) return;

    isOpened = true;
    openButton.disabled = true;

    openButton.setAttribute(
      "aria-label",
      "Подарок открыт"
    );

    if (bearFloat) {
      bearFloat.pause();
    }

    experience.classList.add("is-open");

    celebrate();

    if (typeof gsap !== "undefined" && !reducedMotion) {
      masterTimeline = gsap.timeline({
        defaults: {
          ease: "power3.inOut"
        },

        onComplete: showMessage
      });

      masterTimeline
        .to(".action-area", {
          opacity: 0,
          y: 16,
          duration: 0.45
        }, 0)

        .to(".intro", {
          opacity: 0.65,
          y: -7,
          duration: 0.65
        }, 0)

        .to(".bear-scene", {
          scale: 1.045,
          duration: 0.8,
          ease: "power2.out"
        }, 0.1)

        .to(".bear-scene", {
          scale: 1,
          duration: 0.9,
          ease: "power2.inOut"
        }, 1.2)

        .call(() => {
          try {
            if (typeof party !== "undefined") {
              party.sparkles(bearScene);
            }
          } catch (error) {
            console.warn(error);
          }
        }, null, 1.65)

        .to({}, {
          duration: 1.15
        });
    } else {
      window.setTimeout(showMessage, 2200);
    }
  }

  // --------------------------------
  // 5. FINAL MESSAGE
  // --------------------------------

  function showMessage() {
    revealMessage.hidden = false;

    if (typeof gsap !== "undefined" && !reducedMotion) {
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
          duration: 1.25,
          ease: "power3.out"
        }
      );
    }

    if (window.innerWidth < 650) {
      window.setTimeout(() => {
        revealMessage.scrollIntoView({
          behavior: reducedMotion ? "auto" : "smooth",
          block: "nearest"
        });
      }, 250);
    }

    console.log("MOMENTO: gift successfully opened.");
  }

  // --------------------------------
  // 6. EVENTS
  // --------------------------------

  openButton.addEventListener("click", openGift);

  // --------------------------------
  // 7. INITIALIZATION
  // --------------------------------

  initAnimations();
  initSnow();

  console.log("MOMENTO: premium experience initialized.");
});
