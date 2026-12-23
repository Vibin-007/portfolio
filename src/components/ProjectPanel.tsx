import { ArrowUpRight, Lock } from "lucide-react";
import { GithubMark } from "@/components/BrandIcons";
import type { Project } from "@/data/projects";
import { Tilt } from "./mockups/Tilt";

interface ProjectPanelProps {
  project: Project;
}

export function ProjectPanel({ project }: ProjectPanelProps) {
  const hasLive = Boolean(project.liveUrl);
  const hasCode = Boolean(project.githubUrl);

  return (
    <div data-project-card className="perspective h-full">
      <Tilt max={3.5} className="h-full overflow-hidden rounded-2xl">
        <article
          data-project-panel
          className="group relative flex h-full flex-col rounded-2xl border border-line bg-card p-6 transition-colors duration-500 ease-[var(--ease-out-expo)] hover:border-line-strong sm:p-8"
        >
          <span
            data-project-rule
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-paper/50"
            style={{ transform: "scaleX(0)" }}
          />

          <div className="flex items-baseline justify-between gap-4">
            <span
              className="font-display text-3xl leading-[1.2] text-muted transition-colors duration-500 group-hover:text-paper"
              data-project-number
            >
              {project.index}
            </span>
            <span className="eyebrow text-right">{project.category}</span>
          </div>

          <h3 className="mt-6 font-display text-[clamp(1.6rem,2.6vw,2.2rem)] leading-[1.28] text-paper transition-transform duration-500 ease-[var(--ease-out-expo)] md:group-hover:translate-x-1.5">
            {project.title}
          </h3>

          <p className="mt-4 text-[0.95rem] leading-relaxed text-paper/70 transition-colors duration-500 group-hover:text-paper/85">
            {project.description}
          </p>

          {project.note ? (
            <p className="mt-4 border-l border-line pl-4 text-xs leading-relaxed text-muted">
              {project.note}
            </p>
          ) : null}

          <div className="mt-auto pt-7">
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span key={tech} className="tag group-hover:border-line-strong group-hover:text-paper/85">
                  {tech}
                </span>
              ))}
            </div>

            {(hasLive || hasCode || project.status) ? (
              <div className="mt-6 flex flex-wrap items-center gap-5 border-t border-line pt-5">
                {hasLive ? (
                  <a href={project.liveUrl} target="_blank" rel="noreferrer noopener" className="ulink text-sm text-paper">
                    View live
                    <ArrowUpRight size={15} strokeWidth={1.5} />
                  </a>
                ) : null}

                {hasCode ? (
                  <a href={project.githubUrl} target="_blank" rel="noreferrer noopener" className="ulink text-sm text-paper">
                    <GithubMark size={15} />
                    Source code
                  </a>
                ) : null}

                {!hasLive && !hasCode && project.status ? (
                  <span className="inline-flex items-center gap-2 rounded-full border border-line px-3.5 py-1.5 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-muted">
                    <Lock size={12} strokeWidth={1.6} />
                    {project.status}
                  </span>
                ) : null}

                {hasLive && !hasCode && project.status ? (
                  <span className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-muted">{project.status}</span>
                ) : null}
              </div>
            ) : null}
          </div>
        </article>
      </Tilt>
    </div>
  );
}
