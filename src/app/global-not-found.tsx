import type { Metadata } from "next";
import { fontVariables } from "./fonts";
import "./globals.css";
import en from "@/messages/en.json";
import es from "@/messages/es.json";

export const metadata: Metadata = {
  title: "404 | José Ignacio Díaz Romero",
};

// Last-resort 404 for URLs the proxy does not locale-prefix (for example paths with a file
// extension). The language is unknown here, so both are shown. Everything else resolves to
// the localized [locale]/not-found.tsx.
export default function GlobalNotFound() {
  const linkClass =
    "inline-flex min-h-12 items-center justify-center rounded-control bg-accent px-lg text-sm font-medium text-accent-ink transition-[background-color,transform] duration-(--dur-micro) hover:bg-accent-hover active:scale-[0.97]";

  return (
    <html lang="es" className={fontVariables}>
      <body>
        <main className="wrap flex min-h-svh flex-col justify-center gap-xl py-3xl">
          <p className="font-mono num text-sm font-medium text-muted">404</p>

          <div className="flex flex-col gap-lg sm:flex-row sm:gap-2xl">
            {[
              { lang: "es", copy: es.NotFound },
              { lang: "en", copy: en.NotFound },
            ].map(({ lang, copy }) => (
              <section
                key={lang}
                lang={lang}
                className="flex max-w-[34ch] flex-col items-start gap-md"
              >
                <h1 className="text-2xl sm:text-3xl">{copy.title}</h1>
                <p className="text-md text-ink-2">{copy.description}</p>
                <a href={`/${lang}`} className={linkClass}>
                  {copy.backHome}
                </a>
              </section>
            ))}
          </div>
        </main>
      </body>
    </html>
  );
}
