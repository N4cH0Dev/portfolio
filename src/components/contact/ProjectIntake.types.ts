import type { Messages } from "@/i18n/messages";
import type { Locale } from "@/i18n/routing";

export type SolutionType = "management" | "genexus" | "integrations" | "fullstack";
export type CurrentSituation = "idea" | "manual" | "existing";
export type TimelineHorizon = "immediate" | "medium" | "exploratory";
export type PreferredReplyChannel = "whatsapp" | "email";

/**
 * Decoupled intake payload contract.
 * Designed so a future v2 conversational bot or n8n webhook can produce or
 * consume the exact same payload shape without rewriting the Contact section.
 */
export type ProjectIntakePayload = {
  locale: Locale;
  solutions: SolutionType[];
  situation: CurrentSituation;
  horizon: TimelineHorizon;
  context: string;
  name: string;
  company: string;
  preferredChannel: PreferredReplyChannel;
};

export type IntakeChannel = "whatsapp" | "email" | "clipboard" | "webhook";

export type IntakeDeliveryAdapter = {
  channel: IntakeChannel;
  /** Optional hook for v2 integrations (e.g. n8n webhook / bot handoff). */
  onDispatch?: (
    payload: ProjectIntakePayload,
    formattedSummary: string,
  ) => Promise<void> | void;
};

export type IntakeCopy = Messages["Contact"]["intake"];
export type RecruiterCopy = Messages["Contact"]["recruiter"];
export type ContactCopy = Messages["Contact"];

export const SOLUTION_KEYS: readonly SolutionType[] = [
  "management",
  "genexus",
  "integrations",
  "fullstack",
];

export const SITUATION_KEYS: readonly CurrentSituation[] = [
  "idea",
  "manual",
  "existing",
];

export const HORIZON_KEYS: readonly TimelineHorizon[] = [
  "immediate",
  "medium",
  "exploratory",
];

export const MAX_CONTEXT_LENGTH = 600;
export const MAX_NAME_LENGTH = 120;
export const MAX_COMPANY_LENGTH = 120;

// Control chars excluding \n (0x0A)
const MULTILINE_CONTROL_RE = /[\u0000-\u0009\u000B\u000C\u000E-\u001F\u007F]/g;
// All ASCII control chars including CR and LF
const ALL_CONTROL_RE = /[\u0000-\u001F\u007F]/g;

/** Sanitizes multi-line text while stripping NUL and control characters. */
export function sanitizeField(value: string, maxLength = 600): string {
  return value
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .replace(MULTILINE_CONTROL_RE, "")
    .trim()
    .slice(0, maxLength);
}

/** Sanitizes single-line fields and mailto subjects to prevent CRLF/header injection. */
export function sanitizeSingleLine(value: string, maxLength = 120): string {
  return value
    .replace(/[\r\n]+/g, " ")
    .replace(ALL_CONTROL_RE, "")
    .replace(/\s{2,}/g, " ")
    .trim()
    .slice(0, maxLength);
}

export function formatIntakeSummary(
  payload: ProjectIntakePayload,
  copy: IntakeCopy,
): string {
  const { steps } = copy;
  const labels = steps.summary.labels;

  const solutionLines = payload.solutions.map(
    (key) => `- ${steps.solution.options[key].label}`,
  );
  const situationLabel = steps.scope.situations[payload.situation];
  const horizonLabel = steps.scope.horizons[payload.horizon];
  const replyLabel = steps.context.replyChannels[payload.preferredChannel];
  const cleanContext = sanitizeField(payload.context, MAX_CONTEXT_LENGTH);
  const cleanName = sanitizeSingleLine(payload.name, MAX_NAME_LENGTH);
  const cleanCompany = sanitizeSingleLine(payload.company, MAX_COMPANY_LENGTH);

  const lines = [
    steps.summary.plainHeader,
    "",
    `${labels.contact}: ${cleanName}`,
    ...(cleanCompany ? [`${labels.company}: ${cleanCompany}`] : []),
    `${labels.replyChannel}: ${replyLabel}`,
    "",
    `${labels.solutions}:`,
    ...solutionLines,
    "",
    `${labels.situation}: ${situationLabel}`,
    `${labels.horizon}: ${horizonLabel}`,
    "",
    `${labels.context}: ${cleanContext || labels.emptyContext}`,
  ];

  return lines.join("\n");
}

export function buildWhatsAppUrl(phoneDigits: string, text: string): string {
  const safeDigits = phoneDigits.replace(/\D/g, "");
  const safeText = sanitizeField(text, 2000);
  return `https://wa.me/${safeDigits}?text=${encodeURIComponent(safeText)}`;
}

export function buildMailtoUrl(
  email: string,
  subject: string,
  body: string,
): string {
  const safeEmail = sanitizeSingleLine(email, 254).replace(/[?&#\s]/g, "");
  const safeSubject = sanitizeSingleLine(subject, 160);
  const safeBody = sanitizeField(body, 1400);
  return `mailto:${safeEmail}?subject=${encodeURIComponent(safeSubject)}&body=${encodeURIComponent(safeBody)}`;
}
