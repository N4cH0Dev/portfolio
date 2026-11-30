import { getMessages } from "next-intl/server";
import { ContactTabs } from "@/components/contact/ContactTabs";
import { MotionReveal } from "@/components/ui/MotionReveal";
import type { Messages } from "@/i18n/messages";
import type { Locale } from "@/i18n/routing";

export async function ContactSection({ locale }: { locale: Locale }) {
  const messages = (await getMessages({ locale })) as Messages;
  const copy = messages.Contact;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-(--header-h) border-t border-rule bg-paper-2 py-(--section-gap-s)"
    >
      <div className="wrap grid grid-cols-1 gap-xl lg:grid-cols-12 lg:gap-(--gap-columns)">
        <div className="lg:col-span-4">
          <MotionReveal>
            <div className="flex flex-col gap-md">
              <h2 id="contact-heading" className="max-w-[20ch] text-section">
                {copy.heading}
              </h2>
              <p className="max-w-[44ch] text-md text-ink-2">{copy.intro}</p>
            </div>
          </MotionReveal>
        </div>

        <div className="lg:col-span-8">
          <MotionReveal delay={0.05}>
            <ContactTabs locale={locale} copy={copy} />
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
