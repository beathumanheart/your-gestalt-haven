/**
 * ============================================================
 * PAGE METADATA — ONE SOURCE FOR RUNTIME AND BUILD
 * ============================================================
 * Title and description for every indexable route live here, because
 * two different things need them and they must never disagree:
 *
 *   - <PageMeta> writes them into the DOM after the app hydrates.
 *     That is what a reader sees, and what a crawler sees if it gets
 *     as far as running the JavaScript.
 *   - The static-page build step writes them into the HTML file the
 *     host serves. That is what a crawler reads *before* it decides
 *     whether to render anything at all.
 *
 * If those two drift, the head that gets indexed stops matching the
 * page that gets read, and nothing in the build would notice.
 *
 * Relative imports only: vite.config.ts pulls this module into the
 * build to generate those files, and esbuild resolves it without
 * Vite's "@/" alias — the same constraint ./identity carries.
 * ============================================================
 */

import { SITE_URL } from "./identity";

export { SITE_URL };

export type MetaLang = "en" | "ru";

/** English first: it is the default language and the x-default target. */
export const LANGS: readonly MetaLang[] = ["en", "ru"] as const;

/** Title and description for one route, in both languages. */
export interface RouteText {
  titleEn: string;
  titleRu: string;
  descriptionEn: string;
  descriptionRu: string;
}

/** A route that gets its own file on disk and its own sitemap entry. */
export interface StaticRoute extends RouteText {
  /** Path *after* the language prefix. "" is the homepage. */
  path: string;
  priority: string;
  changefreq: string;
  /**
   * The languages this route exists in. Absent means all of them, which is
   * what every route assumed before a single-language one arrived.
   *
   * A route listed here for one language gets one file, one sitemap entry, and
   * a head that claims no alternate in the other — linking to a page that does
   * not exist is worse than not linking at all.
   */
  langs?: readonly MetaLang[];
}

export const OG_IMAGE_ALT: Record<MetaLang, string> = {
  en: "Genia — Gestalt counsellor",
  ru: "Евгения Осколкова — гештальт-терапевт",
};

export const OG_LOCALE: Record<MetaLang, string> = {
  en: "en_US",
  ru: "ru_RU",
};

// ── Route text ───────────────────────────────────────────────────────────────

/**
 * The homepage text, and the fallback for any page that does not set its own.
 */
export const HOME_TEXT: RouteText = {
  titleEn: "Gestalt Counsellor Online in English & Russian | Genia",
  titleRu: "Гештальт-терапевт онлайн | Евгения Осколкова",
  descriptionEn:
    "Online counselling in English and Russian with Genia: grief, trauma, emigration, relationships and meaning. 50 minutes, €60–100.",
  descriptionRu:
    "Онлайн-консультации с Евгенией Осколковой на русском и английском: горе, травма, эмиграция, отношения, поиск смысла. 50 минут, €60–100.",
};

export const ABOUT_TEXT: RouteText = {
  titleEn: "About Genia, Gestalt Counsellor Online | Human Heart",
  titleRu: "Евгения Осколкова, гештальт-терапевт онлайн | Human Heart",
  descriptionEn:
    "Genia is a Gestalt counsellor working online in English and Russian: how she works, her years in hospice care, training, ethics and supervision.",
  descriptionRu:
    "Евгения Осколкова, гештальт-терапевт: как проходит разговор, работа в детском хосписе, образование, этика и супервизия. Онлайн на русском и английском.",
};

export const TAKE_TEXT: RouteText = {
  titleEn: "Take with you — free material | Human Heart",
  titleRu: "Материалы — бесплатно | Human Heart",
  descriptionEn:
    "Free material, here if it is useful to you. No session, no account, nothing to sign up for.",
  descriptionRu:
    "Бесплатные материалы. Что-то может пригодиться, что-то нет. Ни сессии, ни регистрации не нужно.",
};

