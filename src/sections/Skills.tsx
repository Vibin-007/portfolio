import type { CSSProperties } from "react";
import { skills } from "@/data/skills";
import { useReveal } from "@/hooks/useReveal";
import { SectionHeading } from "@/components/SectionHeading";
import { ToolIcon } from "@/components/ToolIcons";

export function Skills() {
  const ref = useReveal<HTMLElement>();

  return (
    <section id="skills" ref={ref} className="section overflow-x-clip border-t border-line">
      <div className="shell">
        <SectionHeading
          eyebrow="02 — Capabilities"
          lines={["TOOLS FOR TURNING", "IDEAS INTO REALITY"]}
        />

        <ul className="mt-16 md:mt-20" data-reveal="stagger">
          {skills.map((skill) => (
            <li
              key={skill.id}
              className="group relative isolate -mx-4 overflow-hidden border-t border-line px-4 transition-colors duration-500 ease-[var(--ease-out-expo)] last:border-b hover:border-paper sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 translate-y-[102%] bg-paper transition-transform duration-700 ease-[var(--ease-out-expo)] will-change-transform group-hover:translate-y-0"
              />

              <div className="grid gap-6 py-9 md:grid-cols-12 md:gap-10 md:py-12">
                <div className="md:col-span-2">
                  <span className="inline-block font-display text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.2] text-muted transition-[transform,color] duration-600 ease-[var(--ease-out-expo)] group-hover:text-ink md:group-hover:translate-x-1">
                    {skill.index}
                  </span>
                </div>

                <div className="md:col-span-6">
                  <h3 className="font-display text-[clamp(1.6rem,3vw,2.4rem)] leading-[1.3] text-paper transition-[transform,color] duration-700 ease-[var(--ease-out-expo)] group-hover:text-ink md:group-hover:translate-x-3">
                    {skill.title}
                  </h3>
                  <p className="mt-4 max-w-prose text-[0.95rem] leading-relaxed text-paper/65 transition-colors duration-500 ease-[var(--ease-out-expo)] group-hover:text-ink/75">
                    {skill.description}
                  </p>
                </div>

                <div className="md:col-span-4">
                  <p className="eyebrow mb-4 transition-colors duration-500 ease-[var(--ease-out-expo)] group-hover:text-ink/65">
                    {skill.listLabel}
                  </p>
                  <div className="grid items-center">
                    <div className="col-start-1 row-start-1 flex flex-wrap gap-2 transition-[opacity,transform] duration-450 ease-[var(--ease-out-expo)] group-hover:pointer-events-none group-hover:-translate-y-2 group-hover:opacity-0">
                      {skill.items.map((item) => (
                        <span
                          key={item}
                          className="tag group-hover:border-ink/25 group-hover:text-ink/70"
                        >
                          {item}
                        </span>
                      ))}
                    </div>

                    <div
                      className={`col-start-1 row-start-1 pointer-events-none flex flex-wrap items-center group-hover:pointer-events-auto ${
                        skill.items.length <= 3
                          ? "gap-6 md:gap-8"
                          : skill.items.length <= 5
                            ? "gap-5 md:gap-6"
                            : "gap-4 md:gap-5"
                      }`}
                    >
                      {skill.items.map((item, idx) => (
                        <span
                          key={item}
                          title={item}
                          aria-label={item}
                          style={{ "--icon-delay": `${70 + idx * 40}ms` } as CSSProperties}
                          className={`skill-icon inline-flex shrink-0 items-center justify-center text-ink/90 hover:text-ink ${
                            skill.items.length <= 2
                              ? "h-16 w-16 md:h-20 md:w-20"
                              : skill.items.length <= 3
                                ? "h-14 w-14 md:h-16 md:w-16"
                                : skill.items.length <= 5
                                  ? "h-12 w-12 md:h-14 md:w-14"
                                  : "h-10 w-10 md:h-12 md:w-12"
                          }`}
                        >
                          <ToolIcon
                            name={item}
                            className="h-full w-full transition-transform duration-300 ease-[var(--ease-out-expo)] hover:scale-110"
                          />
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
