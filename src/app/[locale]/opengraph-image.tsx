import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { hasLocale } from "next-intl";
import { profile } from "@/data/profile";
import { routing } from "@/i18n/routing";
import { ogColors as c } from "@/lib/og-tokens";
import { siteHost } from "@/lib/site";
import en from "@/messages/en.json";
import es from "@/messages/es.json";

export const alt =
  "José Ignacio Díaz Romero: Analista y Desarrollador de Software / Software Analyst & Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

const messages = { es, en };

// Static instances: Satori does not support variable fonts. Same families as the site.
const rethinkBold = await readFile(
  join(process.cwd(), "src/assets/og/RethinkSans-700.woff"),
);
const plexSans = await readFile(
  join(process.cwd(), "src/assets/og/IBMPlexSans-400.woff"),
);
const plexMono = await readFile(
  join(process.cwd(), "src/assets/og/IBMPlexMono-400.woff"),
);

export default async function Image({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: requested } = await params;
  const locale = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale;
  const copy = messages[locale];

  const layers = copy.Hero.blueprint.modes.enterprise.layers;
  const tagline = copy.OpenGraph.tagline;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: c.paper,
          padding: "56px 64px",
          fontFamily: "IBM Plex Sans",
          color: c.ink,
        }}
      >
        {/* Top row: monogram + availability */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 52,
              height: 52,
              borderRadius: 10,
              background: c.accent,
              color: c.accentInk,
              fontFamily: "Rethink Sans",
              fontWeight: 700,
              fontSize: 26,
              letterSpacing: "-0.02em",
            }}
          >
            JI
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 20px",
              borderRadius: 999,
              background: c.statusBg,
              color: c.status,
              fontSize: 20,
            }}
          >
            {copy.Hero.availability}
          </div>
        </div>

        {/* Middle: name and role, beside the 3-layer architecture ledger */}
        <div style={{ display: "flex", alignItems: "stretch", width: "100%" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              flex: 1,
              paddingRight: 48,
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                fontFamily: "Rethink Sans",
                fontWeight: 700,
                fontSize: 84,
                lineHeight: 1.02,
                letterSpacing: "-0.03em",
              }}
            >
              <div style={{ display: "flex" }}>José Ignacio</div>
              <div style={{ display: "flex" }}>Díaz Romero</div>
            </div>

            <div
              style={{
                display: "flex",
                marginTop: 24,
                fontSize: 32,
                color: c.ink2,
              }}
            >
              {copy.Hero.identityRole}
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                marginTop: 28,
                fontSize: 26,
                color: c.accent,
              }}
            >
              {tagline.map((item, index) => (
                <div
                  key={item}
                  style={{ display: "flex", alignItems: "center" }}
                >
                  {index > 0 ? (
                    <div
                      style={{
                        display: "flex",
                        width: 1,
                        height: 26,
                        background: c.rule,
                        margin: "0 20px",
                      }}
                    />
                  ) : null}
                  <div style={{ display: "flex" }}>{item}</div>
                </div>
              ))}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              width: 360,
              borderLeft: `1px solid ${c.rule}`,
              paddingLeft: 40,
              justifyContent: "center",
            }}
          >
            {layers.map((layer, index) => (
              <div
                key={layer.index}
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  padding: "18px 0",
                  borderTop: index > 0 ? `1px solid ${c.rule}` : "none",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    width: 46,
                    fontFamily: "IBM Plex Mono",
                    fontSize: 20,
                    color: c.accent,
                  }}
                >
                  {layer.index}
                </div>
                <div
                  style={{
                    display: "flex",
                    flex: 1,
                    fontFamily: "Rethink Sans",
                    fontWeight: 700,
                    fontSize: 24,
                    lineHeight: 1.2,
                  }}
                >
                  {layer.title}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom row: location and domain on a hairline */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: `1px solid ${c.rule}`,
            paddingTop: 22,
            fontFamily: "IBM Plex Mono",
            fontSize: 22,
            color: c.muted,
          }}
        >
          <div style={{ display: "flex" }}>
            {`${profile.location.city}, ${profile.location.region}, ${profile.location.country}`}
          </div>
          {siteHost ? <div style={{ display: "flex" }}>{siteHost}</div> : null}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Rethink Sans", data: rethinkBold, weight: 700, style: "normal" },
        { name: "IBM Plex Sans", data: plexSans, weight: 400, style: "normal" },
        { name: "IBM Plex Mono", data: plexMono, weight: 400, style: "normal" },
      ],
    },
  );
}