export const FEELINGS_MAP_TEXT: RouteText = {
  titleEn: "What is going on with me — a map of feelings | Human Heart",
  titleRu: "Что со мной происходит — карта чувств | Human Heart",
  descriptionEn:
    "A free interactive map of feelings in six rings: land in the present, find the felt sense, name the feeling, tell it from the one underneath, and reach the need it points at.",
  descriptionRu:
    "Бесплатная интерактивная карта чувств из шести колец: заземлиться в настоящем, найти телесное ощущение, назвать чувство, отличить его от того, что под ним, и дойти до потребности.",
};

export const OFFER_AGREEMENT_TEXT: RouteText = {
  titleEn: "Offer Agreement | Human Heart",
  titleRu: "Договор оферты | Human Heart",
  descriptionEn:
    "Terms and conditions for therapy sessions at Human Heart — Gestalt counselling with Genia.",
  descriptionRu:
    "Условия оказания терапевтических услуг на Human Heart — гештальт-консультирование с Женей.",
};

export const AUTOMATIC_YES_TEXT: RouteText = {
  titleEn: "The automatic yes — a worksheet on people-pleasing | Human Heart",
  descriptionEn:
    "A free worksheet on people-pleasing through Ferenczi, Winnicott and Gestalt: catch one yes, trace where it began, and try one small experiment.",
  // English-only route (see `langs` on its entry below): the RU fields are
  // never rendered, and are kept equal rather than left to drift.
  titleRu: "The automatic yes — a worksheet on people-pleasing | Human Heart",
  descriptionRu:
    "A free worksheet on people-pleasing through Ferenczi, Winnicott and Gestalt: catch one yes, trace where it began, and try one small experiment.",
};

export const FIRST_SESSION_TEXT: RouteText = {
  titleEn: "The first session: what it costs and how it goes | Human Heart",
  descriptionEn:
    "What a first counselling session with Genia costs (€60–100, your choice), what happens in the fifty minutes, and how it works if you are 16 or 17.",
  titleRu: "Первая встреча: сколько стоит и как проходит | Human Heart",
  descriptionRu:
    "Сколько стоит первая встреча с Женей (60–100 €, сумму выбираете вы), что происходит за пятьдесят минут и как всё устроено, если вам 16 или 17.",
};

export const COURSE_BURNOUT_TEXT: RouteText = {
  titleEn: "The alchemy of burnout: waiting list | Human Heart",
  descriptionEn:
    "A course on burnout and exhaustion by Genia, a Gestalt counsellor. It is not written yet: join the waiting list to be the first to know.",
  titleRu: "Алхимия выгорания: список ожидания | Human Heart",
  descriptionRu:
    "Курс Жени, гештальт-терапевта, о выгорании и истощении. Он ещё не написан: запишитесь в список ожидания и узнаете о нём первыми.",
};

export const COURSE_EMIGRATION_TEXT: RouteText = {
  titleEn: "Living in emigration: waiting list | Human Heart",
  descriptionEn:
    "A course by Genia, a Gestalt counsellor, on leaving a country and living in another one. It is not written yet: join the waiting list to be the first to know.",
  titleRu: "Жизнь в эмиграции: список ожидания | Human Heart",
  descriptionRu:
    "Курс Жени, гештальт-терапевта, об отъезде и о жизни в другой стране. Он ещё не написан: запишитесь в список ожидания и узнаете о нём первыми.",
};

export const LETTER_TEXT: RouteText = {
  titleEn: "The monthly letter | Human Heart",
  descriptionEn:
    "One longer piece a month, on feelings and relationships. Written by Genia, a Gestalt Counsellor working online in English and Russian.",
  // English-only route (see `langs` on its entry below): there is no Russian
  // list and no Russian confirmation email, so the RU fields repeat the EN
  // ones rather than advertising a letter that does not exist.
  titleRu: "The monthly letter | Human Heart",
  descriptionRu:
    "One longer piece a month, on feelings and relationships. Written by Genia, a Gestalt Counsellor working online in English and Russian.",
};

