import { Suspense } from "react";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { getAllProjects, CATEGORIES } from "@/lib/content";
import { alternatesFor } from "@/lib/site";
import ProjectsGrid from "@/components/ProjectsGrid";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "projects" });
  return {
    title: t("title"),
    description: t("intro"),
    alternates: alternatesFor(locale, "/projets"),
  };
}

export default async function ProjectsPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "projects" });
  const projects = getAllProjects(locale);

  return (
    <div className="pb-24">
      <header className="pb-10 pt-24 sm:pt-32">
        <div className="container-page mb-6 flex items-center gap-4">
          <span className="hud-accent">01</span>
          <span aria-hidden="true" className="h-px flex-1 rule-dotted" />
          <span className="hud">{t("archiveMeta")}</span>
        </div>
        <div className="container-page">
          <h1 className="display-lg text-accent-text">{t("title")}</h1>
          <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-muted">
            {t("intro")}
          </p>
        </div>
      </header>

      {/* ProjectsGrid reads the ?category= param with useSearchParams, which
          requires a Suspense boundary for this route to stay prerendered. */}
      <div className="container-page">
        <Suspense fallback={null}>
          <ProjectsGrid projects={projects} categories={CATEGORIES} />
        </Suspense>
      </div>
    </div>
  );
}
