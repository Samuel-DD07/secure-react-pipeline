import Image from "next/image";
import { setRequestLocale } from "next-intl/server";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import {
  getProfile,
  getFeaturedProjects,
  getAllProjects,
} from "@/lib/content";
import { alternatesFor } from "@/lib/site";
import SectionHeading from "@/components/SectionHeading";
import FeaturedProject from "@/components/FeaturedProject";
import CopyEmail from "@/components/CopyEmail";
import Reveal from "@/components/Reveal";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  return { alternates: alternatesFor(locale, "") };
}

export default async function HomePage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const profile = getProfile(locale);
  const featured = getFeaturedProjects(locale, 3);
  const total = getAllProjects(locale).length;

  return (
    <HomeContent profile={profile} featured={featured} total={total} />
  );
}

/* useTranslations is a hook, so the rendering half lives in a sync component -
   which is also what keeps this route statically generated. */
function HomeContent({ profile, featured, total }) {
  const t = useTranslations("home");
  const tn = useTranslations("nav");
  const ta = useTranslations("about");
  const tc = useTranslations("contact");

  return (
    <>
      <Hero profile={profile} />
      <StackBand profile={profile} />

      <section id="work" data-section="work" className="scroll-mt-20">
        <SectionHeading
          index="01"
          label={tn("projects")}
          meta={t("featuredMeta", { shown: featured.length, total })}
        />
        <div className="container-page">
          {featured.map((project, i) => (
            <FeaturedProject
              key={project.slug}
              project={project}
              index={i + 1}
              priority={i === 0}
            />
          ))}
          <div className="border-t border-border py-10">
            <Link href="/projets" className="btn-ghost">
              {t("viewArchive", { count: total })}
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section id="stack" data-section="stack" className="scroll-mt-20">
        <SectionHeading
          index="02"
          label={tn("stack")}
          meta={t("stackMeta", { count: profile.skills.length })}
        />
        <div className="container-page grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {profile.skills.map((group, i) => (
            <div key={group.category} className="bg-surface p-6">
              <div className="mb-4 flex items-baseline justify-between gap-3">
                <h3 className="hud-accent">{group.category}</h3>
                <span aria-hidden="true" className="hud">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <ul className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <li key={item} className="tag">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section id="about" data-section="about" className="scroll-mt-20">
        <SectionHeading index="03" label={tn("about")} meta={t("aboutMeta")} />

        <div className="container-page">
          {/* Constrained to a readable measure (~65-75 characters). */}
          <div className="max-w-[68ch] space-y-5 border-l border-accent pl-6 text-lg leading-relaxed text-muted">
            {profile.longBio.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <Reveal className="mt-20">
            <h3 className="display-md mb-8">{ta("experienceTitle")}</h3>
            <ol className="border-t border-border">
              {profile.experience.map((exp, i) => (
                <li
                  key={i}
                  className="grid gap-4 border-b border-border py-8 lg:grid-cols-[14rem_1fr]"
                >
                  <div className="space-y-2">
                    <p className="hud">{exp.period}</p>
                    <p className="hud-accent">
                      {exp.company}
                      {exp.location ? ` · ${exp.location}` : ""}
                    </p>
                    {exp.current && (
                      <p className="inline-flex bg-accent px-2 py-1 font-mono text-[0.6875rem] font-bold uppercase tracking-hud text-accent-ink">
                        {ta("current")}
                      </p>
                    )}
                  </div>

                  <div>
                    <h4 className="display-md text-[1.375rem]">{exp.role}</h4>
                    <p className="mt-3 max-w-[68ch] leading-relaxed text-muted">
                      {exp.description}
                    </p>

                    {exp.highlight?.photos?.length > 0 && (
                      <figure className="mt-6">
                        <div className="grid grid-cols-2 gap-px bg-border sm:grid-cols-3">
                          {exp.highlight.photos.map((src, j) => (
                            <div key={j} className="relative aspect-[4/3]">
                              <Image
                                src={src}
                                alt={exp.highlight.title}
                                fill
                                sizes="(max-width: 640px) 50vw, 220px"
                                className="object-cover"
                              />
                            </div>
                          ))}
                        </div>
                        <figcaption className="hud mt-3">
                          {exp.highlight.title}
                        </figcaption>
                      </figure>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal className="mt-20">
            <h3 className="display-md mb-8">{ta("educationTitle")}</h3>
            <ol className="border-t border-border">
              {profile.education.map((ed, i) => (
                <li
                  key={i}
                  className="grid gap-2 border-b border-border py-8 lg:grid-cols-[14rem_1fr]"
                >
                  <p className="hud">{ed.period}</p>
                  <div>
                    <h4 className="display-md text-[1.375rem]">{ed.degree}</h4>
                    <p className="mt-2 text-muted">{ed.school}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <section id="contact" data-section="contact" className="scroll-mt-20">
        <SectionHeading
          index="04"
          label={tn("contact")}
          meta={t("available")}
        />
        <div className="container-page">
          <p className="max-w-[50ch] text-2xl leading-snug sm:text-3xl">
            {t("contactLead")}
          </p>

          {/* The address itself as the primary action, at display scale -
              there is exactly one thing to do in this section. */}
          <a
            href={`mailto:${profile.email}`}
            className="mt-10 block break-all font-display text-[clamp(1.5rem,5vw,3.5rem)] font-black uppercase leading-[0.95] tracking-display text-accent-text underline decoration-border decoration-2 underline-offset-[0.15em] transition-colors hover:decoration-accent"
          >
            {profile.email}
          </a>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <CopyEmail email={profile.email} />
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="btn-ghost"
            >
              LinkedIn <span aria-hidden="true">↗</span>
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="btn-ghost"
            >
              GitHub <span aria-hidden="true">↗</span>
            </a>
          </div>
          <p className="sr-only">{tc("intro")}</p>
        </div>
      </section>
    </>
  );
}

function Hero({ profile }) {
  const t = useTranslations("home");
  const [firstName, ...rest] = profile.name.split(" ");

  return (
    /* overflow-x-clip, not overflow-hidden: the portrait plate below has to be
       free to bleed up past this section's top edge, and only the horizontal
       side of it can cause a scrollbar. `clip` also leaves the other axis truly
       visible, which `hidden` would silently turn into `auto`. */
    <section
      id="intro"
      data-section="intro"
      className="relative flex min-h-[calc(100svh-4rem)] flex-col justify-between overflow-x-clip"
    >
      <div className="container-page relative pt-14">
        {/* Capped on phones: at full width this line wraps across the portrait
            and lands on the lit side of the face. Constraining the measure
            keeps it inside the scrimmed column. */}
        <p className="hud-accent max-w-[52%] sm:max-w-none">{profile.role}</p>
      </div>

      {/* The portrait is a plate pinned to the right edge that the name runs
          across, not a grid column - "DORISMOND." cannot break, so any column
          sharing the row with it gets squeezed to nothing.

          -top-16 cancels the layout's pt-16, so the plate starts at the very
          top of the viewport and bleeds up through the translucent header
          instead of beginning below it. The fixed height matters as much as the
          offset: the source is square, so a full-height plate is taller than it
          is wide, object-cover then scales by height, nothing overflows
          vertically and object-top has nothing to bite on - which is why the
          face used to sit mid-screen. A plate wider than it is tall overflows
          vertically instead, and object-top pins the head to the top edge. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 right-20 isolate h-[89svh] lg:w-[40%] w-[100%]"
      >
        {/* The shot is a studio headshot on a near-white sweep. On paper that
            backdrop simply is the page, but on the dark theme it would land as
            a bright rectangle with four hard edges. A radial mask centred on
            the face dissolves the plate in every direction instead, so what
            reaches the page is the head and nothing else - in both themes. */}
        {/* The mask has to be responsive, not one shape: the source is square
            and object-cover scales it by height, so on a narrow plate the head
            fills most of the width and on a wide one it occupies barely a
            third. A single radius either clips the head on mobile or leaves a
            slab of studio sweep beside it on desktop.
            The solid core runs to 58-60% of the radius, not 44-48%: the fade
            has to begin outside the head, not across it. Starting it earlier
            put the falloff over the cheek and jaw and dissolved the face
            itself, which is the one thing the plate is here to show. */}
        <div className="relative h-full w-full [-webkit-mask-image:radial-gradient(52%_60%_at_52%_44%,#000_60%,transparent_100%)] [mask-image:radial-gradient(52%_60%_at_52%_44%,#000_60%,transparent_100%)] lg:[-webkit-mask-image:radial-gradient(40%_62%_at_53%_43%,#000_58%,transparent_100%)] lg:[mask-image:radial-gradient(40%_62%_at_53%_43%,#000_58%,transparent_100%)]">
          <Image
            src={profile.photo}
            /* Decorative here: the h1 beside it already says the name, and a
               screen reader gains nothing from hearing it twice. */
            alt=""
            fill
            sizes="(max-width: 640px) 62vw, (max-width: 1024px) 64vw, 50vw"
            className="object-cover object-top"
            /* Per theme, like the veil: the subject is dark-toned on a bright
               sweep, so on black the face needs lifting while on paper it is
               already reading and any lift would just wash it out. */
            style={{ filter: "brightness(var(--photo-lift)) contrast(1.04)" }}
            priority
          />
          {/* The photo carries its own colour: no duotone, no grayscale, and no
              halftone - a tiled dot field in the ground colour on multiply is
              just a fourth layer of dark over the darkest thing in the frame.
              The only treatments left are the ones that let type sit across it:
              the ground veil and the two scrims. Each is kept as low as the
              contrast floor allows. */}
          <div
            className="absolute inset-0"
            style={{ background: "rgb(var(--bg) / var(--photo-veil))" }}
          />
          {/* The sweep is the brightest thing in the frame and the face is the
              darkest, so a flat veil can only trade one against the other -
              raise it enough to seat the backdrop and the face goes with it.
              This vignette is shaped like the mask instead: clear over the
              face, closing to the ground out where the backdrop is, so the
              plate can be lifted without the sweep arriving as a halo. */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(54% 58% at 53% 44%, transparent 24%, rgb(var(--bg) / calc(0.62 * var(--photo-vignette))) 58%, rgb(var(--bg) / calc(0.95 * var(--photo-vignette))) 96%)",
            }}
          />
          {/* Two scrims, both aimed at the type rather than at the photo: a
              light one on the left for the role line, and a vertical one that
              only starts below the face, where the display name crosses the
              plate. Measured: the blue "DORISMOND." over the bare studio sweep
              was 1.61:1, under the 3:1 floor for large text. Darkening the
              whole plate would have fixed that too - and put the face back
              behind a veil, which is the thing being undone here. */}
          <div className="absolute inset-0 bg-gradient-to-r from-bg from-6% via-bg/25 via-32% to-transparent to-58%" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent from-66% via-bg/60 via-84% to-bg to-98%" />
        </div>
      </div>

      <div className="container-page relative py-10">
        {/* Above the fold and holding the LCP element, so it renders visible
            rather than behind Reveal's opacity-0 + IntersectionObserver. */}
        {/* The visible split is two blocks with no space between them, which
            would make the accessible name "SamuelDorismond."; the real name is
            carried separately and the display halves are hidden from the tree. */}
        <h1 className="display-hero">
          <span className="sr-only">{profile.name}</span>
          <span aria-hidden="true" className="block">
            {firstName}
          </span>
          <span aria-hidden="true" className="block text-accent-text">
            {rest.join(" ")}.
          </span>
        </h1>
      </div>

      <div className="container-page relative border-t border-border py-5">
        <p className="max-w-[70ch] text-muted">{profile.shortBio}</p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link href="/projets" className="btn-accent">
            {t("ctaProjects")} <span aria-hidden="true">→</span>
          </Link>
          <Link href="/#contact" className="btn-ghost">
            {t("ctaContact")}
          </Link>
          <span aria-hidden="true" className="hud ml-auto hidden sm:inline">
            ↓ {t("scroll")}
          </span>
        </div>
      </div>
    </section>
  );
}

/**
 * The inverted band: every skill the profile declares, running as one
 * continuous line. It is the seam between the hero and the work, and the one
 * place the palette flips - which is what makes the sections below read as a
 * new chapter rather than more of the same page.
 */
function StackBand({ profile }) {
  const items = profile.skills.flatMap((g) => g.items);
  const half = items.map((item) => (
    <span key={item} className="flex items-center gap-6">
      <span className="font-mono text-sm font-medium uppercase tracking-hud">
        {item}
      </span>
      <span className="text-[color:rgb(var(--band-accent))]">■</span>
    </span>
  ));

  return (
    <div
      aria-hidden="true"
      className="border-y py-4"
      style={{
        background: "rgb(var(--band-bg))",
        color: "rgb(var(--band-fg))",
        borderColor: "rgb(var(--band-border))",
      }}
    >
      <div className="marquee-mask">
        <div className="marquee-track gap-6">
          {half}
          {half}
        </div>
      </div>
    </div>
  );
}
