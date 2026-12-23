/**
 * ============================================================
 * "WHAT BRINGS YOU HERE?" — THE FOUR DOORS ON THE HOMEPAGE
 * ============================================================
 * Each topic offers two ways on: something to do alone, and a session. That
 * pairing is the point of the section, so a topic without both is not ready.
 *
 * `own` is either the slug of an item in src/content/take.ts, whose title,
 * kind and description are read from there, or a written entry for something
 * the shelf does not list in this language yet.
 *
 * No price here: the figure beside a session comes from the database, see
 * TopicPanel in src/components/Topics.tsx.
 * ============================================================
 */

export interface OwnEntry {
  title: string;
  kind: string;
  description: string;
  action: string;
  /** Path after the language prefix. */
  path: string;
}

export interface Topic {
  id: string;
  title: string;
  lines: string[];
  own: string | OwnEntry;
  session: { title: string; description: string };
}

export interface TopicsContent {
  title: string;
  subtitle: string;
  ownLabel: string;
  sessionLabel: string;
  sessionFacts: string;
  /** Appended to sessionFacts when the database publishes a scale. */
  sessionPrice: (min: string, max: string) => string;
  sessionAction: string;
  topics: Topic[];
}

export const topicsEN: TopicsContent = {
  title: "What brings you here?",
  subtitle: "None of these will describe you exactly. Pick the one that is nearest.",
  ownLabel: "On your own",
  sessionLabel: "With me",
  sessionFacts: "50 minutes online",
  sessionPrice: (min, max) => `, ${min}–${max}, you choose`,
  sessionAction: "Write to me",
  topics: [
    {
      id: "grief",
      title: "Grief and loss",
      lines: [
        "Someone close has died",
        "A long illness, and grief that starts early",
        "Miscarriage or childlessness",
        "A home or a country left behind",
        "Grief no one around you recognises",
      ],
      own: "feelings-map",
      session: {
        title: "Individual session",
        description:
          "You can begin with what happened this morning, or with “I don’t know where to start”.",
      },
    },
    {
      id: "relationships",
      title: "Relationships",
      lines: [
        "Partners and intimacy",
        "The same pattern, with someone new",
        "Parents and family roles",
        "Friendship that is drifting apart",
        "Loneliness inside a relationship",
      ],
      own: "automatic-yes",
      session: {
        title: "Session alone or together",
        description: "Come by yourself, or with a partner, relative, friend or colleague.",
      },
    },
    {
      id: "anxiety",
      title: "Anxiety and feeling stuck",
      lines: [
        "Constant low-level worry",
        "Dread with no clear cause",
        "Burnout and exhaustion",
        "Self-criticism and putting things off",
        "Anger with nowhere to go",
      ],
      own: "course",
      session: {
        title: "Individual session",
        description:
          "We slow down and notice what is happening as you speak. Silence is fine.",
      },
    },
    {
      id: "transitions",
      title: "Transitions and meaning",
      lines: [
        "Emigration and life between countries",
        "Changing or losing work",
        "Becoming a parent",
        "Ageing, time and mortality",
        "“Is this really my life?”",
      ],
      own: "feelings-map",
      session: {
        title: "Individual session",
        description:
          "Up to ten sessions for one question, or longer when it is about how your life fits together.",
      },
    },
  ],
};

export const topicsRU: TopicsContent = {
  title: "Что вас привело?",
  subtitle: "Ничто из этого не опишет вас в точности. Выберите то, что ближе.",
  ownLabel: "Самостоятельно",
  sessionLabel: "Вместе со мной",
  sessionFacts: "50 минут онлайн",
  sessionPrice: (min, max) => `, ${min}–${max} на ваш выбор`,
  sessionAction: "Написать мне",
  topics: [
    {
      id: "grief",
      title: "Горе и утрата",
      lines: [
        "Смерть близкого человека",
        "Долгая болезнь",
        "Выкидыш и бездетность",
        "Потеря дома или страны",
        "Горе, которое никто вокруг не признаёт",
      ],
      own: "feelings-map",
      session: {
        title: "Индивидуальная сессия",
        description:
          "Начать можно с того, что случилось утром, или со слов «не знаю, с чего начать».",
      },
    },
    {
      id: "relationships",
      title: "Отношения",
      lines: [
        "Партнёрство и близость",
        "Повторяющиеся сценарии",
        "Родители и семейные роли",
        "Дружба и отдаление",
        "Одиночество внутри отношений",
      ],
      // The Russian worksheet is not on the shelf yet, so it is written here.
      own: {
        title: "«Да» на автомате",
        kind: "Рабочая тетрадь, в работе",
        description: "Русская версия сейчас на вычитке.",
        action: "К материалам",
        path: "/take",
      },
      session: {
        title: "Терапия отношений",
        description:
          "Можно прийти самостоятельно или вместе с партнёром, родными, другом, коллегой.",
      },
    },
    {
      id: "anxiety",
      title: "Тревога и тупик",
      lines: [
        "Постоянное фоновое беспокойство",
        "Тревога без явной причины",
        "Выгорание и истощение",
        "Прокрастинация и самокритика",
        "Злость, которой некуда деться",
      ],
      own: "course",
      session: {
        title: "Индивидуальная сессия",
        description:
          "Замедляемся и замечаем, что происходит, пока вы говорите. Молчать тоже можно.",
      },
    },
    {
      id: "transitions",
      title: "Переходы и смысл",
      lines: [
        "Эмиграция и жизнь между странами",
        "Смена работы или её потеря",
        "Становление родителем",
        "Старение, время и конечность",
        "«Это правда моя жизнь?»",
      ],
      own: "feelings-map",
      session: {
        title: "Индивидуальная сессия",
        description:
          "До десяти встреч вокруг одного вопроса или дольше, если речь о жизни в целом.",
      },
    },
  ],
};
