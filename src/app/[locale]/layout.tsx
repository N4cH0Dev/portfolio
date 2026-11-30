import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import {
  getMessages,
  getTranslations,
  setRequestLocale,
} from "next-intl/server";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Providers } from "@/components/layout/Providers";
import { profile } from "@/data/profile";
import { type Locale, ogLocale, routing } from "@/i18n/routing";
import { siteUrl } from "@/lib/site";
import { fontVariables } from "../fonts";
import "../globals.css";

type LayoutParams = { params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

// Hex twins of --color-paper (light / dark) for the browser chrome; theme-color does not read CSS variables.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f7fb" },
    { media: "(prefers-color-scheme: dark)", color: "#090c11" },
  ],
};

export async function generateMetadata({
  params,
}: LayoutParams): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};

  const t = await getTranslations({ locale, namespace: "Metadata" });
  const title = t("title");
  const description = t("description");

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    applicationName: t("siteName"),
    authors: [{ name: profile.name }],
    alternates: {
      canonical: `/${locale}`,
      languages: {
        es: "/es",
        en: "/en",
        "x-default": `/${routing.defaultLocale}`,
      },
    },
    openGraph: {
      type: "website",
      siteName: t("siteName"),
      title,
      description,
      url: `/${locale}`,
      locale: ogLocale[locale],
      alternateLocale: routing.locales
        .filter((l) => l !== locale)
        .map((l) => ogLocale[l]),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutParams & { children: React.ReactNode }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  // Must run before any next-intl call so the locale is known without reading request headers.
  setRequestLocale(locale);

  // Only ship to the client the namespaces that client components read.
  const { Header: headerMessages } = await getMessages();

  return (
    <html
      lang={locale}
      data-theme="light"
      className={fontVariables}
      suppressHydrationWarning
    >
      <head>
        {/* Synchronous theme boot script in <head> prevents dark-mode flash without client <script> warnings */}
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script src="/theme-init.js" />
      </head>
      <body>
        <NextIntlClientProvider
          locale={locale}
          messages={{ Header: headerMessages }}
        >
          <Providers>
            <SkipLink locale={locale} />
            <Header locale={locale} />
            <main id="main" className="flex-1">
              {children}
            </main>
            <Footer locale={locale} />
          </Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

async function SkipLink({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "Nav" });
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:top-sm focus:left-sm focus:z-(--z-tooltip) focus:rounded-control focus:bg-accent focus:px-md focus:py-xs focus:text-sm focus:text-accent-ink"
    >
      {t("skipToContent")}
    </a>
  );
}
