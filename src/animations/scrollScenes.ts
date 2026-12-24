import { gsap } from "./gsap";
import { prefersReducedMotion } from "./transitions";

/**
 * Scroll-linked stacked-deck unfold choreography for the Skills section:
 * row 0 stays anchored in flow while rows 1..N start tucked underneath it
 * (negative Y offset + counter-clockwise tilt + overlap scrim) and fan out
 * smoothly to flat rest as the list enters and scrolls to the top of the viewport.
 */
export function setupSkillsStack(listRoot: HTMLElement) {
  const rows = gsap.utils.toArray<HTMLElement>("[data-skill-row]", listRoot);
  if (!rows.length) return;

  const scrims = rows.map((row) => row.querySelector<HTMLElement>("[data-skill-scrim]"));

  if (prefersReducedMotion()) {
    gsap.set(rows, { yPercent: 0, rotate: 0, clearProps: "transform,willChange" });
    scrims.forEach((scrim) => {
      if (scrim) gsap.set(scrim, { autoAlpha: 0 });
    });
    return;
  }

  // Matches the measured reference decelerating unfold curve: 1 - (1 - p)^1.5
  const unfoldEase = (p: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, p)), 1.5);

  const mm = gsap.matchMedia();

  const buildTimeline = (yScale: number, degPerRow: number, maxDeg: number) => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: listRoot,
        start: "top bottom",
        end: "top 5%",
        scrub: true,
        invalidateOnRefresh: true,
      },
    });

    rows.forEach((row, index) => {
      if (index === 0) {
        tl.fromTo(
          row,
          { boxShadow: "0 24px 60px rgba(0, 0, 0, 0.95)" },
          { boxShadow: "0 0px 0px rgba(0, 0, 0, 0)", ease: unfoldEase },
          0,
        );
        return;
      }

      const startRotate = Math.max(-maxDeg, -degPerRow * index);
      const scrim = scrims[index];

      tl.fromTo(
        row,
        {
          y: () => -(row.offsetTop - rows[0].offsetTop) * yScale,
          rotate: startRotate,
          boxShadow: "0 24px 60px rgba(0, 0, 0, 0.95)",
          transformOrigin: "50% 0%",
          force3D: true,
        },
        {
          y: 0,
          rotate: 0,
          boxShadow: "0 0px 0px rgba(0, 0, 0, 0)",
          ease: unfoldEase,
          force3D: true,
        },
        0,
      );

      if (scrim) {
        tl.fromTo(
          scrim,
          { autoAlpha: Math.min(0.85, 0.34 * index) },
          { autoAlpha: 0, ease: unfoldEase },
          0,
        );
      }
    });
  };

  mm.add("(min-width: 768px)", () => {
    buildTimeline(1, 7.0, 22);
  });

  mm.add("(max-width: 767px)", () => {
    buildTimeline(0.38, 2.8, 11);
  });

  return () => mm.revert();
}

/**
 * Scroll-linked choreography for Selected Work cards: staggered card reveal,
 * top accent rule draw, and index number illumination.
 */
export function setupProjectsScenes(root: HTMLElement) {
  if (prefersReducedMotion()) return;

  const cards = gsap.utils.toArray<HTMLElement>("[data-project-card]", root);
  if (cards.length) {
    gsap.from(cards, {
      y: 28,
      autoAlpha: 0,
      duration: 0.9,
      stagger: 0.1,
      ease: "expo.out",
      clearProps: "transform",
      scrollTrigger: { trigger: cards[0], start: "top 86%", once: true },
    });
  }

  const panels = gsap.utils.toArray<HTMLElement>("[data-project-panel]", root);
  panels.forEach((panel) => {
    const rule = panel.querySelector<HTMLElement>("[data-project-rule]");
    const num = panel.querySelector<HTMLElement>("[data-project-number]");

    if (rule) {
      gsap.fromTo(
        rule,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.05,
          ease: "expo.out",
          transformOrigin: "left center",
          scrollTrigger: { trigger: panel, start: "top 86%", once: true },
        },
      );
    }

    if (num) {
      gsap.to(num, {
        color: "#f5f3ef",
        ease: "none",
        scrollTrigger: {
          trigger: panel,
          start: "top 78%",
          end: "top 44%",
          scrub: 0.35,
        },
      });
    }
  });
}

/**
 * Draws the education timeline line downward as the section passes through the
 * viewport and lights up each milestone dot + period in sync.
 */
export function setupEducationTimeline(root: HTMLElement) {
  const line = root.querySelector<HTMLElement>("[data-education-line]");
  const rows = gsap.utils.toArray<HTMLElement>("[data-education-row]", root);

  if (prefersReducedMotion()) {
    if (line) gsap.set(line, { scaleY: 1, clearProps: "transform" });
    return;
  }

  if (line) {
    gsap.fromTo(
      line,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: "none",
        transformOrigin: "top center",
        scrollTrigger: {
          trigger: root,
          start: "top 72%",
          end: "bottom 72%",
          scrub: 0.35,
        },
      },
    );
  }

  rows.forEach((row) => {
    const dot = row.querySelector<HTMLElement>("[data-education-dot]");
    const period = row.querySelector<HTMLElement>("[data-education-period]");

    if (dot) {
      gsap.to(dot, {
        scale: 1.65,
        backgroundColor: "#f5f3ef",
        boxShadow: "0 0 12px rgba(245, 243, 239, 0.55)",
        ease: "none",
        scrollTrigger: {
          trigger: row,
          start: "top 74%",
          end: "top 58%",
          scrub: 0.3,
        },
      });
    }

    if (period) {
      gsap.to(period, {
        color: "#f5f3ef",
        ease: "none",
        scrollTrigger: {
          trigger: row,
          start: "top 74%",
          end: "top 58%",
          scrub: 0.3,
        },
      });
    }
  });
}

/**
 * Subtle curtain-reveal polish for the sticky footer as `<main>` scrolls clear.
 */
export function setupFooterReveal(root: HTMLElement) {
  const inner = root.querySelector<HTMLElement>("[data-footer-inner]");
  const wrapper = root.parentElement;
  if (!inner || !wrapper || prefersReducedMotion()) return;

  gsap.fromTo(
    inner,
    { y: 24, opacity: 0.45 },
    {
      y: 0,
      opacity: 1,
      ease: "none",
      scrollTrigger: {
        trigger: wrapper,
        start: () => `bottom-=${root.offsetHeight} bottom`,
        end: "bottom bottom",
        scrub: 0.35,
        invalidateOnRefresh: true,
      },
    },
  );
}
