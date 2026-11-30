"use client";

import {
  Check,
  Copy,
  Mail,
  MessageSquare,
  RotateCcw,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useId, useRef, useState } from "react";
import { Button, buttonClasses } from "@/components/ui/Button";
import { profile } from "@/data/profile";
import type { Locale } from "@/i18n/routing";
import { cn } from "@/lib/cn";
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  type CurrentSituation,
  formatIntakeSummary,
  HORIZON_KEYS,
  type IntakeCopy,
  type IntakeDeliveryAdapter,
  MAX_COMPANY_LENGTH,
  MAX_CONTEXT_LENGTH,
  MAX_NAME_LENGTH,
  type PreferredReplyChannel,
  type ProjectIntakePayload,
  sanitizeField,
  sanitizeSingleLine,
  SITUATION_KEYS,
  SOLUTION_KEYS,
  type SolutionType,
  type TimelineHorizon,
} from "./ProjectIntake.types";

type ProjectIntakeProps = {
  locale: Locale;
  copy: IntakeCopy;
  /** Optional v2 adapter (e.g. n8n webhook or conversational intake handoff). */
  deliveryAdapter?: IntakeDeliveryAdapter;
};

type StepIndex = 0 | 1 | 2 | 3;
const TOTAL_STEPS = 4;

const stepVariants = {
  initial: (direction: number) => ({
    x: direction >= 0 ? 18 : -18,
    opacity: 0,
  }),
  active: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction >= 0 ? -18 : 18,
    opacity: 0,
  }),
};

const fieldClass =
  "w-full rounded-control border border-edge bg-paper px-md py-sm text-base text-ink placeholder:text-muted transition-colors duration-(--dur-micro) hover:bg-paper-2 focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-[-3px] dark:bg-paper-2 dark:hover:bg-paper";

