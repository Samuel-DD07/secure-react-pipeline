"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";

export default function LanguageSwitch() {
  const locale = useLocale();
  const pathname = usePathname();
  const t = useTranslations("lang");
  const other = locale === "fr" ? "en" : "fr";

  // A real <Link> rather than a router.replace() button: switching language is
  // navigation, so it should carry an href (middle-click, open-in-new-tab,
  // hover preview) and be announced as a link.
  return (
    <Link
      href={pathname}
      locale={other}
      hrefLang={other}
      aria-label={t("switch")}
      className="grid h-11 min-w-11 place-items-center border border-border px-2 font-mono text-[0.6875rem] font-bold uppercase tracking-hud text-muted transition-colors hover:border-accent hover:text-accent-text"
    >
      <span lang={other} translate="no">
        {other}
      </span>
    </Link>
  );
}
