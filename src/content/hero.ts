/**
 * ============================================================
 * HERO SECTION CONTENT
 * ============================================================
 * Edit this file to update all text on the Hero section.
 * Both EN and RU translations are side by side for easy editing.
 * ============================================================
 */

export interface HeroContent {
  title1: string;
  title2: string;
  subtitle: string;
  cta: string;
  learnMore: string;
}

export const heroEN: HeroContent = {
  title1: "Gestalt counselling online",
  title2: "in English and Russian",
  subtitle:
    "I'm Genia. I work with people living through grief, crisis, emigration, relationship difficulties and questions of meaning.",
  cta: "Begin Your Journey",
  learnMore: "Learn More",
};

export const heroRU: HeroContent = {
  title1: "Гештальт-терапия онлайн",
  title2: "на русском и английском",
  subtitle:
    "Меня зовут Евгения Осколкова. Работаю с теми, кто переживает горе, кризис, эмиграцию, трудности в отношениях или ищет смысл.",
  cta: "Записаться",
  learnMore: "Подробнее",
};
