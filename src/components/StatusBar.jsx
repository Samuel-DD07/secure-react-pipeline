"use client";

import { useEffect, useState } from "react";
import { useLocale } from "next-intl";
import { usePathname } from "@/i18n/navigation";
import { useActiveSection } from "@/lib/useActiveSection";

/**
 * The fixed telemetry rail along the bottom edge: scroll position, the section
 * you are in, locale, clock.
 *
 * Entirely `aria-hidden`. Every value here is either ambient (a clock ticking
 * once a second) or already carried by a real control elsewhere - the header
 * nav announces the section, the language switch announces the locale. Exposed
 * to a screen reader this would be a live region of pure noise, so it stays
 * what it looks like: instrumentation for the eye.
 */
export default function StatusBar({ sections }) {
  const locale = useLocale();
  const pathname = usePathname();
  const active = useActiveSection();
  const [progress, setProgress] = useState(0);
  const [clock, setClock] = useState("");

  // Scroll fraction, sampled on a frame rather than on every scroll event.
  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Starts empty and fills in after mount: the server has no clock that agrees
  // with the visitor's, and a mismatch here is a hydration error.
  useEffect(() => {
    const tick = () =>
      setClock(
        new Date().toLocaleTimeString("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  // The archive and case-study routes have no sections to spy on, but they
  // are section 01 one level down - same rule the header nav follows, so the
  // two chrome layers never disagree.
  const id = active ?? (pathname.startsWith("/projets") ? "work" : null);
  const current = sections?.find((s) => s.id === id);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-x-0 bottom-0 z-40 h-9 border-t border-border bg-bg/85 backdrop-blur-md"
    >
      {/* Progress hairline, drawn on the bar's top edge. */}
      <span
        className="absolute -top-px left-0 h-px bg-accent"
        style={{ width: `${progress * 100}%` }}
      />
      <div className="container-page flex h-full items-center justify-between gap-4">
        <span className="hud">
          SCRL <span className="text-accent-text">{progress.toFixed(2)}</span>
        </span>

        <span className="hud hidden sm:inline">
          {current ? `${current.index} - ${current.label}` : "-"}
        </span>

        <span className="hud flex items-center gap-3">
          <span className="text-accent-text">{locale.toUpperCase()}</span>
          <span className="tabular-nums">{clock || "--:--:--"}</span>
        </span>
      </div>
    </div>
  );
}
