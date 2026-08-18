import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import ProjectCover from "./ProjectCover";

/**
 * @param headingLevel - the card title's heading level. Explicit rather than
 *   inferred, so each page keeps a gap-free heading outline: "h3" under a
 *   section h2, "h2" on the archive where the cards sit beneath the h1.
 * @param index - the card's position, rendered as the HUD ordinal. Passed in
 *   rather than derived, because a filtered grid renumbers.
 */
export default function ProjectCard({
  project,
  priority = false,
  headingLevel = "h3",
  index,
}) {
  const tc = useTranslations("categories");
  const Heading = headingLevel;

  return (
    <Link
      href={`/projets/${project.slug}`}
      // No border of its own: the archive grid draws hairlines with 1px gaps
      // over a border-coloured background, so a per-card border would double up.
      className="group flex flex-col bg-surface transition-colors hover:bg-surface-2"
    >
      <ProjectCover
        cover={project.cover}
        title={project.title}
        tags={project.tags}
        priority={priority}
      />

      <div className="flex flex-1 flex-col gap-3 border-t border-border p-5">
        <div className="flex items-center justify-between gap-3">
          <span className="hud-accent">{tc(project.category)}</span>
          {index != null && (
            <span aria-hidden="true" className="hud">
              {String(index).padStart(2, "0")}
            </span>
          )}
        </div>

        <Heading className="display-md text-[1.375rem] leading-tight transition-colors group-hover:text-accent-text">
          {project.title}
        </Heading>

        <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
          {project.tags.slice(0, 4).map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
