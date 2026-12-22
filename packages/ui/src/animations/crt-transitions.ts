import { gsap } from "../lib/gsap";

const FULLY_VISIBLE_CLIP = "inset(0% 0% 0% 0%)";

export function createCrtPowerOnTimeline(element: HTMLElement): gsap.core.Timeline {
  return gsap
    .timeline({ onComplete: () => void gsap.set(element, { clearProps: "clipPath,filter" }) })
    .fromTo(
      element,
      { clipPath: "inset(49.5% 50% 49.5% 50%)", filter: "brightness(2.4)" },
      { clipPath: "inset(49.5% 0% 49.5% 0%)", duration: 0.14, ease: "power2.out" },
    )
    .to(element, { clipPath: FULLY_VISIBLE_CLIP, duration: 0.24, ease: "steps(9)" })
    .to(element, { filter: "brightness(1)", duration: 0.3, ease: "power1.out" }, "<");
}

export function createHorizontalWipeTween(element: HTMLElement): gsap.core.Tween {
  return gsap.fromTo(
    element,
    { clipPath: "inset(0% 100% 0% 0%)" },
    { clipPath: FULLY_VISIBLE_CLIP, duration: 0.45, ease: "steps(12)", clearProps: "clipPath" },
  );
}
