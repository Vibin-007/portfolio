import { useLayoutEffect, useRef } from "react";
import { gsap } from "@/animations/gsap";
import { setupFooterReveal } from "@/animations/scrollScenes";
import { navItems, identity } from "@/data/site";
import { scrollToTarget } from "@/lib/smoothScroll";

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const year = new Date().getFullYear();

  useLayoutEffect(() => {
    const el = footerRef.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      setupFooterReveal(el);
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="relative z-0 bg-[#101010] text-paper md:sticky md:bottom-0"
    >
      <div
        data-footer-inner
        className="flex w-full flex-col justify-end px-5 pt-12 pb-7 sm:px-8 md:px-10 md:pt-16 md:pb-8 lg:px-12"
      >
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="flex flex-col gap-3">
            <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2">
              {navItems.map((item) => (
                <button
                  key={item.href}
                  type="button"
                  onClick={() => scrollToTarget(item.href)}
                  className="font-mono text-[0.64rem] uppercase tracking-[0.18em] text-muted transition-colors hover:text-paper"
                >
                  {item.label}
                </button>
              ))}
            </nav>
            <p className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-muted/80">
              © {year} {identity.name.replace(".", "")}. All rights reserved.
            </p>
          </div>

          <p
            aria-hidden="true"
            className="font-display select-none whitespace-nowrap text-[clamp(3.6rem,11.5vw,10.5rem)] leading-[1.08] tracking-[-0.02em] text-paper"
          >
            VIBIN D
          </p>
        </div>
      </div>
    </footer>
  );
}
