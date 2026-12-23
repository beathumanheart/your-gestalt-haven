/**
 * ============================================================
 * SERVICES SECTION CONTENT
 * ============================================================
 * Edit this file to update all text on the Services section.
 * Both EN and RU translations are side by side for easy editing.
 *
 * The RU strings began as adaptations and were marked provisional until
 * Genia reviewed them; they are approved as they stand (#52). Provisional
 * copy must not be committed here again: the guard in
 * src/__tests__/draftContent.test.ts fails the build on the marker it used
 * to carry, anywhere in src/content. The marker itself is spelled out only
 * in that file, which is the one place exempt from its own check.
 * ============================================================
 */

export interface PricingBand {
  label: string;
  note: string;
}

export interface ServicesContent {
  /** The homepage list of sessions. */
  title: string;
  minutes: string;
  readMore: string;
  /** One line per session, by slug. A slug not here shows the row's own description. */
  blurbs: Record<string, string>;
  bandTitle: (min: string, max: string) => string;
  bandNote: string;

  /** The slider on the service pages. */
  pricingLabel: string;
  pricingIntro: string;
  perUnit: string;
  /** 3 bands: [tight, fair, helping]. Selected by rate via the slider. */
  bands: PricingBand[];
}

export const servicesEN: ServicesContent = {
  title: "Sessions with me",
  minutes: "minutes",
  readMore: "Read more",
  blurbs: {
    "individual-therapy": "For grief, anxiety, crisis, emigration and life transitions.",
    "relationship-interpersonal-therapy":
      "For couples, relatives, friends or colleagues who want to understand each other better.",
    "bioethical-consultation":
      "To talk through a hard question about treatment, consent or end-of-life care.",
  },
  bandTitle: (min, max) => `${min} to ${max} for 50 minutes`,
  bandNote:
    "You choose the amount, and I don’t ask for a reason. Those who can pay more make the lower end possible for those who can’t.",

  pricingLabel: "Solidarity Pricing",
  pricingIntro:
    "This works because we trust each other — those who can pay more make it possible for those who can't. Choose the number that's honest for your life right now.",
  perUnit: "per 50 min",
  bands: [
    {
      label: "When resources are tight",
      note: "Choose here if you're studying, between jobs, carrying debt or medical costs, or supporting others financially. No explanation asked for.",
    },
    {
      label: "Fair rate",
      note: "Choose here if your income covers your needs with some room left over.",
    },
    {
      label: "Helping someone else access care",
      note: "Choose here if you own property or have savings, travel for pleasure, or have family to fall back on. Your rate quietly funds someone else's.",
    },
  ],
};

export const servicesRU: ServicesContent = {
  title: "Сессии со мной",
  minutes: "минут",
  readMore: "Подробнее",
  blurbs: {
    "individual-therapy": "Горе, тревога, кризис, эмиграция, перемены.",
    "relationship-interpersonal-therapy":
      "Для пар, родных, друзей и коллег, которые хотят лучше понимать друг друга.",
    "bioethical-consultation":
      "Обсудить трудный вопрос о лечении, согласии или уходе в конце жизни.",
  },
  bandTitle: (min, max) => `От ${min} до ${max} за 50 минут`,
  bandNote:
    "Сумму выбираете вы, объяснений не нужно. Те, кто может платить больше, делают это возможным для тех, кто не может.",

  pricingLabel: "Солидарная оплата",
  pricingIntro:
    "Это работает, потому что мы доверяем друг другу — те, кто может платить больше, делают это возможным для тех, кто не может. Выберите сумму, честную для вашей жизни сейчас.",
  perUnit: "за 50 минут",
  bands: [
    {
      label: "Когда с ресурсами трудно",
      note: "Выбирайте здесь, если учитесь, между работами, несёте долги или медицинские расходы, или финансово поддерживаете других. Объяснений не нужно.",
    },
    {
      label: "Честная цена",
      note: "Выбирайте здесь, если доход покрывает ваши потребности и остаётся немного сверху.",
    },
    {
      label: "Помогая кому-то ещё получить помощь",
      note: "Выбирайте здесь, если у вас есть собственность или сбережения, вы путешествуете для удовольствия или можете опереться на семью. Ваша ставка тихо оплачивает чью-то ещё.",
    },
  ],
};