export const PRIVACY_TEXT: RouteText = {
  titleEn: "Privacy | Human Heart",
  descriptionEn:
    "What happens to the information you give this site, and what it collects while you read — booking details, emails, worksheets and analytics.",
  // English-only route, like the worksheet that links to it.
  titleRu: "Privacy | Human Heart",
  descriptionRu:
    "What happens to the information you give this site, and what it collects while you read — booking details, emails, worksheets and analytics.",
};

/**
 * Routes whose text is known at build time.
 *
 * Deliberately absent:
 *   - /feeling — redirects to /take/feelings-map, so it has nothing to index.
 *   - /take/* items not written yet and without a waiting list — they render a noindex placeholder.
 *   - /s/:slug, /c/:slug — capability tokens, see FORBIDDEN_PATH_SEGMENTS.
 *   - /book/offer/:slug — hidden offers, unlisted by design.
 *   - /booking-cancelled — noindex transactional page.
 *   - /admin/* — not public.
 *
 * Booking pages are not here either: their text comes from the database
 * row, via bookingRouteText below.
 */
export const STATIC_ROUTES: readonly StaticRoute[] = [
  { path: "", priority: "1.0", changefreq: "monthly", ...HOME_TEXT },
  { path: "/about", priority: "0.8", changefreq: "monthly", ...ABOUT_TEXT },
  { path: "/take", priority: "0.7", changefreq: "monthly", ...TAKE_TEXT },
  { path: "/take/feelings-map", priority: "0.7", changefreq: "monthly", ...FEELINGS_MAP_TEXT },
  { path: "/privacy", priority: "0.3", changefreq: "yearly", langs: ["en"], ...PRIVACY_TEXT },
  {
    path: "/take/automatic-yes",
    priority: "0.7",
    changefreq: "monthly",
    langs: ["en"],
    ...AUTOMATIC_YES_TEXT,
  },
  // Bilingual, unlike the worksheet above: no `langs`, so both files are
  // written and each head names the other as its alternate.
  {
    path: "/take/first-session",
    priority: "0.7",
    changefreq: "monthly",
    ...FIRST_SESSION_TEXT,
  },
  { path: "/take/course", priority: "0.6", changefreq: "monthly", ...COURSE_BURNOUT_TEXT },
  { path: "/take/emigration", priority: "0.6", changefreq: "monthly", ...COURSE_EMIGRATION_TEXT },
  { path: "/letter", priority: "0.5", changefreq: "monthly", langs: ["en"], ...LETTER_TEXT },
  { path: "/offer-agreement", priority: "0.3", changefreq: "yearly", ...OFFER_AGREEMENT_TEXT },
] as const;

// ── Booking pages ────────────────────────────────────────────────────────────

/** Sitemap weighting for a /book/:slug page. */
export const BOOKING_PRIORITY = "0.8";
export const BOOKING_CHANGEFREQ = "weekly";

/** The columns of a session_types row that the page head is built from. */
export interface BookingMetaSource {
  slug?: string | null;
  name: string;
  name_ru?: string | null;
  description?: string | null;
  description_ru?: string | null;
}

/**
 * Google truncates well before this; the limit is here so a long session
 * description cannot push the whole first paragraph into the head.
 */
const DESCRIPTION_MAX = 155;

/**
 * Written descriptions for the published sessions, by slug.
 *
 * The row's own description is a paragraph for the page, so clamping it cut
 * the head text off mid-sentence. A slug that is not here still falls back to
 * the row. No figures: prices belong to the row, see structuredData.test.ts.
 */
