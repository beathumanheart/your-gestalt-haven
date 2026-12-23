/**
 * ============================================================
 * ABOUT GENIA — THE HOMEPAGE TEASER AND THE PAGE AT /about
 * ============================================================
 * The homepage carries two short paragraphs and a link. The page carries the
 * rest: who she is, what a session is like, and, folded away, the training and
 * ethics from src/content/credentials.ts.
 *
 * Hours of training stay out of this file on purpose. A person looking for
 * help with grief does not choose by them; anyone who wants them opens the
 * section on the page, and they are in the served HTML either way.
 *
 * The surname appears in Russian only.
 * ============================================================
 */

export interface AboutContent {
  /** Homepage teaser. */
  teaserTitle: string;
  teaser: string[];
  more: string;

  /** The page. */
  title: string;
  imageAlt: string;
  lead: string;
  paragraphs: string[];
  talkTitle: string;
  talk: string[];
  knowMoreTitle: string;
  knowMoreLead: string;
}

export const aboutEN: AboutContent = {
  teaserTitle: "I walk beside you, not ahead",
  teaser: [
    "I spent over five years as a social worker in children’s hospice and palliative care. That work deepened my understanding of grief, loss and family life.",
    "I live between Belgium and Portugal. I have been in practice since 2019, with supervision every week.",
  ],
  more: "More about me",

  title: "Hello, I’m Genia",
  imageAlt: "Genia in profile beside a tree full of tangerines",
  lead: "I’m a Gestalt counsellor. I work with grief and loss, relationships of all kinds, loneliness, and questions of meaning.",
  paragraphs: [
    "I have been in practice since 2019, and spent over five years as a social worker in children’s hospice and palliative care. That work deepened my understanding of grief, loss and family life.",
    "My approach is existential and humanistic, grounded in Gestalt. I live between Belgium and Portugal, and work online in English and Russian with people across countries and time zones.",
  ],
  talkTitle: "What it is like to talk with me",
  talk: [
    "Nothing needs preparing. There is no questionnaire and no test, and I don’t diagnose. I listen and I ask.",
    "Sometimes I suggest slowing down to notice what is happening as you speak: a feeling that arrives, a breath held, a sentence that trails off.",
    "How far to go is yours to decide. Silence is fine. So are tears, and so is laughing.",
  ],
  knowMoreTitle: "If you would like to know more",
  knowMoreLead: "My training, how I am supervised, and where my work ends.",
};

export const aboutRU: AboutContent = {
  teaserTitle: "Я иду рядом, не впереди",
  teaser: [
    "Больше пяти лет я была социальным работником в детском хосписе и паллиативной помощи. Эта работа углубила моё понимание горя, утраты и семейной жизни.",
    "Живу между Бельгией и Португалией. Практикую с 2019 года, каждую неделю бываю на супервизии.",
  ],
  more: "Подробнее обо мне",

  title: "Меня зовут Евгения Осколкова",
  imageAlt: "Евгения Осколкова в профиль у дерева с мандаринами",
  lead: "Я гештальт-терапевт. Работаю с горем и утратой, с отношениями в паре, в семье, с друзьями и коллегами, с одиночеством и вопросами смысла.",
  paragraphs: [
    "Практикую с 2019 года. Больше пяти лет была социальным работником в детском хосписе и паллиативной помощи. Эта работа углубила моё понимание горя, утраты и семейной жизни.",
    "Мой подход экзистенциальный и гуманистический, с опорой на гештальт. Живу между Бельгией и Португалией, работаю онлайн на русском и английском с людьми из разных стран и часовых поясов.",
  ],
  talkTitle: "Как проходит разговор со мной",
  talk: [
    "Готовиться не нужно. Анкет и тестов нет, диагнозов я не ставлю. Я слушаю и спрашиваю.",
    "Иногда предлагаю замедлиться и заметить, что происходит, пока вы говорите: какое чувство поднялось, где замерло дыхание, на каком слове фраза оборвалась.",
    "Как далеко идти, решаете вы. Молчать можно. Плакать и смеяться тоже.",
  ],
  knowMoreTitle: "Если хочется узнать больше",
  knowMoreLead: "Где я училась, как устроена супервизия и где заканчивается моя работа.",
};
