/**
 * ============================================================
 * "TAKE WITH YOU" — free material index (/take)
 * ============================================================
 * Slugs are English and lowercase in both languages; only the
 * display names are translated.
 *
 * The intro and the card descriptions deliberately make no claim
 * about what any of this material does. Describe it; do not
 * promise an outcome.
 * ============================================================
 */

/** `waitlist`: not written yet, with a page where a reader can ask to be told. */
export type TakeStatus = "live" | "prep" | "later" | "waitlist";

export interface TakeItem {
  /** URL segment under /take/. Never translated. */
  slug: string;
  status: TakeStatus;
  /** e.g. "Interactive map" — what kind of thing this is. */
  kind: string;
  title: string;
  description: string;
}

export interface TakeContent {
  /** Footer nav label and page heading. */
  navLabel: string;
  title: string;
  intro: string;
  statuses: Record<TakeStatus, string>;
  items: TakeItem[];
  /** Heading and line above the courses, which are not the free material. */
  coursesTitle: string;
  coursesIntro: string;
  /** Shown on the not-yet-written item pages. */
  soonBody: string;
  back: string;
}

export const takeEN: TakeContent = {
  navLabel: "Take with you",
  title: "Take with you",
  intro:
    "Free material, here if it is useful to you. No session, no account, nothing to sign up for.",
  statuses: {
    live: "live",
    prep: "in preparation",
    later: "later",
    waitlist: "waiting list open",
  },
  items: [
    {
      slug: "feelings-map",
      status: "live",
      kind: "Interactive map",
      title: "What is going on with me",
      description: "Six rings, read from the outside in. The middle is the need.",
    },
    {
      slug: "automatic-yes",
      status: "live",
      kind: "Worksheet",
      title: "The automatic yes",
      description: "Five short parts, for the yes that arrives before you do.",
    },
    {
      slug: "first-session",
      status: "live",
      kind: "Article",
      title: "The first session",
      description: "What it costs, how the fifty minutes go, and how it works at 16 or 17.",
    },
    {
      // Title is provisional — the page itself is not written yet.
      slug: "safety-plan",
      status: "prep",
      kind: "Worksheet",
      title: "A plan made in advance",
      description: "Written on a steady day, for a day that is not one.",
    },
    {
      slug: "course",
      status: "waitlist",
      kind: "Course",
      title: "The alchemy of burnout",
      description: "A course on burnout and exhaustion.",
    },
    {
      // Title is provisional, like the course.
      slug: "emigration",
      status: "waitlist",
      kind: "Course",
      title: "Living in emigration",
      description: "A course on leaving a country and living in another one.",
    },
  ],
  coursesTitle: "Courses to come",
  coursesIntro: "They are not written yet. Join a waiting list and you will be the first to know.",
  soonBody: "This one is not written yet. The rest of the shelf is here.",
  back: "Back to Take with you",
};

export const takeRU: TakeContent = {
  navLabel: "Материалы",
  title: "Материалы",
  intro:
    "Бесплатные материалы. Что-то может пригодиться, что-то нет. Ни сессии, ни регистрации не нужно.",
  statuses: {
    live: "доступно",
    prep: "в работе",
    later: "позже",
    waitlist: "открыт список ожидания",
  },
  items: [
    {
      slug: "feelings-map",
      status: "live",
      kind: "Интерактивная карта",
      title: "Что со мной происходит",
      description: "Шесть кругов, которые читают снаружи внутрь, к потребности в середине.",
    },
    {
      slug: "first-session",
      status: "live",
      kind: "Статья",
      title: "Первая встреча",
      description: "Сколько стоит, как проходят пятьдесят минут и как всё устроено в 16 и 17 лет.",
    },
    {
      slug: "safety-plan",
      status: "prep",
      kind: "Бланк",
      title: "План, составленный заранее",
      description: "Пишется в спокойный день — для дня, который спокойным не будет.",
    },
    {
      slug: "course",
      status: "waitlist",
      kind: "Курс",
      title: "Алхимия выгорания",
      description: "Курс о выгорании и истощении.",
    },
    {
      slug: "emigration",
      status: "waitlist",
      kind: "Курс",
      title: "Жизнь в эмиграции",
      description: "Курс об отъезде и о жизни в другой стране.",
    },
  ],
  coursesTitle: "Будущие курсы",
  coursesIntro: "Они ещё не написаны. Запишитесь в список ожидания и узнаете первыми.",
  soonBody: "Этот материал ещё не написан. Остальная полка — здесь.",
  back: "Назад, к материалам",
};

export const takeItemBySlug = (c: TakeContent, slug: string) =>
  c.items.find((i) => i.slug === slug);
