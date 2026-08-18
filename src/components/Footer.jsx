import { useTranslations } from "next-intl";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";

export default function Footer({ profile, year }) {
  const t = useTranslations("footer");

  const links = [
    { icon: MdOutlineEmail, label: "Email", href: `mailto:${profile.email}` },
    { icon: FaLinkedin, label: "LinkedIn", href: profile.linkedin },
    { icon: FaGithub, label: "GitHub", href: profile.github },
  ];

  return (
    /* pb-9 clears the fixed status bar, which would otherwise sit on top of
       the last row of the page. */
    <footer className="mt-24 border-t border-border pb-9">
      {/* The name at display scale, cropped by the viewport - the same move as
          the section headings, used once more as a sign-off. */}
      <p
        aria-hidden="true"
        className="display overflow-hidden whitespace-nowrap px-6 pt-10 text-[clamp(3rem,15vw,13rem)] leading-[0.8] text-border lg:px-10"
      >
        Dorismond<span className="text-accent/40">.</span>
      </p>

      <div className="container-page flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1.5">
          <p className="hud">
            © {year} {profile.name} - {t("rights")}
          </p>
          <p className="hud">{t("builtWith")}</p>
        </div>

        <ul className="flex items-center gap-2">
          {links.map(({ icon: Icon, label, href }) => (
            <li key={label}>
              <a
                href={href}
                target={href.startsWith("mailto") ? undefined : "_blank"}
                rel="noreferrer"
                aria-label={label}
                className="grid h-11 w-11 place-items-center border border-border text-muted transition-colors hover:border-accent hover:text-accent-text"
              >
                <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
