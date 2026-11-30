import { getTranslations } from "next-intl/server";
import { buttonClasses } from "@/components/ui/Button";
import { Link } from "@/i18n/navigation";

export default async function LocaleNotFound() {
  const t = await getTranslations("NotFound");

  return (
    <section
      aria-labelledby="not-found-heading"
      className="wrap flex min-h-[60svh] flex-col justify-center py-3xl"
    >
      <p className="font-mono num text-sm font-medium text-muted">
        {t("code")}
      </p>
      <h1
        id="not-found-heading"
        className="mt-sm max-w-[20ch] text-3xl sm:text-display-s"
      >
        {t("title")}
      </h1>
      <p className="mt-md max-w-[52ch] text-lead text-ink-2">
        {t("description")}
      </p>
      <div className="mt-xl">
        <Link href="/" className={buttonClasses({ variant: "primary" })}>
          {t("backHome")}
        </Link>
      </div>
    </section>
  );
}
