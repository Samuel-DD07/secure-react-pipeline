"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { FiMenu, FiX } from "react-icons/fi";
import { useActiveSection } from "@/lib/useActiveSection";
import ThemeToggle from "./ThemeToggle";
import LanguageSwitch from "./LanguageSwitch";

/**
 * The site is one narrative page, so the nav is an index of it: numbered
 * entries pointing at sections rather than routes. `/projets` is the archive
 * behind section 01 and is reached from inside it.
 */
const NAV = [
  { id: "work", index: "01", key: "projects" },
  { id: "stack", index: "02", key: "stack" },
  { id: "about", index: "03", key: "about" },
  { id: "contact", index: "04", key: "contact" },
];

export default function Header({ year }) {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const section = useActiveSection();
  const [open, setOpen] = useState(false);
  const triggerRef = useRef(null);

  const onArchive = pathname.startsWith("/projets");

  // On the archive and case-study routes there are no sections to spy on, so
  // the work entry stays lit - those pages *are* section 01, one level down.
  const isActive = (id) => (onArchive ? id === "work" : section === id);

  const close = () => {
    setOpen(false);
    triggerRef.current?.focus();
  };

  // Escape closes the menu and returns focus to the trigger that opened it.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-bg/80 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="group flex items-baseline gap-3"
          onClick={() => setOpen(false)}
        >
          <span className="font-display text-base font-black uppercase tracking-display">
            Dorismond<span className="text-accent-text">.</span>
          </span>
          <span className="hud hidden sm:inline">Portfolio / {year}</span>
          {/* Appended rather than an aria-label, so the accessible name still
              contains the visible text (WCAG 2.5.3 Label in Name). */}
          <span className="sr-only"> - {t("home")}</span>
        </Link>

        <nav aria-label={t("sections")} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV.map((item) => {
              const active = isActive(item.id);
              return (
                <li key={item.id}>
                  <Link
                    href={`/#${item.id}`}
                    aria-current={active ? "true" : undefined}
                    className={`flex items-center gap-1.5 px-3 py-2 font-mono text-[0.6875rem] font-bold uppercase tracking-hud transition-colors ${active
                        ? "text-accent-text"
                        : "text-muted hover:text-fg"
                      }`}
                  >
                    {/* The bracket is the non-colour cue for the active item;
                        colour alone would fail WCAG 1.4.1. */}
                    <span aria-hidden="true" className={active ? "opacity-100" : "opacity-0"}>
                      [
                    </span>
                    <span>
                      {item.index}/{t(item.key)}
                    </span>
                    <span aria-hidden="true" className={active ? "opacity-100" : "opacity-0"}>
                      ]
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/#contact" className="btn-accent hidden !px-4 !py-2 md:inline-flex">
            {t("cta")}
          </Link>
          <LanguageSwitch />
          <ThemeToggle />
          <button
            ref={triggerRef}
            type="button"
            aria-label={t("menu")}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="grid h-11 w-11 place-items-center border border-border text-fg transition-colors hover:border-accent lg:hidden"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? (
              <FiX className="h-5 w-5" aria-hidden="true" />
            ) : (
              <FiMenu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label={t("sections")}
          className="border-t border-border bg-bg lg:hidden"
        >
          <ul className="container-page flex flex-col py-2">
            {NAV.map((item) => {
              const active = isActive(item.id);
              return (
                <li key={item.id}>
                  <Link
                    href={`/#${item.id}`}
                    aria-current={active ? "true" : undefined}
                    onClick={() => setOpen(false)}
                    className={`flex items-baseline gap-3 border-b border-border/60 py-4 font-mono text-sm font-bold uppercase tracking-hud ${active ? "text-accent-text" : "text-muted"
                      }`}
                  >
                    <span aria-hidden="true" className="text-[0.6875rem] opacity-60">
                      {item.index}
                    </span>
                    {t(item.key)}
                    {active && (
                      <span aria-hidden="true" className="ml-auto">
                        ←
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
