/**
 * ============================================================
 * "TAKE WITH YOU" ON THE HOMEPAGE
 * ============================================================
 * Only what the homepage adds. Titles, kinds and descriptions come from
 * src/content/take.ts, so the homepage and the shelf cannot disagree about
 * what an item is called or whether it is finished.
 * ============================================================
 */

export interface ShelfContent {
  title: string;
  intro: string;
  /** Said after the kind of an item that is live. */
  free: string;
  /** Courses not written yet, shown large, by slug. */
  courses: string[];
  /** The items under it, by slug, in order. */
  cards: string[];
  /** What the link to each item says, by slug. */
  actions: Record<string, string>;
  /** What each cover shows, by slug. */
  covers: Record<string, string>;
}

export const shelfEN: ShelfContent = {
  title: "Take with you",
  intro: "Things to read and work through at your own pace, with or without a session.",
  free: "free",
  courses: ["course", "emigration"],
  cards: ["feelings-map", "automatic-yes", "first-session"],
  actions: {
    course: "Join the waiting list",
    emigration: "Join the waiting list",
    "feelings-map": "Open the map",
    "automatic-yes": "Open the worksheet",
    "first-session": "Read the article",
  },
  covers: {
    course: "Course cover: a round glass flask with warm light inside",
    emigration: "Course cover: two shores and a small boat between them",
    "feelings-map": "The feelings map: rings around a centre",
    "automatic-yes": "The word yes three times, each fainter than the last",
    "first-session": "Two chairs facing each other",
  },
};

export const shelfRU: ShelfContent = {
  title: "Материалы",
  intro: "Можно взять с собой и пройти в своём ритме, без сессии и регистрации.",
  free: "бесплатно",
  courses: ["course", "emigration"],
  cards: ["feelings-map", "first-session"],
  actions: {
    course: "В список ожидания",
    emigration: "В список ожидания",
    "feelings-map": "Открыть карту",
    "first-session": "Читать",
  },
  covers: {
    course: "Обложка курса: круглая колба с тёплым светом внутри",
    emigration: "Обложка курса: два берега и лодка между ними",
    "feelings-map": "Карта чувств: круги вокруг середины",
    "first-session": "Два стула друг напротив друга",
  },
};
