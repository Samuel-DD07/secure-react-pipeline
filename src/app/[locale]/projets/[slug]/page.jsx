import Image from "next/image";
import { notFound } from "next/navigation";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getProject, getAllProjectSlugs } from "@/lib/content";
import { SITE, alternatesFor } from "@/lib/site";
import JsonLd from "@/components/JsonLd";

export function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { locale, slug } = await params;
  const project = getProject(slug, locale);
  if (!project) return {};
  return {
    title: project.title,
    description: project.description,
    alternates: alternatesFor(locale, `/projets/${slug}`),
    openGraph: {
      title: project.title,
      description: project.description,
      images: project.cover ? [project.cover] : undefined,
    },
  };
}

export default async function ProjectPage({ params }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const project = getProject(slug, locale);
  if (!project) notFound();

  // repo: one URL or a list (current repo first, earlier versions after).
  const repos = [project.repo]
    .flat()
    .filter(Boolean)
    .map((r) => (r.startsWith("http") ? r : `https://github.com/${r}`));

  const t = await getTranslations({ locale, namespace: "project" });
  const tc = await getTranslations({ locale, namespace: "categories" });
  const year = project.date ? project.date.slice(0, 4) : null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.description,
    author: { "@type": "Person", name: SITE.name },
    url: project.link || `${SITE.url}/${locale}/projets/${project.slug}`,
  };

  /* One shared shape for the three metadata blocks, so the case study reads as
     a spec sheet rather than four differently-styled sections. */
  const Block = ({ title, children }) => (
    <section className="grid gap-4 border-t border-border py-8 lg:grid-cols-[14rem_1fr]">
      <h2 className="hud">{title}</h2>
      <div>{children}</div>
    </section>
  );

  return (
    <article className="pb-24">
      <JsonLd data={jsonLd} />

      <header className="pb-10 pt-24 sm:pt-32">
        <div className="container-page mb-8 flex items-center gap-4">
          <Link href="/projets" className="hud-strong hover:text-accent-text">
            <span aria-hidden="true">←</span> {t("back")}
          </Link>
          <span aria-hidden="true" className="h-px flex-1 rule-dotted" />
          <span className="hud">
            {tc(project.category)}
            {year ? ` · ${year}` : ""}
          </span>
        </div>

        <div className="container-page">
          <h1 className="display-lg text-accent-text">{project.title}</h1>
        </div>
      </header>

      {project.cover && (
        <div className="container-page">
          <div className="ticked relative aspect-[16/9] border border-border">
            <Image
              src={project.cover}
              alt={project.title}
              fill
              sizes="(max-width: 1440px) 100vw, 1360px"
              className="object-cover object-top"
              priority
            />
          </div>
        </div>
      )}

      <div className="container-page mt-14">
        <Block title={t("descriptionTitle")}>
          <p className="max-w-[68ch] text-lg leading-relaxed">
            {project.description}
          </p>
        </Block>

        {project.tags.length > 0 && (
          <Block title={t("hardSkillsTitle")}>
            <ul className="flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <li key={tag} className="tag-accent">
                  {tag}
                </li>
              ))}
            </ul>
          </Block>
        )}

        {project.softSkills.length > 0 && (
          <Block title={t("softSkillsTitle")}>
            <ul className="flex flex-wrap gap-1.5">
              {project.softSkills.map((s) => (
                <li key={s} className="tag">
                  {s}
                </li>
              ))}
            </ul>
          </Block>
        )}

        {project.images.length > 0 && (
          <Block title={t("galleryTitle")}>
            <div className="grid grid-cols-1 gap-px bg-border sm:grid-cols-2">
              {project.images.map((img, i) => (
                <a
                  key={img}
                  href={img}
                  target="_blank"
                  rel="noreferrer"
                  className="group relative aspect-video overflow-hidden bg-surface"
                >
                  <Image
                    src={img}
                    alt={`${project.title} - ${i + 1}`}
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </a>
              ))}
            </div>
          </Block>
        )}

        {(project.link || repos.length > 0) && (
          <div className="flex flex-wrap gap-3 border-t border-border pt-10">
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="btn-accent"
              >
                {t("view")} <span aria-hidden="true">↗</span>
              </a>
            )}
            {repos.map((repo, i) => (
              <a
                key={repo}
                href={repo}
                target="_blank"
                rel="noreferrer"
                className="btn-ghost"
              >
                {i === 0 ? t("repo") : t("repoFirst")}{" "}
                <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
