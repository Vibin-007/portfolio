import { useLayoutEffect } from "react";
import { gsap } from "@/animations/gsap";
import { setupProjectsScenes } from "@/animations/scrollScenes";
import { projects } from "@/data/projects";
import { useReveal } from "@/hooks/useReveal";
import { SectionHeading } from "@/components/SectionHeading";
import { ProjectPanel } from "@/components/ProjectPanel";

export function Projects() {
  const ref = useReveal<HTMLElement>();

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      setupProjectsScenes(el);
    }, el);
    return () => ctx.revert();
  }, [ref]);

  return (
    <section id="work" ref={ref} className="section border-t border-line">
      <div className="shell">
        <SectionHeading
          eyebrow="03 — Selected Work"
          lines={["A SELECTION OF", "THINGS I'VE BUILT"]}
        >
          <p className="body-lg mt-8 max-w-xl" data-reveal="up">
            Academic and personal projects spanning full-stack web, mobile applications, and intelligent
            systems. Each panel links out only where a public destination genuinely exists.
          </p>
        </SectionHeading>

        <div className="mt-16 grid gap-6 md:mt-20 md:grid-cols-2 md:gap-8">
          {projects.map((project) => (
            <ProjectPanel key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
