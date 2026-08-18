import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import ProjectCover from "./ProjectCover";

/**
 * A featured project at case-study scale: metadata rail, title at display
 * size, the description, then the screenshot filling the other half.
 *
 * This is the home page's unit of proof - three of these rather than a wall of
 * twenty-three thumbnails. The full set lives in the archive.
 */
export default function FeaturedProject({ project, index, priority = false }) {
  const t = useTranslations("home");
  const tc = useTranslations("categories");
  const year = project.date ? project.date.slice(0, 4) : null;

  return (
    <article className="group border-t border-border">
      <Link
        href={`/projets/${project.slug}`}
        className="grid items-stretch lg:grid-cols-2"
      >
        <div className="flex flex-col justify-center gap-5 py-10 pr-0 lg:py-16 lg:pr-14">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="hud-accent">
              {String(index).padStart(2, "0")}
            </span>
            <span className="hud">
              {tc(project.category)}
              {year ? ` · ${year}` : ""}
            </span>
          </div>

          <h3 className="display-lg text-[clamp(2rem,5vw,3.75rem)] text-fg transition-colors group-hover:text-accent-text">
            {project.title}
          </h3>

          <p className="max-w-[60ch] leading-relaxed text-muted">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-1.5">
            {project.tags.slice(0, 5).map((tag) => (
              <span key={tag} className="tag">
                {tag}
              </span>
            ))}
          </div>

          <span className="hud-strong mt-2 inline-flex items-center gap-2 group-hover:text-accent-text">
            {t("caseStudy")} <span aria-hidden="true">→</span>
          </span>
        </div>

        {/* Stacked on a phone the screenshot leads, so each project opens
            with the thing worth looking at; side by side it sits right. */}
        <div className="ticked order-first self-center border border-border lg:order-none lg:my-16">
          <ProjectCover
            cover={project.cover}
            title={project.title}
            tags={project.tags}
            priority={priority}
            sizes="(max-width: 1024px) 100vw, 640px"
            className="aspect-[16/10]"
          />
        </div>
      </Link>
    </article>
  );
}
