import { useLayoutEffect, useRef } from "react";
import { gsap } from "@/animations/gsap";
import { prefersReducedMotion } from "@/animations/transitions";

interface LoaderProps {
  /** 0 â†’ 100, derived from real readiness gates (never a fake counter). */
  progress: number;
  /** When true the overlay fades its progress bar and hands off the wordmark to Hero. */
  done: boolean;
  onHandoff: (wordmarkRect: DOMRect | null) => void;
}

export function Loader({ progress, done, onHandoff }: LoaderProps) {
  const root = useRef<HTMLDivElement>(null);
  const wordmarkRef = useRef<HTMLParagraphElement>(null);
  const doneRef = useRef(false);
  const handoffRef = useRef(onHandoff);
  handoffRef.current = onHandoff;

  useLayoutEffect(() => {
    if (!done || doneRef.current) return;
    doneRef.current = true;

    const el = root.current;
    if (!el || prefersReducedMotion()) {
      handoffRef.current(null);
      return;
    }

    const footer = el.querySelector('[data-loader="footer"]');
    const tl = gsap.timeline({
      onComplete: () => {
        const rect = wordmarkRef.current?.getBoundingClientRect() ?? null;
        handoffRef.current(rect);
      },
    });

    if (footer) {
      tl.to(footer, { y: 12, autoAlpha: 0, duration: 0.35, ease: "power2.inOut" });
    } else {
      tl.to({}, { duration: 0.05 });
    }

    return () => {
      tl.kill();
    };
  }, [done]);

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[100] flex flex-col justify-between overflow-hidden bg-ink px-[var(--gutter)] py-8"
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
    >
      <div className="flex flex-1 items-center justify-center">
        <p
          ref={wordmarkRef}
          className="font-display inline-block whitespace-nowrap text-[clamp(2.6rem,10vw,8rem)] leading-[1.32] text-paper/90"
        >
          VIBIN D
        </p>
      </div>

      <div data-loader="footer" className="flex flex-col gap-4">
        <div className="flex items-end justify-between">
          <span className="eyebrow">Preparing experience</span>
          <span className="font-display text-[clamp(1.6rem,4vw,2.6rem)] leading-[1.2] text-paper tabular-nums">
            {Math.round(progress)}
            <span className="text-muted">%</span>
          </span>
        </div>
        <div className="rule relative overflow-hidden" aria-hidden="true">
          <div
            className="absolute inset-y-0 left-0 bg-paper transition-[width] duration-500 ease-out"
            style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
          />
        </div>
      </div>
    </div>
  );
}
