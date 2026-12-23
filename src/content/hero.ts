/**
 * ============================================================
 * HERO SECTION CONTENT
 * ============================================================
 * Edit this file to update all text on the Hero section.
 * Both EN and RU translations are side by side for easy editing.
 * ============================================================
 */

export interface HeroContent {
  /** Describes the photo to screen readers and image search. */
  imageAlt: string;
  tagline: string;
  title: string;
  subtitle: string;
  /** The second button, which leads to the free material. */
  learnMore: string;
}

export const heroEN: HeroContent = {
  imageAlt: "Genia, Gestalt counsellor, talking in a room with wooden beams",
  tagline: "Gestalt counselling online, in English and Russian",
  title: "A Space for You to\u00a0Breathe",
  subtitle:
    "I’m Genia, a Gestalt counsellor. I work online, wherever you are, with people living through grief, crisis, emigration, relationship difficulties and questions of meaning.",
  learnMore: "See what you can take with you",
};

export const heroRU: HeroContent = {
  imageAlt: "Евгения Осколкова, гештальт-терапевт, говорит в комнате с деревянными балками",
  tagline: "Гештальт-терапия онлайн, на русском и английском",
  title: "Пространство, где\u00a0можно дышать",
  subtitle:
    "Меня зовут Евгения Осколкова, я гештальт-терапевт. Работаю онлайн, где бы вы ни были, с теми, кто переживает горе, кризис, эмиграцию, трудности в отношениях или ищет смысл.",
  learnMore: "Посмотреть материалы",
};
