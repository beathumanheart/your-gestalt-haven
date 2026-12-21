/**
 * ============================================================
 * HERO SECTION CONTENT
 * ============================================================
 * Edit this file to update all text on the Hero section.
 * Both EN and RU translations are side by side for easy editing.
 * ============================================================
 */

export interface HeroContent {
  tagline: string;
  title1: string;
  title2: string;
  subtitle: string;
  cta: string;
  learnMore: string;
}

export const heroEN: HeroContent = {
  tagline: "Gestalt counselling online, in English and Russian",
  title1: "A Space for You",
  title2: "to Breathe",
  subtitle:
    "I'm Genia, a counsellor working online in English and Russian, wherever you are. I work with people living through grief, crisis, emigration, relationship difficulties and questions of meaning.",
  cta: "Begin Your Journey",
  learnMore: "Learn More",
};

export const heroRU: HeroContent = {
  tagline: "Гештальт-терапия онлайн, на русском и английском",
  title1: "Пространство,",
  title2: "где можно дышать",
  subtitle:
    "Меня зовут Евгения Осколкова, я гештальт-терапевт. Работаю онлайн на русском и английском, где бы вы ни были, с теми, кто переживает горе, кризис, эмиграцию, трудности в отношениях или ищет смысл.",
  cta: "Записаться",
  learnMore: "Подробнее",
};
