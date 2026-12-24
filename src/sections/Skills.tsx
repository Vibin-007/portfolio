import { useLayoutEffect, useRef } from "react";
import { gsap } from "@/animations/gsap";
import { setupSkillsStack } from "@/animations/scrollScenes";
import { skills } from "@/data/skills";
import { useReveal } from "@/hooks/useReveal";
import { SectionHeading } from "@/components/SectionHeading";
import { ToolIcon } from "@/components/ToolIcons";

export function Skills() {
  const sectionRef = useReveal<HTMLElement>();
  const listRef = useRef<HTMLUListElement>(null);

  useLayoutEffect(() => {
    const listEl = listRef.current;
    if (!listEl) return;

    let cleanupMatchMedia: (() => void) | undefined;
    const ctx = gsap.context(() => {
      cleanupMatchMedia = setupSkillsStack(listEl);
    }, listEl);

    return () => {
      cleanupMatchMedia?.();
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative overflow-x-clip border-t border-line bg-ink pt-20 pb-24 md:pt-28 md:pb-32"
    >
      <div className="shell">
        <SectionHeading
          eyebrow="02 — Capabilities"
          lines={["TOOLS FOR TURNING", "IDEAS INTO REALITY"]}
        />
      </div>

      <ul
        ref={listRef}
        className="relative mt-16 md:mt-20 lg:mt-24"
        aria-label="Skills and capabilities"
      >
        {skills.map((skill, index) => (
          <li
            key={skill.id}
            data-skill-row
            style={{ zIndex: skills.length - index }}
            className="group relative border-t border-paper/16 bg-[#131313] will-change-transform last:border-b last:border-b-paper/16"
          >
            {index > 0 ? (
              <div
                data-skill-scrim
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-20 h-28 bg-gradient-to-b from-black/85 via-black/40 to-transparent"
              />
            ) : null}

            <div className="shell relative z-10 grid grid-cols-1 items-start gap-y-6 py-8 md:grid-cols-[5.5rem_minmax(0,1.2fr)_minmax(0,1.55fr)_minmax(240px,310px)] md:items-center md:gap-x-8 md:py-10 lg:gap-x-10">
              {/* Col 1: Big bold index */}
              <div>
                <span className="inline-block font-display text-[clamp(2rem,3.3vw,3rem)] leading-[1.15] tracking-[-0.02em] text-muted tabular-nums">
                  {skill.index}
                </span>
              </div>

              {/* Col 2: Skill title */}
              <div>
                <h3 className="font-display text-[clamp(1.5rem,2.4vw,2.35rem)] leading-[1.32] tracking-[-0.02em] text-paper">
                  {skill.title}
                </h3>
              </div>

              {/* Col 3: Description */}
              <div>
                <p className="max-w-[44ch] text-[0.9rem] leading-[1.8] text-paper/75 md:text-[0.95rem]">
                  {skill.description}
                </p>
              </div>

              {/* Col 4 (rightmost): Tool icons replacing image card */}
              <div className="md:flex md:justify-end">
                <div
                  className={`flex flex-wrap items-center md:justify-end ${
                    skill.items.length <= 3
                      ? "gap-5 md:gap-6"
                      : skill.items.length <= 5
                        ? "gap-4 md:gap-5"
                        : "gap-3.5 md:gap-4"
                  }`}
                >
                  {skill.items.map((item) => (
                    <span
                      key={item}
                      title={item}
                      aria-label={item}
                      className={`inline-flex shrink-0 items-center justify-center text-paper/80 transition-[color,transform] duration-300 ease-[var(--ease-out-expo)] hover:scale-110 hover:text-paper ${
                        skill.items.length <= 2
                          ? "h-12 w-12 md:h-14 md:w-14"
                          : skill.items.length <= 3
                            ? "h-11 w-11 md:h-12 md:w-12"
                            : skill.items.length <= 5
                              ? "h-9 w-9 md:h-10 md:w-10"
                              : "h-8 w-8 md:h-9 md:w-9"
                      }`}
                    >
                      <ToolIcon name={item} className="h-full w-full" />
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