export function ProjectIntake({
  locale,
  copy,
  deliveryAdapter,
}: ProjectIntakeProps) {
  const reduce = useReducedMotion();
  const baseId = useId();
  const nameInputRef = useRef<HTMLInputElement>(null);

  const [[step, direction], setStepState] = useState<[StepIndex, number]>([
    0, 1,
  ]);
  const [solutions, setSolutions] = useState<SolutionType[]>([]);
  const [situation, setSituation] = useState<CurrentSituation | null>(null);
  const [horizon, setHorizon] = useState<TimelineHorizon | null>(null);
  const [context, setContext] = useState("");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [preferredChannel, setPreferredChannel] =
    useState<PreferredReplyChannel>("whatsapp");

  const [step1Error, setStep1Error] = useState(false);
  const [situationError, setSituationError] = useState(false);
  const [horizonError, setHorizonError] = useState(false);
  const [nameTouched, setNameTouched] = useState(false);
  const [copied, setCopied] = useState(false);

  const nameValid = sanitizeSingleLine(name, MAX_NAME_LENGTH).length > 0;
  const showNameError = nameTouched && !nameValid;

  function goToStep(next: StepIndex, dir: 1 | -1) {
    setStepState([next, dir]);
  }

  function toggleSolution(key: SolutionType) {
    setSolutions((prev) => {
      const next = prev.includes(key)
        ? prev.filter((item) => item !== key)
        : [...prev, key];
      if (next.length > 0) setStep1Error(false);
      return next;
    });
  }

  function handleNext() {
    if (step === 0) {
      if (solutions.length === 0) {
        setStep1Error(true);
        return;
      }
      goToStep(1, 1);
      return;
    }

    if (step === 1) {
      const missingSit = !situation;
      const missingHor = !horizon;
      setSituationError(missingSit);
      setHorizonError(missingHor);
      if (missingSit || missingHor) return;
      goToStep(2, 1);
      return;
    }

    if (step === 2) {
      setNameTouched(true);
      if (!nameValid) {
        nameInputRef.current?.focus();
        return;
      }
      goToStep(3, 1);
    }
  }

  function handleBack() {
    if (step === 0) return;
    goToStep((step - 1) as StepIndex, -1);
  }

  function handleReset() {
    setSolutions([]);
    setSituation(null);
    setHorizon(null);
    setContext("");
    setName("");
    setCompany("");
    setPreferredChannel("whatsapp");
    setStep1Error(false);
    setSituationError(false);
    setHorizonError(false);
    setNameTouched(false);
    setCopied(false);
    goToStep(0, -1);
  }

  const readyPayload: ProjectIntakePayload | null =
    step === 3 && situation && horizon && solutions.length > 0 && nameValid
      ? {
          locale,
          solutions,
          situation,
          horizon,
          context: sanitizeField(context, MAX_CONTEXT_LENGTH),
          name: sanitizeSingleLine(name, MAX_NAME_LENGTH),
          company: sanitizeSingleLine(company, MAX_COMPANY_LENGTH),
          preferredChannel,
        }
      : null;

  const formattedSummary = readyPayload
    ? formatIntakeSummary(readyPayload, copy)
    : "";

  const emailSubject = readyPayload
    ? copy.steps.summary.emailSubject.replace("{name}", readyPayload.name)
    : "";

  const whatsappHref = readyPayload
    ? buildWhatsAppUrl(profile.contact.whatsapp, formattedSummary)
    : "#";

  const mailtoHref = readyPayload
    ? buildMailtoUrl(profile.contact.email, emailSubject, formattedSummary)
    : "#";

  async function handleCopySummary() {
    if (!readyPayload || !formattedSummary) return;
    try {
      await navigator.clipboard.writeText(formattedSummary);
      setCopied(true);
      void deliveryAdapter?.onDispatch?.(readyPayload, formattedSummary);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Clipboard API unavailable in non-secure context; ignore silently.
    }
  }

  function handleExternalDispatch() {
    if (!readyPayload || !formattedSummary) return;
    void deliveryAdapter?.onDispatch?.(readyPayload, formattedSummary);
  }

  const progressScale = (step + 1) / TOTAL_STEPS;

  return (
    <div className="flex flex-col gap-lg">
      {/* Sober progress header */}
      <div className="flex flex-col gap-xs">
        <div className="flex items-center justify-between gap-md">
          <p className="font-mono num text-xs font-medium text-muted">
            {copy.stepCounter
              .replace("{current}", String(step + 1))
              .replace("{total}", String(TOTAL_STEPS))}
          </p>
          <span className="font-mono num text-xs text-muted">
            {Math.round(progressScale * 100)}%
          </span>
        </div>

        <div
          role="progressbar"
          aria-label={copy.progressLabel}
          aria-valuemin={1}
          aria-valuemax={TOTAL_STEPS}
          aria-valuenow={step + 1}
          className="h-1 w-full overflow-hidden rounded-pill bg-paper-3 dark:bg-paper-2"
        >
          <div
            style={{
              transform: `scaleX(${progressScale})`,
              transformOrigin: "left",
            }}
            className="h-full w-full bg-accent transition-transform duration-(--dur-short) ease-(--ease-out)"
          />
        </div>
      </div>

      {/* Direction-aware step container */}
      <div className="overflow-x-clip">
        <AnimatePresence mode="wait" initial={false} custom={direction}>
          <motion.div
            key={step}
            custom={direction}
            variants={reduce ? undefined : stepVariants}
            initial={reduce ? { opacity: 0 } : "initial"}
            animate={reduce ? { opacity: 1 } : "active"}
            exit={reduce ? { opacity: 0 } : "exit"}
            transition={{
              duration: reduce ? 0.08 : 0.2,
              ease: [0.23, 1, 0.32, 1],
            }}
          >
            {step === 0 ? (
              <fieldset className="border-0 p-0">
                <legend className="font-display text-title font-bold text-ink">
                  {copy.steps.solution.title}
                </legend>
                <p className="mt-2xs text-sm text-ink-2">
                  {copy.steps.solution.hint}
                </p>

                <div className="mt-md grid grid-cols-1 gap-sm sm:grid-cols-2">
                  {SOLUTION_KEYS.map((key) => {
                    const selected = solutions.includes(key);
                    const option = copy.steps.solution.options[key];
                    return (
                      <button
                        key={key}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => toggleSolution(key)}
                        className={cn(
                          "flex min-h-24 flex-col items-start justify-between gap-xs rounded-card border p-md text-left transition-[background-color,border-color,transform] duration-(--dur-micro) active:scale-[0.985]",
                          selected
                            ? "border-accent bg-paper-2 dark:bg-paper-2"
                            : "border-rule bg-paper hover:border-edge dark:bg-paper-2 dark:hover:border-edge",
                        )}
                      >
                        <div className="flex w-full items-start justify-between gap-sm">
                          <span className="font-display text-md font-bold text-ink">
                            {option.label}
                          </span>
                          <span
                            aria-hidden="true"
                            className={cn(
                              "mt-0.5 grid size-5 shrink-0 place-items-center rounded-control border transition-colors duration-(--dur-micro)",
                              selected
                                ? "border-accent bg-accent text-accent-ink"
                                : "border-edge bg-transparent",
                            )}
                          >
                            {selected ? (
                              <Check size={13} strokeWidth={2.5} />
                            ) : null}
                          </span>
                        </div>
                        <span className="text-sm text-ink-2">
                          {option.detail}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <p
                  role={step1Error ? "alert" : undefined}
                  className="mt-sm min-h-[1lh] text-sm text-error"
                >
                  {step1Error ? copy.steps.solution.errorRequired : ""}
                </p>
              </fieldset>
            ) : null}

            {step === 1 ? (
              <div className="flex flex-col gap-lg">
                <h3 className="text-title">{copy.steps.scope.title}</h3>

                {/* Current situation */}
                <fieldset className="border-0 p-0">
                  <legend className="text-sm font-medium text-ink">
                    {copy.steps.scope.situationLabel}
                  </legend>
                  <div
                    role="radiogroup"
                    aria-label={copy.steps.scope.situationLabel}
                    className="mt-sm grid grid-cols-1 gap-xs"
                  >
                    {SITUATION_KEYS.map((key) => {
                      const selected = situation === key;
                      return (
                        <button
                          key={key}
                          type="button"
                          role="radio"
                          aria-checked={selected}
                          onClick={() => {
                            setSituation(key);
                            setSituationError(false);
                          }}
                          className={cn(
                            "flex min-h-12 items-center justify-between gap-md rounded-control border px-md py-sm text-left text-sm transition-[background-color,border-color,transform] duration-(--dur-micro) active:scale-[0.99]",
                            selected
                              ? "border-accent bg-paper-2 font-medium text-ink dark:bg-paper-2"
                              : "border-rule bg-paper text-ink-2 hover:border-edge hover:text-ink dark:bg-paper-2",
                          )}
                        >
                          <span>{copy.steps.scope.situations[key]}</span>
                          <span
                            aria-hidden="true"
                            className={cn(
                              "grid size-4 shrink-0 place-items-center rounded-pill border",
                              selected
                                ? "border-accent bg-accent"
                                : "border-edge",
                            )}
                          >
                            {selected ? (
                              <span className="size-1.5 rounded-pill bg-accent-ink" />
                            ) : null}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  <p
                    role={situationError ? "alert" : undefined}
                    className="mt-2xs min-h-[1lh] text-xs text-error"
                  >
                    {situationError ? copy.steps.scope.situationError : ""}
                  </p>
                </fieldset>

                {/* Target horizon */}
                <fieldset className="border-0 p-0">
                  <legend className="text-sm font-medium text-ink">
                    {copy.steps.scope.horizonLabel}
                  </legend>
                  <div
                    role="radiogroup"
                    aria-label={copy.steps.scope.horizonLabel}
                    className="mt-sm grid grid-cols-1 gap-xs sm:grid-cols-3"
                  >
                    {HORIZON_KEYS.map((key) => {
                      const selected = horizon === key;
                      return (
                        <button
                          key={key}
                          type="button"
                          role="radio"
                          aria-checked={selected}
                          onClick={() => {
                            setHorizon(key);
                            setHorizonError(false);
                          }}
                          className={cn(
                            "flex min-h-12 items-center justify-center rounded-control border px-sm py-sm text-center text-sm transition-[background-color,border-color,transform] duration-(--dur-micro) active:scale-[0.98]",
                            selected
                              ? "border-accent bg-paper-2 font-medium text-ink dark:bg-paper-2"
                              : "border-rule bg-paper text-ink-2 hover:border-edge hover:text-ink dark:bg-paper-2",
                          )}
                        >
                          {copy.steps.scope.horizons[key]}
                        </button>
                      );
                    })}
                  </div>
                  <p
                    role={horizonError ? "alert" : undefined}
                    className="mt-2xs min-h-[1lh] text-xs text-error"
                  >
                    {horizonError ? copy.steps.scope.horizonError : ""}
                  </p>
                </fieldset>
              </div>
            ) : null}

            {step === 2 ? (
              <div className="flex flex-col gap-md">
                <h3 className="text-title">{copy.steps.context.title}</h3>

                <div>
                  <div className="flex items-baseline justify-between gap-sm">
                    <label
                      htmlFor={`${baseId}-context`}
                      className="text-sm font-medium text-ink"
                    >
                      {copy.steps.context.contextLabel}{" "}
                      <span className="font-normal text-muted">
                        ({copy.steps.context.contextOptional})
                      </span>
                    </label>
                    <span
                      aria-live="polite"
                      className="font-mono num text-xs text-muted"
                    >
                      {copy.steps.context.contextChars
                        .replace("{count}", String(context.length))
                        .replace("{max}", String(MAX_CONTEXT_LENGTH))}
                    </span>
                  </div>
                  <textarea
                    id={`${baseId}-context`}
                    name="context"
                    maxLength={MAX_CONTEXT_LENGTH}
                    rows={4}
                    value={context}
                    onChange={(event) => setContext(event.target.value)}
                    placeholder={copy.steps.context.contextPlaceholder}
                    className={cn(fieldClass, "mt-xs min-h-28 resize-y")}
                  />
                </div>

                <div className="grid grid-cols-1 gap-md sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor={`${baseId}-name`}
                      className="block text-sm font-medium text-ink"
                    >
                      {copy.steps.context.nameLabel}{" "}
                      <span className="font-normal text-muted">
                        ({copy.steps.context.nameRequired})
                      </span>
                    </label>
                    <input
                      ref={nameInputRef}
                      id={`${baseId}-name`}
                      name="name"
                      type="text"
                      maxLength={MAX_NAME_LENGTH}
                      autoComplete="name"
                      aria-required="true"
                      aria-invalid={showNameError || undefined}
                      aria-describedby={`${baseId}-name-error`}
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      onBlur={() => setNameTouched(true)}
                      placeholder={copy.steps.context.namePlaceholder}
                      className={cn(
                        fieldClass,
                        "mt-xs min-h-12",
                        showNameError && "border-error",
                      )}
                    />
                    <p
                      id={`${baseId}-name-error`}
                      role={showNameError ? "alert" : undefined}
                      className="mt-2xs min-h-[1lh] text-xs text-error"
                    >
                      {showNameError ? copy.steps.context.nameError : ""}
                    </p>
                  </div>

                  <div>
                    <label
                      htmlFor={`${baseId}-company`}
                      className="block text-sm font-medium text-ink"
                    >
                      {copy.steps.context.companyLabel}{" "}
                      <span className="font-normal text-muted">
                        ({copy.steps.context.companyOptional})
                      </span>
                    </label>
                    <input
                      id={`${baseId}-company`}
                      name="company"
                      type="text"
                      maxLength={MAX_COMPANY_LENGTH}
                      autoComplete="organization"
                      value={company}
                      onChange={(event) => setCompany(event.target.value)}
                      placeholder={copy.steps.context.companyPlaceholder}
                      className={cn(fieldClass, "mt-xs min-h-12")}
                    />
                    <p className="mt-2xs min-h-[1lh] text-xs text-muted" />
                  </div>
                </div>

                <fieldset className="border-0 p-0">
                  <legend className="text-sm font-medium text-ink">
                    {copy.steps.context.replyChannelLabel}
                  </legend>
                  <div
                    role="radiogroup"
                    aria-label={copy.steps.context.replyChannelLabel}
                    className="mt-xs grid max-w-[20rem] grid-cols-2 gap-xs"
                  >
                    {(["whatsapp", "email"] as const).map((channel) => {
                      const selected = preferredChannel === channel;
                      return (
                        <button
                          key={channel}
                          type="button"
                          role="radio"
                          aria-checked={selected}
                          onClick={() => setPreferredChannel(channel)}
                          className={cn(
                            "min-h-11 rounded-control border px-md text-sm font-medium transition-[background-color,border-color,transform] duration-(--dur-micro) active:scale-[0.98]",
                            selected
                              ? "border-accent bg-paper-2 text-ink dark:bg-paper-2"
                              : "border-rule bg-paper text-ink-2 hover:border-edge hover:text-ink dark:bg-paper-2",
                          )}
                        >
                          {copy.steps.context.replyChannels[channel]}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              </div>
            ) : null}

            {step === 3 && readyPayload ? (
              <div className="flex flex-col gap-lg">
                <div>
                  <h3 className="text-title">{copy.steps.summary.title}</h3>
                  <p className="mt-2xs text-sm text-ink-2">
                    {copy.steps.summary.subtitle}
                  </p>
                </div>

                {/* Structured technical brief preview */}
                <dl className="divide-y divide-rule rounded-card bg-paper-2 px-md py-xs dark:bg-paper-2">
                  <div className="grid grid-cols-1 gap-2xs py-sm sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-md">
                    <dt className="text-xs font-medium text-muted">
                      {copy.steps.summary.labels.solutions}
                    </dt>
                    <dd className="text-sm text-ink">
                      <ul className="flex flex-col gap-3xs">
                        {readyPayload.solutions.map((key) => (
                          <li key={key}>
                            {copy.steps.solution.options[key].label}
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>

                  <div className="grid grid-cols-1 gap-2xs py-sm sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-md">
                    <dt className="text-xs font-medium text-muted">
                      {copy.steps.summary.labels.situation}
                    </dt>
                    <dd className="text-sm text-ink">
                      {copy.steps.scope.situations[readyPayload.situation]}
                    </dd>
                  </div>

                  <div className="grid grid-cols-1 gap-2xs py-sm sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-md">
                    <dt className="text-xs font-medium text-muted">
                      {copy.steps.summary.labels.horizon}
                    </dt>
                    <dd className="text-sm text-ink">
                      {copy.steps.scope.horizons[readyPayload.horizon]}
                    </dd>
                  </div>

                  <div className="grid grid-cols-1 gap-2xs py-sm sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-md">
                    <dt className="text-xs font-medium text-muted">
                      {copy.steps.summary.labels.context}
                    </dt>
                    <dd className="wrap-anywhere text-sm text-ink-2">
                      {readyPayload.context ||
                        copy.steps.summary.labels.emptyContext}
                    </dd>
                  </div>

                  <div className="grid grid-cols-1 gap-2xs py-sm sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-md">
                    <dt className="text-xs font-medium text-muted">
                      {copy.steps.summary.labels.contact}
                    </dt>
                    <dd className="wrap-anywhere text-sm text-ink">
                      {readyPayload.name}
                      {readyPayload.company ? ` (${readyPayload.company})` : ""}
                      {" - "}
                      <span className="text-ink-2">
                        {
                          copy.steps.context.replyChannels[
                            readyPayload.preferredChannel
                          ]
                        }
                      </span>
                    </dd>
                  </div>
                </dl>

                {/* Real dispatch actions (zero fake submissions) */}
                <div className="flex flex-wrap items-center gap-sm">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleExternalDispatch}
                    className={buttonClasses({ variant: "primary" })}
                  >
                    <MessageSquare
                      size={16}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span>{copy.steps.summary.actions.whatsapp}</span>
                  </a>

                  <a
                    href={mailtoHref}
                    onClick={handleExternalDispatch}
                    className={buttonClasses({ variant: "secondary" })}
                  >
                    <Mail size={16} strokeWidth={1.75} aria-hidden="true" />
                    <span>{copy.steps.summary.actions.email}</span>
                  </a>

                  <Button variant="secondary" onClick={handleCopySummary}>
                    {copied ? (
                      <Check
                        size={16}
                        strokeWidth={2.25}
                        aria-hidden="true"
                        className="text-status"
                      />
                    ) : (
                      <Copy size={16} strokeWidth={1.75} aria-hidden="true" />
                    )}
                    <span>
                      {copied
                        ? copy.steps.summary.actions.copied
                        : copy.steps.summary.actions.copy}
                    </span>
                  </Button>
                </div>

                <span className="sr-only" aria-live="polite">
                  {copied ? copy.steps.summary.copyStatusAnnouncement : ""}
                </span>

                <div className="flex flex-col items-start justify-between gap-sm border-t border-rule pt-md sm:flex-row sm:items-center">
                  <p className="max-w-[52ch] text-xs text-muted">
                    {copy.steps.summary.note}
                  </p>

                  <div className="flex items-center gap-md">
                    <Button variant="ghost" onClick={handleBack}>
                      {copy.steps.summary.actions.edit}
                    </Button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex min-h-11 items-center gap-2xs whitespace-nowrap text-xs font-medium text-muted transition-colors duration-(--dur-micro) hover:text-ink"
                    >
                      <RotateCcw
                        size={14}
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <span>{copy.steps.summary.actions.reset}</span>
                    </button>
                  </div>
                </div>
              </div>
            ) : null}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Step navigation footer (Steps 1 to 3) */}
      {step < 3 ? (
        <div className="flex items-center justify-between gap-md border-t border-rule pt-md">
          {step > 0 ? (
            <Button variant="secondary" onClick={handleBack}>
              {copy.nav.back}
            </Button>
          ) : (
            <span />
          )}

          <Button variant="primary" onClick={handleNext}>
            {step === 2 ? copy.nav.review : copy.nav.next}
          </Button>
        </div>
      ) : null}
    </div>
  );
}
