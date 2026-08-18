import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Analytics } from "@vercel/analytics/react";
import { routing } from "@/i18n/routing";
import { archivo, mono } from "@/lib/fonts";
import { SITE } from "@/lib/site";
import { getProfile } from "@/lib/content";
import { ThemeProvider } from "@/components/ThemeProvider";
import TechBackground from "@/components/TechBackground";
import JsonLd from "@/components/JsonLd";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StatusBar from "@/components/StatusBar";
import "../globals.css";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }) {
  const { locale } = await params;
  return {
    metadataBase: new URL(SITE.url),
    title: {
      default: SITE.title[locale],
      template: `%s - ${SITE.name}`,
    },
    description: SITE.description[locale],
    openGraph: {
      type: "website",
      locale: locale === "fr" ? "fr_FR" : "en_US",
      url: `${SITE.url}/${locale}`,
      siteName: SITE.name,
      title: SITE.title[locale],
      description: SITE.description[locale],
    },
    twitter: {
      card: "summary_large_image",
      title: SITE.title[locale],
      description: SITE.description[locale],
    },
  };
}

// Match the browser chrome to each theme's --bg token. Lives in the viewport
// export, not metadata - Next 15 warns on `themeColor` in generateMetadata.
export function generateViewport() {
  return {
    themeColor: [
      { media: "(prefers-color-scheme: light)", color: "#F2F4F9" },
      { media: "(prefers-color-scheme: dark)", color: "#0E0E0E" },
    ],
  };
}

export default async function LocaleLayout({ children, params }) {
  const { locale } = await params;
  if (!routing.locales.includes(locale)) notFound();
  setRequestLocale(locale);

  const messages = await getMessages();
  const profile = getProfile(locale);
  const t = await getTranslations({ locale, namespace: "nav" });
  // Resolved on the server: a year computed during client render can disagree
  // with the prerendered one across a New Year boundary.
  const year = new Date().getFullYear();

  // The status bar names the section you are in, so it needs the same labels
  // the nav uses - translated here rather than duplicated in the client.
  const sections = [
    { id: "intro", index: "00", label: t("intro") },
    { id: "work", index: "01", label: t("projects") },
    { id: "stack", index: "02", label: t("stack") },
    { id: "about", index: "03", label: t("about") },
    { id: "contact", index: "04", label: t("contact") },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: SITE.url,
    jobTitle: profile.role,
    email: `mailto:${profile.email}`,
    sameAs: [profile.linkedin, profile.github],
    worksFor: { "@type": "Organization", name: "Cyber Test Systems" },
    alumniOf: "EPITA",
  };

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={`${archivo.variable} ${mono.variable}`}
    >
      <body className="min-h-screen">
        <JsonLd data={jsonLd} />
        <a href="#main" className="skip-link">
          {t("skip")}
        </a>
        <ThemeProvider>
          <TechBackground />
          <NextIntlClientProvider messages={messages}>
            <Header year={year} />
            {/* pt-16 clears the fixed header for every route. */}
            <main id="main" tabIndex={-1} className="pt-16">
              {children}
            </main>
            <Footer profile={profile} year={year} />
            <StatusBar sections={sections} />
          </NextIntlClientProvider>
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  );
}
