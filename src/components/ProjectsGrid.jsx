"use client";

import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import ProjectCard from "./ProjectCard";

const PARAM = "category";

export default function ProjectsGrid({ projects, categories }) {
  const t = useTranslations("projects");
  const tc = useTranslations("categories");
  const router = useRouter();
  const searchParams = useSearchParams();

  // Filter state lives in the URL, so a filtered view is shareable and the
  // back button steps through filters. An unknown or absent param means "all".
  const param = searchParams.get(PARAM);
  const active = param && categories.includes(param) ? param : "all";

  // Only show filter pills for categories that actually have projects.
  const usedCategories = useMemo(
    () => categories.filter((c) => projects.some((p) => p.category === c)),
    [categories, projects]
  );

  const filtered = useMemo(
    () =>
      active === "all"
        ? projects
        : projects.filter((p) => p.category === active),
    [projects, active]
  );

  const select = (key) => {
    const next = new URLSearchParams(searchParams);
    if (key === "all") next.delete(PARAM);
    else next.set(PARAM, key);
    const query = next.toString();
    // scroll:false keeps the viewport where it is - the filters are at the top
    // and the user is looking at them.
    router.replace(query ? `/projets?${query}` : "/projets", { scroll: false });
  };

  const filter = (key, label) => {
    const on = active === key;
    return (
      <button
        key={key}
        type="button"
        aria-pressed={on}
        onClick={() => select(key)}
        className={`border px-3 py-2 font-mono text-[0.6875rem] font-bold uppercase tracking-hud transition-colors ${
          on
            ? "border-accent bg-accent text-accent-ink"
            : "border-border text-muted hover:border-accent hover:text-accent-text"
        }`}
      >
        {label}
      </button>
    );
  };

  return (
    <div>
      <div className="flex flex-wrap items-center gap-1.5">
        {filter("all", t("all"))}
        {usedCategories.map((c) => filter(c, tc(c)))}
      </div>

      {/* Announces the new result count when the filter changes. */}
      <p aria-live="polite" className="hud mb-8 mt-5">
        {t("count", { count: filtered.length })}
      </p>

      {filtered.length === 0 ? (
        <p className="text-muted">{t("empty")}</p>
      ) : (
        <div className="grid grid-cols-1 gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, i) => (
            <ProjectCard
              key={project.slug}
              project={project}
              priority={i < 3}
              headingLevel="h2"
              index={i + 1}
            />
          ))}
        </div>
      )}
    </div>
  );
}
