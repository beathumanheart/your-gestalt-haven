/**
 * Books recommended to clients in "The first session" (/take/first-session).
 *
 * Links go to where a reader can get the English edition. The site does not
 * host the books: both, and their Russian translations, are in copyright.
 * The Russian article names the Russian editions without a link.
 *
 * Verified Dec 2026:
 *   - Bud Feder, "Peeling the Onion: A Gestalt Therapy Manual for Clients"
 *     (1982, revised 1992), ISBN 0966310918.
 *   - James Oldham, Tony Key, Yaro Starak, "Risking Being Alive" (1978),
 *     reissued 2021, ISBN 9781716271908.
 */
export const BOOK_URLS = {
  feder: "https://www.amazon.com/dp/0966310918",
  starak: "https://www.amazon.com/dp/1716271908",
} as const;
