import { useLanguage } from "@/contexts/LanguageContext";
import {
  CONTACT_EMAIL,
  getInTouchEN,
  getInTouchRU,
  type ContactChannel,
  type GetInTouchContent,
} from "@/content/contact";
import CopyableEmail from "./CopyableEmail";

const PILL =
  "inline-flex items-center justify-center min-h-[56px] px-6 sm:px-7 rounded-full font-semibold text-[17px] sm:text-lg transition-colors";
const FIRST = `${PILL} bg-foreground text-background hover:bg-primary`;
const SECOND = `${PILL} text-foreground shadow-[inset_0_0_0_1.5px_hsl(var(--foreground))] hover:bg-foreground hover:text-background`;

/** The wide version: the invitation on one side, the two channels on the other. */
const Band = ({ c }: { c: GetInTouchContent }) => {
  const look = (channel: ContactChannel) => (c.channels[0] === channel ? FIRST : SECOND);
  const channels: Record<ContactChannel, JSX.Element> = {
    email: (
      <CopyableEmail
        key="email"
        address={CONTACT_EMAIL}
        copyLabel={c.copyLabel}
        copiedLabel={c.copiedLabel}
        copyFailedLabel={c.copyFailedLabel}
        linkClassName={look("email")}
      />
    ),
    telegram: (
      <a
        key="telegram"
        href={c.telegramUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={look("telegram")}
      >
        {c.telegramAction}
      </a>
    ),
  };

  return (
    <div
      data-testid="get-in-touch"
      className="wrap band grid md:grid-cols-[1.35fr_1fr] gap-x-[clamp(32px,5vw,72px)] gap-y-8 items-center"
    >
      <div className="max-w-[620px]">
        <h2 className="heading-section">{c.heading}</h2>
        <p className="text-[19px] leading-relaxed text-on-rose mt-4">{c.invitation}</p>
        <p className="text-base leading-relaxed text-on-rose mt-4">{c.replyTime}</p>
      </div>
      <div className="flex flex-col items-start gap-3.5">
        {c.channels.map((channel) => channels[channel])}
        <p className="text-base leading-relaxed text-on-rose max-w-[42ch]">{c.telegramHint}</p>
      </div>
    </div>
  );
};

/**
 * The invitation to write, which is what stands where the calendar used to.
 *
 * Used on each service page and in the homepage #contact section — one
 * component, so the two cannot drift. With `BOOKING_ENABLED` on it drops to a
 * secondary line beneath the picker (`compact`), because then it is the
 * alternative rather than the way in.
 *
 * ## Two looks
 *
 * On the service pages the contact links are links, styled as links, under
 * the prose they belong to. On the homepage and the About page (`band`) the
 * same two channels are pills, because the whole section is the invitation and
 * Genia chose that design in December 2026. Either way there is no form: a
 * pill opens the reader's own mail or Telegram.
 *
 * ## Channel order
 *
 * Email first in English, Telegram first in Russian — read from
 * `content.channels` rather than branched on here, so the ordering lives with
 * the copy it belongs to and shows up in the DOM rather than only in the
 * styling. A reader using a screen reader gets the same order as everyone
 * else.
 */
const GetInTouch = ({
  compact = false,
  variant = "card",
}: { compact?: boolean; variant?: "card" | "band" } = {}) => {
  const { language } = useLanguage();
  const c = language === "ru" ? getInTouchRU : getInTouchEN;

  if (variant === "band") return <Band c={c} />;

  const channels: Record<ContactChannel, JSX.Element> = {
    email: (
      <CopyableEmail
        key="email"
        address={CONTACT_EMAIL}
        copyLabel={c.copyLabel}
        copiedLabel={c.copiedLabel}
        copyFailedLabel={c.copyFailedLabel}
      />
    ),
    telegram: (
      <p key="telegram" className="font-body text-[15px] text-foreground/85 leading-relaxed">
        <a
          href={c.telegramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary underline underline-offset-[5px] decoration-border hover:decoration-primary transition-colors"
        >
          {c.telegramLabel}
        </a>
        {c.telegramNote}
      </p>
    ),
  };

  return (
    <section
      data-testid="get-in-touch"
      aria-labelledby="get-in-touch-heading"
      className={`rounded-2xl bg-secondary/50 border border-border ${
        compact ? "p-5 sm:p-6" : "p-6 sm:p-8"
      }`}
    >
      <h2
        id="get-in-touch-heading"
        className={`font-display font-light text-foreground ${
          compact ? "text-xl mb-2.5" : "text-2xl sm:text-[28px] mb-3.5"
        }`}
      >
        {c.heading}
      </h2>

      <p className="font-body text-[15px] text-foreground/85 leading-[1.75] max-w-prose">
        {c.invitation}
      </p>

      {/* Present, not shouted: it is a caveat about mail delivery, not a warning. */}
      <p className="font-body text-sm text-muted-foreground leading-relaxed max-w-prose mt-3">
        {c.replyTime}
      </p>

      <div className="mt-6 space-y-3.5">{c.channels.map((channel) => channels[channel])}</div>
    </section>
  );
};

export default GetInTouch;
