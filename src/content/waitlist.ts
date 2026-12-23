/**
 * ============================================================
 * WAITING LISTS FOR COURSES THAT ARE NOT WRITTEN YET
 * ============================================================
 * Course titles and their one-line descriptions live in src/content/take.ts.
 *
 * Nothing here may promise a date, a price or what a course contains: none of
 * that is decided. Joining a list is not joining the letter, and the note
 * beside the field says so.
 * ============================================================
 */

export interface WaitlistContent {
  notWritten: string;
  invitation: string;
  label: string;
  placeholder: string;
  join: string;
  sending: string;
  note: string;
  privacy: string;
  /** Accepted; the confirmation email decides the rest. */
  pending: string;
  confirmedTitle: string;
  confirmedBody: string;
  invalid: string;
  error: string;
  rateLimited: string;
  /** Leads to the material that exists already. */
  meanwhile: string;
}

export const waitlistEN: WaitlistContent = {
  notWritten: "I haven’t written it yet.",
  invitation: "Leave your email and you will be the first to know when it opens.",
  label: "Email",
  placeholder: "you@example.com",
  join: "Join the waiting list",
  sending: "Sending…",
  note: "You will get an email asking you to confirm the address. This list is only about this course, and you can leave it at any time.",
  privacy: "Privacy",
  pending: "Thank you. Please confirm your address from the email that has just been sent.",
  confirmedTitle: "You’re on the list",
  confirmedBody: "I’ll write to you when the course opens.",
  invalid: "That address doesn’t look complete yet.",
  error: "Something went wrong on the way. Please try again in a minute.",
  rateLimited: "Too many attempts from here. Please wait a few minutes and try again.",
  meanwhile: "See what is already here",
};

export const waitlistRU: WaitlistContent = {
  notWritten: "Я его ещё не написала.",
  invitation: "Оставьте почту, и вы узнаете первыми, когда он откроется.",
  label: "Почта",
  placeholder: "you@example.com",
  join: "В список ожидания",
  sending: "Отправляю…",
  note: "Придёт письмо с просьбой подтвердить адрес. Этот список только об этом курсе, выйти из него можно в любой момент.",
  privacy: "О данных (на английском)",
  pending: "Спасибо. Подтвердите, пожалуйста, адрес: письмо уже отправлено.",
  confirmedTitle: "Вы в списке",
  confirmedBody: "Я напишу вам, когда курс откроется.",
  invalid: "Кажется, адрес введён не полностью.",
  error: "Что-то пошло не так. Попробуйте, пожалуйста, ещё раз через минуту.",
  rateLimited: "Слишком много попыток. Подождите, пожалуйста, несколько минут и попробуйте снова.",
  meanwhile: "Что уже можно взять с собой",
};
