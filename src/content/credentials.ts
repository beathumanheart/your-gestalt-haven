/**
 * ============================================================
 * TRAINING, ETHICS AND WORKING ALONGSIDE OTHER CARE
 * ============================================================
 * Shown on the About page (/about), each group folded in a <details>.
 * Both EN and RU translations are side by side for easy editing.
 * ============================================================
 */

export interface CredentialItem {
  text: string;
  /** Optional URL — item will be rendered as a link when present. */
  link?: string;
  /** When `link` is set, only this substring of `text` is linkified (defaults to whole text). */
  linkText?: string;
}

export interface CredentialGroup {
  title: string;
  items: CredentialItem[];
}

export interface CredentialsContent {
  /** Shown together, under trainingTitle. */
  trainingTitle: string;
  training: CredentialGroup;
  education: CredentialGroup;
  ethics: CredentialGroup;
  clinical: CredentialGroup;
}

export const credentialsEN: CredentialsContent = {
  trainingTitle: "Training and education",
  training: {
    title: "Training",
    items: [
      {
        text: "Gestalt therapy, Stage II, International Institute of Gestalt, Montenegro (300+ hours so far, ongoing)",
        link: "https://mig.institute/",
        linkText: "International Institute of Gestalt",
      },
      { text: "Crisis and trauma in the Gestalt approach, same institute (200 hours)" },
      { text: "Existential therapy, full two-level programme, Vilnius–Birštonas, Lithuania (3,350 hours, completed 2023)" },
    ],
  },

  education: {
    title: "Academic Education",
    items: [
      { text: "Diploma in Psychological Counselling, Saint Petersburg (1,556 academic hours)" },
      { text: "MSc in Bioethics (KU Leuven, Belgium)" },
      { text: "MA in Semiotics, Department of Philosophy (University of Tartu, Estonia)" },
    ],
  },

  ethics: {
    title: "Ethics and supervision",
    items: [
      {
        text: "I work to the ethical standards published by the European Association for Gestalt Therapy (EAGT)",
      },
      { text: "Weekly supervision" },
      { text: "500+ hours of personal therapy (client-centred, Gestalt and psychoanalytic), plus group work" },
      { text: "I welcome people of all backgrounds, identities and ways of being" },
    ],
  },

  clinical: {
    title: "Working alongside other care",
    items: [
      { text: "If you are already working with a psychiatrist or doctor, I can work alongside that care, with your consent." },
      { text: "I don't diagnose, prescribe or provide emergency help. When another specialist would serve you better, I will say so and refer you." },
    ],
  },
};

export const credentialsRU: CredentialsContent = {
  trainingTitle: "Образование",
  training: {
    title: "Профессиональное обучение",
    items: [
      {
        text: "Гештальт-терапия, вторая ступень, Международный институт гештальта, Черногория (уже более 300 часов, обучение продолжается)",
        link: "https://mig.institute/",
        linkText: "Международный институт гештальта",
      },
      { text: "Работа с кризисом и травмой в гештальт-подходе, тот же институт (200 часов)" },
      { text: "Экзистенциальная терапия, полная двухуровневая программа, Вильнюс и Бирштонас, Литва (3350 часов, окончена в 2023 году)" },
    ],
  },

  education: {
    title: "Академическое образование",
    items: [
      { text: "Диплом психолога-консультанта, Санкт-Петербург (1556 академических часов)" },
      { text: "Магистр биоэтики (KU Leuven, Бельгия)" },
      { text: "Магистр семиотики, отделение философии (Тартуский университет, Эстония)" },
    ],
  },

  ethics: {
    title: "Этика и супервизия",
    items: [
      {
        text: "Работаю в соответствии с этическими стандартами, опубликованными Европейской ассоциацией гештальт-терапии (EAGT)",
      },
      { text: "Еженедельная супервизия" },
      { text: "Более 500 часов личной терапии (клиент-центрированная терапия, гештальт, психоанализ), а также групповая работа" },
      { text: "Принимаю людей любого происхождения, идентичности и способа быть" },
    ],
  },

  clinical: {
    title: "Если вы уже наблюдаетесь у врача",
    items: [
      { text: "Если вы уже наблюдаетесь у психиатра или врача, я могу работать параллельно с этим лечением, с вашего согласия." },
      { text: "Я не ставлю диагнозы, не назначаю лекарства и не оказываю экстренную помощь. Если вам больше подойдёт другой специалист, я скажу об этом и направлю к нему." },
    ],
  },
};
