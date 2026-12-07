/**
 * ============================================================
 * APPROACH SECTION CONTENT ("How I work")
 * ============================================================
 * Edit this file to update the text of the Approach section on the
 * homepage. Both EN and RU translations are side by side.
 *
 * The RU text is Genia's own, lightly edited. The EN text is written to
 * sit beside it, not translated word for word: on the English side the
 * work is "counselling" and the practitioner a "counsellor" (see
 * docs/terminology.md), and "feeling" is used rather than "emotion".
 * ============================================================
 */

export interface ApproachContent {
  label: string;
  title1: string;
  title2: string;
  paragraphs: string[];
}

export const approachEN: ApproachContent = {
  label: "Approach",
  title1: "How I",
  title2: "work",
  paragraphs: [
    "Counselling is shared work: a collaboration between client and counsellor. Its aim is to find ways through the difficulties that are present in the client’s life.",
    "I work in the Gestalt approach, a contemporary humanistic way of working. At its heart is a view of the person as a whole, where body, feeling and thought belong together.",
    "Gestalt work explores how a person organises their life: what they do, and what they don’t do, that keeps life arranged the way it is.",
  ],
};

export const approachRU: ApproachContent = {
  label: "Подход",
  title1: "Как я",
  title2: "работаю",
  paragraphs: [
    "Терапия — это совместная работа, сотрудничество клиента и терапевта. Цель такой работы — поиск путей разрешения тех сложностей, которые существуют в жизни клиента.",
    "Я работаю в гештальт-подходе — одном из современных направлений терапии. Основа метода — целостный подход к человеку, соединяющий телесное, эмоциональное и интеллектуальное начало.",
    "В гештальт-терапии исследуется то, каким образом человек организует свою жизнь: что он делает и чего не делает для того, чтобы жизнь была устроена именно так, как она устроена.",
  ],
};
