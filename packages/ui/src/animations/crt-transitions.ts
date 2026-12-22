import { gsap } from "../lib/gsap";

const FULLY_VISIBLE_CLIP = "inset(0% 0% 0% 0%)";
const HORIZONTAL_LINE_CLIP = "inset(49.5% 0% 49.5% 0%)";
export const POWERED_OFF_CLIP = "inset(49.5% 50% 49.5% 50%)";

export function createCrtPowerOnTimeline(element: HTMLElement): gsap.core.Timeline {
  return gsap
    .timeline({ onComplete: () => void gsap.set(element, { clearProps: "clipPath,filter" }) })
    .fromTo(
      element,
      { clipPath: POWERED_OFF_CLIP, filter: "brightness(2.4)" },
      { clipPath: HORIZONTAL_LINE_CLIP, duration: 0.14, ease: "power2.out" },
    )
    .to(element, { clipPath: FULLY_VISIBLE_CLIP, duration: 0.24, ease: "steps(9)" })
    .to(element, { filter: "brightness(1)", duration: 0.3, ease: "power1.out" }, "<");
}

/** The picture collapses to a bright horizontal line, then to a dot. The element is left clipped away. */
export function createCrtPowerOffTimeline(element: HTMLElement): gsap.core.Timeline {
  return gsap
    .timeline()
    .fromTo(
      element,
      { clipPath: FULLY_VISIBLE_CLIP, filter: "brightness(1)" },
      { clipPath: HORIZONTAL_LINE_CLIP, filter: "brightness(3)", duration: 0.16, ease: "power3.in" },
    )
    .to(element, { clipPath: POWERED_OFF_CLIP, duration: 0.18, ease: "power2.in" })
    .to(element, { filter: "brightness(0)", duration: 0.25, ease: "power1.out" });
}

/** The shudder and colour smear of pressing a monitor's DEGAUSS button. */
export function createDegaussTimeline(element: HTMLElement): gsap.core.Timeline {
  return gsap.timeline({ onComplete: () => void gsap.set(element, { clearProps: "transform,filter" }) }).to(element, {
    keyframes: {
      skewX: [0, 5, -4, 3, -2, 1, 0],
      scale: [1, 1.015, 0.992, 1.006, 1],
      filter: [
        "hue-rotate(0deg) saturate(1)",
        "hue-rotate(110deg) saturate(2.6)",
        "hue-rotate(-70deg) saturate(2)",
        "hue-rotate(35deg) saturate(1.4)",
        "hue-rotate(0deg) saturate(1)",
      ],
      easeEach: "sine.inOut",
    },
    duration: 0.9,
    ease: "power2.out",
  });
}

export function createHorizontalWipeTween(element: HTMLElement): gsap.core.Tween {
  return gsap.fromTo(
    element,
    { clipPath: "inset(0% 100% 0% 0%)" },
    { clipPath: FULLY_VISIBLE_CLIP, duration: 0.45, ease: "steps(12)", clearProps: "clipPath" },
  );
}
