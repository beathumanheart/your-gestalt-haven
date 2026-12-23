/**
 * Where a sign-up came from, and what that place is allowed to ask for.
 *
 * Pure, with no Deno globals, so vitest can exercise the rules rather than
 * grep the function for them — the same split as _shared/email.ts (pure) and
 * _shared/send.ts (Deno). index.ts holds the request handling; the decisions
 * about sources live here.
 *
 * Server-side on purpose: neither the PDF path nor the page a reader is
 * returned to is ever taken from the request, so a caller cannot make this
 * function email an arbitrary link over the practice's own domain and
 * signature, nor point Brevo's confirmation link somewhere else.
 */

export interface Source {
  /** Absent when the source has no worksheet to send. */
  pdfPath?: string;
  /** Where a confirmed subscriber is returned to. */
  pagePath: string;
  /**
   * Present when this source is the waiting list for a course that is not
   * written yet. The address goes to that course's own Brevo list and never
   * to the letter's: someone who asked to hear about one course has not
   * agreed to a newsletter.
   */
  waitlist?: Waitlist;
}

export type Lang = "en" | "ru";

/**
 * Brevo's ids for one waiting list. They are not secrets, so they are written
 * here rather than in the function's environment, where a missing one shows
 * only when a reader is refused.
 *
 * ⚠️ `null` means the list or its confirmation email has not been made in
 * Brevo yet, and every sign-up to it fails with NOT_CONFIGURED. Do not deploy
 * the site with one still null: tell the person whose lists they are.
 */
export interface Waitlist {
  listId: number | null;
  confirmTemplateId: Record<Lang, number | null>;
}

/** One confirmation email per language, shared by the courses. */
const WAITLIST_CONFIRM: Record<Lang, number | null> = { en: null, ru: null };

/**
 * Declared as a union rather than inferred from the object, so that
 * `SOURCES[source]` is exhaustive and adding a key without adding it here is a
 * type error rather than a silent `string` index.
 */
export type SourceKey =
  | "automatic-yes"
  | "letter-page"
  | "letter-footer"
  | "waitlist-burnout"
  | "waitlist-emigration";

export const SOURCES: Record<SourceKey, Source> = {
  "automatic-yes": {
    pdfPath: "/downloads/the-automatic-yes-human-heart.pdf",
    pagePath: "/en/take/automatic-yes",
  },
  // The letter, from its own page and from the footer modal. Neither sends a
  // PDF; `pdfPath` is absent rather than empty, so asking for one is a
  // validation failure instead of an email carrying a broken link.
  "letter-page": { pagePath: "/en/letter" },
  "letter-footer": { pagePath: "/en/letter" },
  // Courses not written yet. `pagePath` is the English page; the Russian one
  // differs only in its prefix, see waitlistReturnUrl.
  "waitlist-burnout": {
    pagePath: "/en/take/course",
    waitlist: { listId: null, confirmTemplateId: WAITLIST_CONFIRM },
  },
  "waitlist-emigration": {
    pagePath: "/en/take/emigration",
    waitlist: { listId: null, confirmTemplateId: WAITLIST_CONFIRM },
  },
};

export const isKnownSource = (value: unknown): value is SourceKey =>
  typeof value === "string" && Object.prototype.hasOwnProperty.call(SOURCES, value);

/** True when this source has a worksheet at all. */
export const hasWorksheet = (source: SourceKey): boolean =>
  typeof SOURCES[source].pdfPath === "string";

/**
 * Why a request cannot be served, or null if it can.
 *
 * Returned as a reason rather than a boolean so index.ts can keep answering
 * with the sentence that fits, and so the rules are readable in one place.
 */
export type Refusal =
  | "unknown-source"
  | "nothing-asked-for"
  | "no-worksheet"
  | "wrong-list";

export const refuse = (
  source: unknown,
  { pdf, letter, waitlist = false }: { pdf: boolean; letter: boolean; waitlist?: boolean },
): Refusal | null => {
  if (!isKnownSource(source)) return "unknown-source";
  if (!pdf && !letter && !waitlist) return "nothing-asked-for";
  // A waiting list is asked for on its own, from its own page, so consent to
  // one can never arrive as consent to the other.
  if (waitlist !== Boolean(SOURCES[source].waitlist) || (waitlist && letter)) return "wrong-list";
  if (pdf && !hasWorksheet(source)) return "no-worksheet";
  return null;
};

/** The absolute URL of a source's worksheet. Throws if it has none. */
export const worksheetUrl = (siteUrl: string, source: SourceKey): string => {
  const path = SOURCES[source].pdfPath;
  if (!path) throw new Error(`${source} has no worksheet`);
  return `${siteUrl}${path}`;
};

export const pageUrl = (siteUrl: string, source: SourceKey): string =>
  `${siteUrl}${SOURCES[source].pagePath}`;

/**
 * Where Brevo sends someone after they click the link in the confirmation
 * email — the page they subscribed from, which then says so instead of
 * offering the form again.
 */
export const confirmationReturnUrl = (siteUrl: string, source: SourceKey): string =>
  `${pageUrl(siteUrl, source)}?letter=confirmed`;

/** The same, for a waiting list: its page exists in both languages. */
export const waitlistReturnUrl = (siteUrl: string, source: SourceKey, lang: Lang): string =>
  `${siteUrl}${SOURCES[source].pagePath.replace(/^\/en\//, `/${lang}/`)}?waitlist=confirmed`;