const BOOKING_DESCRIPTIONS: Record<string, { en: string; ru: string }> = {
  "individual-therapy": {
    en: "One-to-one online sessions in English or Russian for grief, anxiety, crisis, emigration and life transitions. You choose the fee on a sliding scale.",
    ru: "Индивидуальные онлайн-сессии на русском или английском: горе, тревога, кризис, эмиграция, перемены. Сумму на шкале выбираете вы.",
  },
  "relationship-interpersonal-therapy": {
    en: "Online sessions for couples, relatives, friends or colleagues who want to understand each other better. In English or Russian, on a sliding scale.",
    ru: "Онлайн-сессии для пар, родных, друзей и коллег, которые хотят лучше понимать друг друга. На русском или английском, сумму выбираете вы.",
  },
  "bioethical-consultation": {
    en: "Talk through a hard question about treatment, consent or end-of-life care with a counsellor who holds an MSc in Bioethics from KU Leuven. Online.",
    ru: "Обсудить трудный вопрос о лечении, согласии или уходе в конце жизни с магистром биоэтики (KU Leuven). Онлайн, на русском или английском.",
  },
};

/**
 * Written titles for the published sessions, by slug. They name what someone
 * would search for, and that it is online. A slug that is not here falls back
 * to the row's name. The surname appears in Russian only.
 */
const BOOKING_TITLES: Record<string, { en: string; ru: string }> = {
  "individual-therapy": {
    en: "Individual Counselling Online | Genia, Human Heart",
    ru: "Индивидуальная терапия онлайн | Евгения Осколкова",
  },
  "relationship-interpersonal-therapy": {
    en: "Relationship & Couples Counselling Online | Human Heart",
    ru: "Консультации по отношениям онлайн | Human Heart",
  },
  "bioethical-consultation": {
    en: "Bioethics Consultation Online | Human Heart",
    ru: "Биоэтическая консультация онлайн | Human Heart",
  },
};

const clamp = (text: string) =>
  text.slice(0, DESCRIPTION_MAX).trimEnd() + (text.length > DESCRIPTION_MAX ? "…" : "");

/**
 * Head text for a booking page. Falls back per field, not per row: a session
 * with a name but no description still gets its own title.
 */
export const bookingRouteText = (session: BookingMetaSource | null | undefined): RouteText => {
  const written = session?.slug ? BOOKING_DESCRIPTIONS[session.slug] : undefined;
  const title = session?.slug ? BOOKING_TITLES[session.slug] : undefined;
  const russianDescription = session?.description_ru || session?.description || "";

  return {
    titleEn: title?.en ?? (session
      ? `${session.name} | Human Heart`
      : "Book a session — Human Heart"),
    titleRu: title?.ru ?? (session
      ? `${session.name_ru || session.name} | Human Heart`
      : "Записаться на сессию — Human Heart"),
    descriptionEn: written?.en ?? (session?.description
      ? clamp(session.description)
      : "Book a therapy session with Genia."),
    descriptionRu: written?.ru ?? (russianDescription
      ? clamp(russianDescription)
      : "Запись на терапевтическую сессию с Женей."),
  };
};

// ── Shared helpers ───────────────────────────────────────────────────────────

/** Given "/en/book/foo", returns "/ru/book/foo" and vice-versa. */
export const swapLang = (path: string, from: MetaLang): string => {
  const to: MetaLang = from === "en" ? "ru" : "en";
  if (path.startsWith(`/${from}/`)) return `/${to}/${path.slice(from.length + 2)}`;
  if (path === `/${from}`) return `/${to}`;
  return path;
};

/**
 * Path segments that must never reach a sitemap or a generated page, whatever
 * this module grows into.
 *
 * "s" and "c" are the short session links (/s/<slug>, /c/<slug>). The slug is
 * the only secret guarding a therapy session's video room — publishing one in
 * a sitemap would hand it to every crawler that reads the file, and writing it
 * to a file in dist would publish the room itself. Nothing here can produce
 * these today; this is a tripwire for whoever changes that assumption.
 *
 * Matched as a whole segment anywhere in the path, not as a prefix: the
 * generator prepends /en and /ru, so an offending route shows up as
 * /en/s/<slug>.
 */
export const FORBIDDEN_PATH_SEGMENTS = ["s", "c", "admin"];
