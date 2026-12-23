import { gsap } from "./gsap";
import { prefersReducedMotion } from "./transitions";

const q = <T extends Element = HTMLElement>(root: ParentNode, selector: string) =>
  Array.from(root.querySelectorAll<T>(selector));

/** Hides animated hero elements before the preloader hands off into the hero. */
export function prepareHeroIntro(root: HTMLElement) {
  if (prefersReducedMotion()) return;
  const targets = [
    ...q(root, '[data-hero="name"]'),
    ...q(root, '[data-hero="portrait"]'),
    ...q(root, '[data-hero="headline"] .mask-line'),
    ...q(root, '[data-hero="subtitle"]'),
    ...q(root, '[data-hero="ctas"]'),
  ];
  gsap.set(targets, { autoAlpha: 0, willChange: "transform, opacity" });
}

/**
 * Plays once on preloader handoff: glides the centered wordmark into the full-width
 * top backdrop, then rises the portrait from below while framing corners slide in.
 */
export function createHeroIntro(root: HTMLElement, handoffRect: DOMRect | null = null): gsap.core.Timeline {
  const headlineLines = q(root, '[data-hero="headline"] .mask-line');
  const nameEl = root.querySelector<HTMLElement>('[data-hero="name"]');
  const subtitle = q(root, '[data-hero="subtitle"]');
  const ctas = q(root, '[data-hero="ctas"]');
  const portrait = q(root, '[data-hero="portrait"]');

  const tl = gsap.timeline();

  if (prefersReducedMotion()) {
    gsap.set([...headlineLines, ...(nameEl ? [nameEl] : []), ...subtitle, ...ctas, ...portrait], {
      clearProps: "all",
      autoAlpha: 1,
      x: 0,
      y: 0,
      scale: 1,
    });
    return tl;
  }

  if (nameEl) {
    if (handoffRect && handoffRect.width > 0) {
      const toRect = nameEl.getBoundingClientRect();
      if (toRect.width > 0) {
        const dx = handoffRect.left + handoffRect.width / 2 - (toRect.left + toRect.width / 2);
        const dy = handoffRect.top + handoffRect.height / 2 - (toRect.top + toRect.height / 2);
        const scale = handoffRect.width / toRect.width;

        tl.fromTo(
          nameEl,
          { x: dx, y: dy, scale, autoAlpha: 1, transformOrigin: "center center", force3D: true },
          {
            x: 0,
            y: 0,
            scale: 1,
            duration: 1.0,
            ease: "power3.inOut",
            force3D: true,
            clearProps: "transform,willChange",
          },
          0,
        );
      } else {
        tl.fromTo(
          nameEl,
          { y: 36, autoAlpha: 0, force3D: true },
          { y: 0, autoAlpha: 1, duration: 0.95, ease: "power3.out", force3D: true, clearProps: "transform,willChange" },
          0,
        );
      }
    } else {
      tl.fromTo(
        nameEl,
        { y: 36, autoAlpha: 0, force3D: true },
        { y: 0, autoAlpha: 1, duration: 0.95, ease: "power3.out", force3D: true, clearProps: "transform,willChange" },
        0,
      );
    }
  }

  tl.fromTo(
    portrait,
    { y: () => Math.max(window.innerHeight, root.offsetHeight) + 40, autoAlpha: 1, force3D: true },
    { y: 0, duration: 1.25, ease: "power3.out", force3D: true, clearProps: "transform,willChange" },
    0.62,
  )
    .fromTo(
      headlineLines,
      { x: -48, autoAlpha: 0, force3D: true },
      { x: 0, autoAlpha: 1, duration: 1.15, stagger: 0.1, ease: "power3.out", force3D: true, clearProps: "transform,willChange" },
      0.86,
    )
    .fromTo(
      [...subtitle, ...ctas],
      { x: 48, autoAlpha: 0, force3D: true },
      { x: 0, autoAlpha: 1, duration: 1.15, stagger: 0.12, ease: "power3.out", force3D: true, clearProps: "transform,willChange" },
      0.94,
    );

  return tl;
}

/** Scroll-linked hero choreography: fade of the foreground copy. */
export function setupHeroScroll(root: HTMLElement) {
  const content = root.querySelector<HTMLElement>('[data-hero="content"]');
  const veil = root.querySelector<HTMLElement>('[data-hero="veil"]');

  if (prefersReducedMotion()) return;

  if (content) {
    gsap.to(content, {
      yPercent: -14,
      autoAlpha: 0,
      ease: "none",
      scrollTrigger: {
        trigger: root,
        start: "top top",
        end: "bottom 30%",
        scrub: 0.4,
      },
    });
  }

  if (veil) {
    gsap.to(veil, {
      autoAlpha: 1,
      ease: "none",
      scrollTrigger: {
        trigger: root,
        start: "top top",
        end: "bottom 55%",
        scrub: 0.4,
      },
    });
  }
}
