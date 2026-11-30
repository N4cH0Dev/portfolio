import { getTranslations } from "next-intl/server";
import { profile } from "@/data/profile";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { MobileNav } from "./MobileNav";
import { ThemeToggle } from "./ThemeToggle";

const sections = [
  "services",
  "experience",
  "projects",
  "stack",
  "contact",
] as const;

export async function Header({ locale }: { locale: Locale }) {
  const [nav, header] = await Promise.all([
    getTranslations({ locale, namespace: "Nav" }),
    getTranslations({ locale, namespace: "Header" }),
  ]);

  const items = sections.map((id) => ({ id, label: nav(id) }));

  return (
    <header className="sticky top-0 z-(--z-sticky-nav) border-b border-rule bg-paper">
      <div className="wrap relative flex h-(--header-h) items-center justify-between gap-md">
        <Link
          href="/"
          aria-label={header("homeAriaLabel")}
          className="shrink-0 whitespace-nowrap font-display text-sm font-bold tracking-[-0.015em] text-ink transition-transform duration-(--dur-micro) active:scale-[0.98] sm:text-lg"
        >
          <span className="sm:hidden">{profile.shortName}</span>
          <span className="hidden sm:inline">{profile.name}</span>
        </Link>

        <div className="flex items-center gap-xs lg:gap-lg">
          <nav aria-label={nav("ariaLabel")} className="hidden lg:block">
            <ul className="flex items-center gap-lg">
              {items.map((item) => (
                <li key={item.id}>
                  <Link
                    href={`/#${item.id}`}
                    className="text-sm text-ink-2 transition-colors duration-(--dur-micro) hover:text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <LocaleSwitcher />
          <ThemeToggle />
          <MobileNav items={items} label={nav("ariaLabel")} />
        </div>
      </div>
    </header>
  );
}
