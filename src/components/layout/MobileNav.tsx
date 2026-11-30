"use client";

import { Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { Link } from "@/i18n/navigation";

type Item = { id: string; label: string };

/** Navigation links behind a disclosure, shown below 60rem. */
export function MobileNav({ items, label }: { items: Item[]; label: string }) {
  const t = useTranslations("Header");
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? t("menuClose") : t("menuOpen")}
        onClick={() => setOpen((value) => !value)}
        className="grid size-11 place-items-center rounded-control text-ink-2 transition-[color,transform] duration-(--dur-micro) hover:text-ink active:scale-[0.97]"
      >
        {open ? (
          <X aria-hidden size={22} strokeWidth={1.75} />
        ) : (
          <Menu aria-hidden size={22} strokeWidth={1.75} />
        )}
      </button>

      {/* Anchored under the sticky bar. Origin is the top edge, so it reads as dropping from the header. */}
      <nav
        id="mobile-nav"
        aria-label={label}
        data-open={open}
        inert={!open}
        className="invisible absolute inset-x-0 top-full origin-top -translate-y-1 border-b border-rule bg-paper-2 opacity-0 transition-[opacity,transform,visibility] duration-(--dur-short) data-[open=true]:visible data-[open=true]:translate-y-0 data-[open=true]:opacity-100"
      >
        <ul className="wrap flex flex-col py-xs">
          {items.map((item) => (
            <li key={item.id} className="border-b border-rule last:border-b-0">
              <Link
                href={`/#${item.id}`}
                onClick={() => setOpen(false)}
                className="flex min-h-12 items-center text-md text-ink"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
