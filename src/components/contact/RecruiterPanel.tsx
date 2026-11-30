"use client";

import { Check, Copy, Download, Mail, MessageSquare } from "lucide-react";
import { useId, useState } from "react";
import { Button, buttonClasses } from "@/components/ui/Button";
import { StatusChip } from "@/components/ui/StatusChip";
import { profile } from "@/data/profile";
import type { Locale } from "@/i18n/routing";
import { cn } from "@/lib/cn";
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  type RecruiterCopy,
  sanitizeField,
  sanitizeSingleLine,
} from "./ProjectIntake.types";

function LinkedInIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65S8.93 17.38 9 18v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

type RoleTypeKey = keyof RecruiterCopy["fields"]["roleTypes"];

const roleTypeKeys: readonly RoleTypeKey[] = [
  "genexus",
  "fullstack",
  "analyst",
];

const fieldClass =
  "w-full rounded-control border border-edge bg-paper px-md py-sm text-base text-ink placeholder:text-muted transition-colors duration-(--dur-micro) hover:bg-paper-2 focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-[-3px] dark:bg-paper-2 dark:hover:bg-paper";

export function RecruiterPanel({
  locale,
  copy,
}: {
  locale: Locale;
  copy: RecruiterCopy;
}) {
  const baseId = useId();
  const [copiedEmail, setCopiedEmail] = useState(false);

  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [roleType, setRoleType] = useState<RoleTypeKey>("genexus");
  const [message, setMessage] = useState("");

  const altLocale: Locale = locale === "es" ? "en" : "es";

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(profile.contact.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      // Clipboard API unavailable; ignore gracefully.
    }
  }

  const roleLabel = copy.fields.roleTypes[roleType];
  const cleanName = sanitizeSingleLine(name, 100);
  const cleanCompany = sanitizeSingleLine(company, 100);
  const cleanMessage = sanitizeField(message, 500);

  const composedLines = [
    copy.plainGreeting,
    "",
    `${copy.fields.roleTypeLabel}: ${roleLabel}`,
    ...(cleanName ? [`${copy.fields.nameLabel}: ${cleanName}`] : []),
    ...(cleanCompany ? [`${copy.fields.companyLabel}: ${cleanCompany}`] : []),
    ...(cleanMessage ? ["", cleanMessage] : []),
  ].join("\n");

  const subject = copy.emailSubject
    .replace("{roleType}", roleLabel)
    .replace("{company}", cleanCompany || profile.name);

  const mailtoHref = buildMailtoUrl(
    profile.contact.email,
    subject,
    composedLines,
  );
  const whatsappHref = buildWhatsAppUrl(
    profile.contact.whatsapp,
    composedLines,
  );

  return (
    <div className="flex flex-col gap-xl">
      {/* Top 2-column snapshot + 1-click actions */}
      <div className="grid grid-cols-1 gap-xl lg:grid-cols-12">
        <div className="flex flex-col gap-md lg:col-span-6">
          <StatusChip>{copy.availability}</StatusChip>

          <h3 className="text-title">{copy.profileHeading}</h3>

          <dl className="divide-y divide-rule border-t border-b border-rule">
            <div className="py-sm">
              <dt className="text-xs font-medium text-muted">
                {copy.locationLabel}
              </dt>
              <dd className="mt-3xs text-sm text-ink">{copy.locationValue}</dd>
            </div>

            <div className="py-sm">
              <dt className="text-xs font-medium text-muted">
                {copy.certificationsLabel}
              </dt>
              <dd className="mt-3xs font-mono num text-sm text-ink">
                {copy.certificationsValue}
              </dd>
            </div>

            <div className="py-sm">
              <dt className="text-xs font-medium text-muted">
                {copy.educationLabel}
              </dt>
              <dd className="mt-3xs text-sm text-ink">{copy.educationValue}</dd>
            </div>
          </dl>
        </div>

        {/* 1-click actions */}
        <div className="flex min-w-0 flex-col gap-md rounded-card bg-paper-2 p-lg lg:col-span-6 dark:bg-paper-2">
          <p className="text-sm font-medium text-ink">{copy.actionsHeading}</p>

          <div className="flex flex-col gap-sm">
            <a
              href={profile.cv[locale]}
              download
              className={buttonClasses({
                variant: "primary",
                className: "w-full",
              })}
            >
              <Download size={16} strokeWidth={1.75} aria-hidden="true" />
              <span>{copy.downloadPrimaryCv}</span>
            </a>

            <a
              href={profile.cv[altLocale]}
              download
              className="text-center text-xs text-ink-2 underline decoration-rule underline-offset-4 transition-[color,text-decoration-color] duration-(--dur-micro) hover:text-ink hover:decoration-current"
            >
              {copy.downloadAltCv}
            </a>

            <Button
              variant="secondary"
              onClick={handleCopyEmail}
              className="mt-xs w-full"
            >
              {copiedEmail ? (
                <Check
                  size={16}
                  strokeWidth={2.25}
                  aria-hidden="true"
                  className="text-status"
                />
              ) : (
                <Copy size={16} strokeWidth={1.75} aria-hidden="true" />
              )}
              <span>{copiedEmail ? copy.emailCopied : copy.copyEmail}</span>
            </Button>

            <p className="break-all text-center font-mono text-xs text-muted">
              {profile.contact.email}
            </p>

            <span className="sr-only" aria-live="polite">
              {copiedEmail ? copy.emailCopiedAnnouncement : ""}
            </span>
          </div>

          <div className="mt-xs grid grid-cols-3 gap-xs border-t border-rule pt-md">
            <a
              href={profile.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 flex-col items-center justify-center gap-2xs rounded-control px-xs py-xs text-xs font-medium text-ink-2 transition-[background-color,color] duration-(--dur-micro) hover:bg-paper-3 hover:text-ink"
            >
              <LinkedInIcon />
              <span>{copy.linkedin}</span>
            </a>

            <a
              href={profile.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 flex-col items-center justify-center gap-2xs rounded-control px-xs py-xs text-xs font-medium text-ink-2 transition-[background-color,color] duration-(--dur-micro) hover:bg-paper-3 hover:text-ink"
            >
              <GitHubIcon />
              <span>{copy.github}</span>
            </a>

            <a
              href={buildWhatsAppUrl(
                profile.contact.whatsapp,
                copy.plainGreeting,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 flex-col items-center justify-center gap-2xs rounded-control px-xs py-xs text-xs font-medium text-ink-2 transition-[background-color,color] duration-(--dur-micro) hover:bg-paper-3 hover:text-ink"
            >
              <MessageSquare size={16} strokeWidth={1.75} aria-hidden="true" />
              <span>{copy.whatsapp}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Compact quick role inquiry composer */}
      <div className="border-t border-rule pt-lg">
        <h3 className="text-lg font-bold text-ink">
          {copy.quickContactHeading}
        </h3>
        <p className="mt-2xs text-sm text-ink-2">{copy.quickContactHint}</p>

        <div className="mt-md grid grid-cols-1 gap-md sm:grid-cols-2">
          <div>
            <label
              htmlFor={`${baseId}-rec-name`}
              className="block text-sm font-medium text-ink"
            >
              {copy.fields.nameLabel}
            </label>
            <input
              id={`${baseId}-rec-name`}
              name="recruiterName"
              type="text"
              maxLength={100}
              autoComplete="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder={copy.fields.namePlaceholder}
              className={cn(fieldClass, "mt-xs min-h-12")}
            />
          </div>

          <div>
            <label
              htmlFor={`${baseId}-rec-company`}
              className="block text-sm font-medium text-ink"
            >
              {copy.fields.companyLabel}
            </label>
            <input
              id={`${baseId}-rec-company`}
              name="recruiterCompany"
              type="text"
              maxLength={100}
              autoComplete="organization"
              value={company}
              onChange={(event) => setCompany(event.target.value)}
              placeholder={copy.fields.companyPlaceholder}
              className={cn(fieldClass, "mt-xs min-h-12")}
            />
          </div>
        </div>

        <fieldset className="mt-md border-0 p-0">
          <legend className="text-sm font-medium text-ink">
            {copy.fields.roleTypeLabel}
          </legend>
          <div
            role="radiogroup"
            aria-label={copy.fields.roleTypeLabel}
            className="mt-xs grid grid-cols-1 gap-xs sm:grid-cols-3"
          >
            {roleTypeKeys.map((key) => {
              const selected = roleType === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => setRoleType(key)}
                  className={cn(
                    "min-h-11 rounded-control border px-sm py-xs text-center text-xs font-medium transition-[background-color,border-color,transform] duration-(--dur-micro) active:scale-[0.98] sm:text-sm",
                    selected
                      ? "border-accent bg-paper-2 text-ink dark:bg-paper-2"
                      : "border-rule bg-paper text-ink-2 hover:border-edge hover:text-ink dark:bg-paper-2",
                  )}
                >
                  {copy.fields.roleTypes[key]}
                </button>
              );
            })}
          </div>
        </fieldset>

        <div className="mt-md">
          <label
            htmlFor={`${baseId}-rec-msg`}
            className="block text-sm font-medium text-ink"
          >
            {copy.fields.messageLabel}
          </label>
          <textarea
            id={`${baseId}-rec-msg`}
            name="recruiterMessage"
            rows={2}
            maxLength={500}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder={copy.fields.messagePlaceholder}
            className={cn(fieldClass, "mt-xs min-h-20 resize-y")}
          />
        </div>

        <div className="mt-md flex flex-wrap items-center gap-sm">
          <a
            href={mailtoHref}
            className={buttonClasses({ variant: "secondary" })}
          >
            <Mail size={16} strokeWidth={1.75} aria-hidden="true" />
            <span>{copy.sendEmail}</span>
          </a>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClasses({ variant: "secondary" })}
          >
            <MessageSquare size={16} strokeWidth={1.75} aria-hidden="true" />
            <span>{copy.sendWhatsapp}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
