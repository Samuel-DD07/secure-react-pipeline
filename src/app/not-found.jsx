import { archivo, mono } from "@/lib/fonts";
import "./globals.css";

// Global fallback for non-localized routes (has no [locale] layout,
// so it must render its own <html>/<body>).
//
// No theme class is set here on purpose: this route renders outside
// ThemeProvider, so hardcoding one would show a dark page to a light-mode
// visitor. globals.css carries a `prefers-color-scheme` fallback that applies
// only when neither .light nor .dark is present, which is exactly this case.
export default function GlobalNotFound() {
  return (
    <html lang="fr" className={`${archivo.variable} ${mono.variable}`}>
      <body className="bg-bg font-sans text-fg">
        <div className="container-page flex min-h-screen flex-col justify-center">
          <p aria-hidden="true" className="display-hero text-accent-text">
            404
          </p>
          <p className="mt-6 hud">Page introuvable / Page not found</p>
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/fr" className="btn-ghost mt-10 self-start">
            <span aria-hidden="true">←</span> Accueil / Home
          </a>
        </div>
      </body>
    </html>
  );
}
