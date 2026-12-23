import { useState } from "react";
import { Link } from "react-router-dom";
import { useSignup } from "@/components/automatic-yes/useSignup";
import type { SignupSource } from "@/config/signup";
import { useLanguage } from "@/contexts/LanguageContext";
import { waitlistEN, waitlistRU } from "@/content/waitlist";

/** Asks to be told when one course opens. Shares its submit path with the letter. */
const WaitlistForm = ({ source }: { source: SignupSource }) => {
  const { language } = useLanguage();
  const c = language === "ru" ? waitlistRU : waitlistEN;
  const { state, message, submit } = useSignup(
    {
      // No PDF is asked for here, so neither PDF sentence is ever reached.
      done: c.error,
      done_with_letter: c.error,
      letter_done: c.pending,
      invalid: c.invalid,
      error: c.error,
      rate_limited: c.rateLimited,
    },
    source,
    language,
  );
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const sending = state === "sending";

  if (state === "done") {
    return (
      <p role="status" aria-live="polite" className="text-[19px] leading-relaxed text-primary">
        {message}
      </p>
    );
  }

  return (
    <form
      noValidate
      className="w-full"
      onSubmit={(event) => {
        event.preventDefault();
        if (sending) return;
        void submit({ email, pdf: false, letter: false, waitlist: true, company });
      }}
    >
      <label htmlFor="waitlist-email" className="block font-semibold text-[17px] mb-2">
        {c.label}
      </label>
      <div className="flex flex-col lg:flex-row gap-3">
        <input
          id="waitlist-email"
          type="email"
          name="email"
          autoComplete="email"
          placeholder={c.placeholder}
          required
          disabled={sending}
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          /* Both markers, see analyticsPrivacy.test.tsx. */
          data-ph-no-capture
          className="ph-no-capture lg:flex-1 min-w-0 min-h-[52px] px-5 rounded-full border border-muted-foreground/60 bg-card text-foreground text-[17px] placeholder:text-muted-foreground disabled:opacity-60"
        />
        <button type="submit" disabled={sending} className="btn-primary text-[17px] disabled:opacity-60">
          {sending ? c.sending : c.join}
        </button>
      </div>

      {/* A person never sees it, so anything in it came from a bot. */}
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] w-px h-px opacity-0"
        value={company}
        onChange={(event) => setCompany(event.target.value)}
      />

      {state === "error" && (
        <p role="status" aria-live="polite" className="mt-3 text-[17px] text-rust-deep">
          {message}
        </p>
      )}
      <p className="mt-4 text-base leading-relaxed text-muted-foreground">
        {c.note}{" "}
        <Link to="/en/privacy" className="underline underline-offset-4 hover:text-foreground">
          {c.privacy}
        </Link>
      </p>
    </form>
  );
};

export default WaitlistForm;
