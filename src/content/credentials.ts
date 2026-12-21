/**
 * ============================================================
 * CREDENTIALS SECTION CONTENT
 * ============================================================
 * Edit this file to update all text on the Credentials section.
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
  label: string;
  title1: string;
  title2: string;
  subtitle: string;
  /** Experience, approach and where she is based. */
  intro: string;

  training: CredentialGroup;
  education: CredentialGroup;
  ethics: CredentialGroup;
  clinical: CredentialGroup;

  quote: string;
}

export const credentialsEN: CredentialsContent = {
  label: "About Me",
  title1: "Training &",
  title2: "Background",
  subtitle:
    "I share what's professionally relevant and leave space for you to discover the rest through our work together.",
  intro:
    "I have been in practice since 2019, and spent over five years as a social worker in children's hospice and palliative care. That work deepened my understanding of grief, loss and family life. My approach is existential and humanistic, grounded in Gestalt. I live between Belgium and Portugal and work with people across countries and time zones.",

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
      { text: "Professional retraining diploma in psychology, Saint Petersburg (1,556 academic hours, 2026)" },
    ],
  },

  education: {
    title: "Academic Education",
    items: [
      { text: "MSc in Bioethics (KU Leuven, Belgium)" },
      { text: "MA in Semiotics, Department of Philosophy (University of Tartu, Estonia)" },
    ],
  },

  ethics: {
    title: "Ethics & Practice",
    items: [
      {
        text: "I work to the ethical standards published by the European Association for Gestalt Therapy (EAGT)",
      },
      { text: "Weekly supervision" },
      { text: "500+ hours of personal therapy (client-centred, Gestalt and psychoanalytic), plus group work" },
      { text: "I welcome everyone — all backgrounds, identities, and ways of being" },
    ],
  },

  clinical: {
    title: "Working Alongside",
    items: [
      { text: "If you are already working with a psychiatrist or doctor, I can work alongside that care — with your consent." },
      { text: "I don't diagnose, prescribe or provide emergency help. If you are in acute crisis or having thoughts of suicide, please contact your local emergency services. When another specialist would serve you better, I will say so and refer you." },
    ],
  },

  quote:
    '"I walk beside you, not ahead. Together, we explore what it means to be fully alive in this moment."',
};

export const credentialsRU: CredentialsContent = {
  label: "Обо мне",
  title1: "Образование и",
  title2: "опыт",
  subtitle:
    "Я делюсь тем, что важно с профессиональной точки зрения, и оставляю пространство, чтобы остальное вы открыли вместе с терапией.",
  intro:
    "Практикую с 2019 года; больше пяти лет была социальным работником в детском хосписе и паллиативной помощи. Эта работа углубила моё понимание горя, утраты и семейной жизни. Мой подход экзистенциальный и гуманистический, с опорой на гештальт. Живу между Бельгией и Португалией и работаю с людьми из разных стран и часовых поясов.",

  training: {
    title: "Профессиональное обучение",
    items: [
      {
        text: "Гештальт-терапия, вторая ступень, Международный институт гештальта, Черногория (уже более 300 часов, обучение продолжается)",
        link: "https://mig.institute/",
        linkText: "Международный институт гештальта",
      },
      { text: "Работа с кризисом и травмой в гештальт-подходе, тот же институт (200 часов)" },
      { text: "Экзистенциальная терапия, полная двухуровневая программа, Вильнюс — Бирштонас, Литва (3350 часов, окончена в 2023 году)" },
      { text: "Диплом о профессиональной переподготовке по психологии, Санкт-Петербург (1556 академических часов, 2026)" },
    ],
  },

  education: {
    title: "Академическое образование",
    items: [
      { text: "Магистр биоэтики (KU Leuven, Бельгия)" },
      { text: "Магистр семиотики, отделение философии (Тартуский университет, Эстония)" },
    ],
  },

  ethics: {
    title: "Этика и практика",
    items: [
      {
        text: "Работаю в соответствии с этическими стандартами, опубликованными Европейской ассоциацией гештальт-терапии (EAGT)",
      },
      { text: "Еженедельная супервизия" },
      { text: "Более 500 часов личной терапии (клиент-центрированная терапия, гештальт, психоанализ), а также групповая работа" },
      { text: "Принимаю всех — любого происхождения, идентичности и способа быть" },
    ],
  },

  clinical: {
    title: "Совместная работа",
    items: [
      { text: "Если вы уже наблюдаетесь у психиатра или врача, я могу работать параллельно с этим лечением — с вашего согласия." },
      { text: "Я не ставлю диагнозы, не назначаю лекарства и не оказываю экстренную помощь. Если у вас острое состояние или мысли о самоубийстве, обратитесь в экстренную службу там, где вы находитесь. Если вам больше подойдёт другой специалист, я скажу об этом и направлю к нему." },
    ],
  },

  quote:
    "«Я иду рядом, не впереди. Вместе мы исследуем, что значит быть по-настоящему живым — прямо сейчас.»",
};
