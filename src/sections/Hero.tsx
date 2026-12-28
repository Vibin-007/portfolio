import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "@/animations/gsap";
import { createHeroIntro, prepareHeroIntro, setupHeroScroll } from "@/animations/heroTimeline";
import { hero } from "@/data/site";
import { scrollToTarget } from "@/lib/smoothScroll";
import { SplitText } from "@/components/SplitText";

interface HeroProps {
  intro: boolean;
  handoffRect: DOMRect | null;
}

export function Hero({ intro, handoffRect }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const nameWrapRef = useRef<HTMLDivElement>(null);
  const nameTextRef = useRef<HTMLParagraphElement>(null);
  const [nameSize, setNameSize] = useState<number | null>(null);

  const fitNameToWidth = useCallback(() => {
    const wrap = nameWrapRef.current;
    const text = nameTextRef.current;
    if (!wrap || !text) return;

    const styles = window.getComputedStyle(wrap);
    const padX = parseFloat(styles.paddingLeft) + parseFloat(styles.paddingRight);
    const available = wrap.clientWidth - padX;
    const currentWidth = text.scrollWidth;
    const currentSize = parseFloat(window.getComputedStyle(text).fontSize);

    if (available > 0 && currentWidth > 0 && currentSize > 0) {
      const fitted = Math.floor(currentSize * (available / currentWidth) * 0.985 * 10) / 10;
      if (Number.isFinite(fitted) && fitted > 12) {
        setNameSize((prev) => (prev !== null && Math.abs(prev - fitted) < 1.5 ? prev : fitted));
      }
    }
  }, []);

  useLayoutEffect(() => {
    fitNameToWidth();

    const wrap = nameWrapRef.current;
    const text = nameTextRef.current;
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(fitNameToWidth) : null;
    if (ro && wrap) ro.observe(wrap);
    if (ro && text) ro.observe(text);

    window.addEventListener("resize", fitNameToWidth);
    if ("fonts" in document) {
      document.fonts.ready.then(fitNameToWidth).catch(() => undefined);
      document.fonts.addEventListener?.("loadingdone", fitNameToWidth);
    }

    return () => {
      ro?.disconnect();
      window.removeEventListener("resize", fitNameToWidth);
      if ("fonts" in document) {
        document.fonts.removeEventListener?.("loadingdone", fitNameToWidth);
      }
    };
  }, [fitNameToWidth]);

  useLayoutEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      setupHeroScroll(el);
    }, el);
    return () => ctx.revert();
  }, []);

  useLayoutEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (!intro) {
      prepareHeroIntro(el);
      return;
    }
    const ctx = gsap.context(() => {
      createHeroIntro(el, handoffRect);
    }, el);
    return () => ctx.revert();
  }, [intro, handoffRect]);

  return (
    <section id="hero" ref={sectionRef} className="relative min-h-[100svh] w-full overflow-hidden">
      <div
        ref={nameWrapRef}
        className="pointer-events-none absolute inset-x-0 top-0 z-0 flex justify-center px-5 pt-5 sm:px-8 sm:pt-7 md:px-10 md:pt-8 lg:px-12 lg:pt-10 select-none"
      >
        <p
          ref={nameTextRef}
          data-hero="name"
          className="font-display inline-block whitespace-nowrap leading-[1.32] text-paper/90"
          style={{
            fontSize: nameSize ? `${nameSize}px` : "17vw",
          }}
        >
          {hero.name}
        </p>
      </div>

      <div
        data-hero="portrait"
        className="pointer-events-none absolute inset-0 z-10 flex items-start justify-center pt-[17svh] sm:pt-[16svh] md:pt-[14svh] lg:items-end lg:pt-0 select-none"
      >
        <div className="relative flex items-center justify-center lg:translate-y-28 xl:translate-y-36">
          <div
            className="pointer-events-none absolute inset-x-[-15%] top-[24%] bottom-0 -z-10 rounded-full bg-[radial-gradient(circle_at_50%_40%,rgba(245,243,239,0.22),rgba(245,243,239,0.07)_48%,transparent_72%)] blur-3xl"
            aria-hidden="true"
          />
          <img
            src="/images/PHOTO.webp"
            alt="Portrait of Vibin D., Full Stack Developer from Coimbatore"
            width={876}
            height={940}
            loading="eager"
            decoding="async"
            className="relative z-10 h-auto w-[108vw] sm:w-[84vw] md:w-[68vw] lg:h-[108svh] lg:w-auto xl:h-[112svh] max-h-[1180px] object-contain drop-shadow-[0_25px_50px_rgba(0,0,0,0.9)]"
            style={{
              maxWidth: "none",
              maskImage: "linear-gradient(to bottom, black 82%, rgba(0,0,0,0.85) 93%, transparent 100%)",
              WebkitMaskImage: "linear-gradient(to bottom, black 82%, rgba(0,0,0,0.85) 93%, transparent 100%)",
            }}
          />
        </div>
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[56%] bg-gradient-to-t from-ink via-ink/80 via-45% to-transparent lg:h-[26%] lg:via-ink/60 lg:via-35%"
          aria-hidden="true"
        />
      </div>

      <div
        data-hero="veil"
        className="pointer-events-none absolute inset-0 z-20 bg-ink opacity-0"
        aria-hidden="true"
      />

      <div
        data-hero="content"
        className="relative z-30 flex min-h-[100svh] w-full flex-col justify-end px-5 pt-[38svh] pb-8 sm:px-8 sm:pt-[44svh] sm:pb-10 md:px-10 md:pt-12 md:pb-9 lg:px-12 lg:pb-10"
      >
        <div className="flex w-full flex-col items-center gap-5 text-center md:flex-row md:items-end md:justify-between md:gap-8 md:text-left lg:gap-12">
          <div data-hero="headline" className="self-center text-center drop-shadow-[0_4px_20px_rgba(0,0,0,0.85)] md:max-w-[44%] md:self-start md:text-left md:drop-shadow-none">
            <SplitText as="h1" lines={hero.headlineLines} className="headline headline--hero" />
          </div>

          <div className="flex max-w-md flex-col items-center self-center text-center md:max-w-[24rem] md:items-end md:self-end md:text-right lg:max-w-[29rem] xl:max-w-[33rem]">
            <p data-hero="subtitle" className="body-lg">
              {hero.subtitle}
            </p>

            <div data-hero="ctas" className="mt-5 flex flex-wrap items-center justify-center gap-3 sm:mt-6 sm:flex-nowrap md:justify-end lg:mt-7">
              <button type="button" className="btn btn--solid whitespace-nowrap" onClick={() => scrollToTarget(hero.primaryCta.href)}>
                {hero.primaryCta.label}
                <ArrowUpRight size={15} strokeWidth={1.6} />
              </button>
              <button type="button" className="btn whitespace-nowrap" onClick={() => scrollToTarget(hero.secondaryCta.href)}>
                {hero.secondaryCta.label}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
