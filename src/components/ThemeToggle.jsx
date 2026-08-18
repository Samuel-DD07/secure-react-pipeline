"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { useTranslations } from "next-intl";

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const t = useTranslations("theme");
  useEffect(() => setMounted(true), []);

  const isDark = resolvedTheme === "dark";

  // Before mount the theme is unknown, so the label stays generic rather than
  // announcing a state that may be wrong.
  const label = mounted
    ? `${t("toggle")} (${isDark ? t("light") : t("dark")})`
    : t("toggle");

  return (
    <button
      type="button"
      aria-label={label}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="grid h-11 w-11 place-items-center border border-border transition-colors hover:border-accent"
    >
      {/* A filled square in the signal colour, hollowing out in light mode -
          the same swatch metaphor the status bar uses, not a sun/moon cliche. */}
      <span
        aria-hidden="true"
        className={`h-3.5 w-3.5 border border-accent transition-colors ${
          mounted && !isDark ? "bg-transparent" : "bg-accent"
        }`}
      />
    </button>
  );
}
