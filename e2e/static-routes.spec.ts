import { test, expect } from "@playwright/test";

/**
 * The site is a client-rendered SPA on a host with no rewrite rules, so for a
 * long time every route but "/" was served as the SPA fallback — the right
 * page to a reader, an HTTP 404 to a crawler. Every URL in the sitemap was one
 * of those, which is why only the homepage was ever indexed.
 *
 * The build now writes a real file at each indexable path. These tests use the
 * `request` fixture rather than `page` on purpose: it does not run JavaScript,
 * so it sees what a crawler sees before deciding whether to render anything —
 * the served head, not the head React installs later.
 *
 * ⚠️ Status codes prove nothing here. `vite preview` answers 200 for every
 * path, real file or not, so an `expect(status).toBe(200)` would pass even if
 * the build wrote no files at all — which is the whole bug these tests exist
 * to catch. The discriminator is the served *head*: a path with no file of
 * its own falls back to 404.html and carries the English homepage's title,
 * so asserting each route's own title is what distinguishes a real file from
 * the fallback. The status itself is only checkable against the real host,
 * and is recorded in issue #48.
 */

const INDEXABLE = [
  { path: "/en", title: "Gestalt Counsellor Online in English &amp; Russian | Genia" },
  { path: "/ru", title: "Гештальт-терапевт онлайн | Евгения Осколкова" },
  { path: "/en/take", title: "Take with you — free material | Human Heart" },
  { path: "/ru/take", title: "Материалы — бесплатно | Human Heart" },
  {
    path: "/en/take/feelings-map",
    title: "What is going on with me — a map of feelings | Human Heart",
  },
  {
    path: "/ru/take/feelings-map",
    title: "Что со мной происходит — карта чувств | Human Heart",
  },
  {
    path: "/en/take/first-session",
    title: "The first session: what it costs and how it goes | Human Heart",
  },
  {
    path: "/ru/take/first-session",
    title: "Первая встреча: сколько стоит и как проходит | Human Heart",
  },
  { path: "/en/letter", title: "The monthly letter | Human Heart" },
  { path: "/en/offer-agreement", title: "Offer Agreement | Human Heart" },
  { path: "/ru/offer-agreement", title: "Договор оферты | Human Heart" },
];

/** The head every un-generated path falls back to, i.e. 404.html's. */
const FALLBACK_TITLE = "Gestalt Counsellor Online in English &amp; Russian | Genia";

test.describe("indexable routes are served, not faked", () => {
  for (const { path, title } of INDEXABLE) {
    test(`${path} is served from its own file`, async ({ request }) => {
      const html = await (await request.get(path)).text();

      expect(html).toContain(`<title>${title}</title>`);
      expect(html).toContain(
        `<link rel="canonical" href="https://humanheart.life${path}" />`,
      );
      expect(html).toContain(`<html lang="${path.startsWith("/ru") ? "ru" : "en"}">`);
    });
  }

  test("a path with no file of its own falls back to the homepage head", async ({ request }) => {
    // The negative control the assertions above depend on. If this ever
    // returned a route's own head, the fallback would be indistinguishable
    // from a generated file and every test here would be vacuous.
    const html = await (await request.get("/en/not-a-generated-route")).text();

    expect(html).toContain(`<title>${FALLBACK_TITLE}</title>`);
    expect(html).not.toContain("Take with you");
  });

  test("a Russian route does not serve the English fallback head", async ({ request }) => {
    // The exact failure before this work: /ru/take existed only as a fallback,
    // so it was served with the English homepage's title and description.
    const html = await (await request.get("/ru/take")).text();

    expect(html).not.toContain(FALLBACK_TITLE);
    expect(html).toContain('<html lang="ru">');
    expect(html).toContain('<meta property="og:locale" content="ru_RU" />');
  });

  test("a booking page carries the session's own title, from the database", async ({ request }) => {
    const html = await (await request.get("/en/book/individual-therapy")).text();

    expect(html).toContain("<title>Individual Counselling Online | Genia, Human Heart</title>");
    expect(html).toContain(
      '<link rel="canonical" href="https://humanheart.life/en/book/individual-therapy" />',
    );
  });
});

test.describe("the plain address", () => {
  test("/ carries the homepage's text and points at /en", async ({ request }) => {
    const html = await (await request.get("/")).text();

    expect(html).toContain('<link rel="canonical" href="https://humanheart.life/en" />');
    expect(html).toContain('hreflang="ru" href="https://humanheart.life/ru"');
    expect(html).toContain("<!-- prerendered -->");
    expect(html).toContain("A Space for You");
  });

  test("404.html is the bare app, with nothing of the homepage's", async ({ request }) => {
    // Served for /admin and the private /s/ and /c/ links, so a canonical or
    // a body here would be claimed by every one of them.
    const html = await (await request.get("/404.html")).text();

    expect(html).toContain('<div id="root"></div>');
    expect(html).not.toContain('rel="canonical"');
  });
});

test.describe("the language switch", () => {
  test("is a link to the same page in the other language, in the served HTML", async ({
    request,
  }) => {
    const en = await (await request.get("/en/take")).text();
    const ru = await (await request.get("/ru/take")).text();

    expect(en).toMatch(/<a [^>]*href="\/ru\/take"[^>]*>RU<\/a>/);
    expect(ru).toMatch(/<a [^>]*href="\/en\/take"[^>]*>EN<\/a>/);
  });
});

test.describe("the SPA still routes on the real paths", () => {
  test("a generated page hydrates into the app, not the 404 view", async ({ page }) => {
    await page.goto("/ru/take/feelings-map");

    await expect(page.getByText("404", { exact: true })).toHaveCount(0);
    await expect(page).toHaveTitle("Что со мной происходит — карта чувств | Human Heart");
  });

  test("the app never links to a trailing-slash URL", async ({ page }) => {
    // Only /en.html is written, so /en/ has no file and would 404 on the real
    // host. langPath("/") must therefore produce /en, not /en/ — the footer
    // wordmark and every "back to home" link go through it.
    await page.goto("/en/take");

    const homeHrefs = await page
      .locator('a[href$="/en/"], a[href$="/ru/"]')
      .count();
    expect(homeHrefs).toBe(0);
  });

  test("a route with no generated file still falls back to the SPA", async ({ page }) => {
    // /feeling redirects to the map and is deliberately not in the sitemap, so
    // it has no file of its own and must still work for a reader.
    await page.goto("/en/feeling");

    await expect(page.getByText("404", { exact: true })).toHaveCount(0);
  });
});

/**
 * Prerendering: the body must carry the page's content, not just its head.
 *
 * #49 made every route a real file with a correct <head>, and left the body an
 * empty #root — so Google had nothing to rank and crawlers that do not run
 * JavaScript saw nothing. These assertions are on the *served bytes*, with no
 * JavaScript executed, which is the only place the distinction shows.
 *
 * They also catch a build that skipped prerendering: PRERENDER=0 exists for a
 * quick local build and would otherwise ship empty pages silently.
 */
test.describe("prerendered bodies", () => {
  const withoutJs = async (request: import("@playwright/test").APIRequestContext, path: string) =>
    (await request.get(path)).text();

  /** Strip tags so an assertion cannot be satisfied by markup alone. */
  const visibleText = (html: string) => {
    const body = html.match(/<div id="root">([\s\S]*?)<\/div>\s*<!-- prerendered -->/);
    if (!body) return "";
    return body[1]
      .replace(/<script[\s\S]*?<\/script>/g, " ")
      .replace(/<style[\s\S]*?<\/style>/g, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  };

  test("the homepage serves its copy without running JavaScript", async ({ request }) => {
    const text = visibleText(await withoutJs(request, "/en"));

    // Substantial, and specifically the page's own words rather than boilerplate.
    expect(text.length, "the homepage body is empty or not prerendered").toBeGreaterThan(2000);
    expect(text).toContain("Gestalt");
  });

  test("the Russian homepage serves Russian copy, not the English fallback", async ({ request }) => {
    const text = visibleText(await withoutJs(request, "/ru"));

    expect(text.length).toBeGreaterThan(2000);
    // Counted, not matched as a run: no Russian word is 20 letters long, so a
    // {20,} pattern never matches however Russian the page is.
    const cyrillic = (text.match(/[А-Яа-яЁё]/g) ?? []).length;
    expect(cyrillic, "the Russian homepage body is not in Russian").toBeGreaterThan(1500);
    expect(text).not.toContain("A Space for You");
  });

  test("a booking page serves the session's name and description from the database", async ({
    request,
  }) => {
    const text = visibleText(await withoutJs(request, "/en/book/individual-therapy"));

    expect(text).toContain("Individual Therapy");
    // And it is not the loading state: skeletons carry no words.
    expect(text.length, "looks like a prerendered skeleton rather than content").toBeGreaterThan(400);
  });

  test("no route ships a loading skeleton", async ({ request }) => {
    // A page prerendered too early says nothing while looking like it renders.
    for (const path of ["/en", "/ru", "/en/take", "/en/book/individual-therapy"]) {
      const html = await withoutJs(request, path);
      const skeletons = (html.match(/animate-pulse(?!-soft)/g) ?? []).length;
      expect(skeletons, `${path} was prerendered mid-load`).toBe(0);
    }
  });

  test("every indexable route is prerendered, not just the ones checked above", async ({
    request,
  }) => {
    for (const { path } of INDEXABLE) {
      const html = await withoutJs(request, path);
      expect(html, `${path} has no prerendered body`).toContain("<!-- prerendered -->");
      expect(visibleText(html).length, `${path} prerendered an empty body`).toBeGreaterThan(200);
    }
  });
});

/**
 * The offer must be in the served bytes, and exist exactly once after mount.
 *
 * Before this, <ServiceJsonLd> injected the Service node through Helmet after
 * the app started, so it was absent from the HTML entirely: Google saw it
 * after rendering, a crawler that does not run JavaScript never did.
 */
test.describe("the per-session offer", () => {
  const nodes = (html: string) =>
    [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
      .map((m) => {
        try {
          return JSON.parse(m[1]);
        } catch {
          return {};
        }
      });

  test("is in the HTML a non-JS crawler receives", async ({ request }) => {
    const html = await (await request.get("/en/book/individual-therapy")).text();
    const service = nodes(html).find((n) => n["@type"] === "Service");

    expect(service, "no Service node in the served HTML").toBeTruthy();
    expect(service.offers).toMatchObject({
      "@type": "AggregateOffer",
      lowPrice: "60",
      highPrice: "100",
      priceCurrency: "EUR",
    });
    expect(service.name).toBe("Individual Therapy");
  });

  test("is present on every booking page, because every session publishes a price", async ({
    request,
  }) => {
    // What this asserts is live data, so it is deliberately not the place the
    // show_price *rule* is pinned — that belongs in serviceNode.test.tsx,
    // where a withheld row can be constructed. An earlier version of this
    // test named bioethical-consultation as the unpriced example and broke the
    // day it was put on the scale, which is the hazard of asserting a rule
    // against a row someone can edit.
    const sitemap = await (await request.get("/sitemap.xml")).text();
    const bookingPaths = [...sitemap.matchAll(/<loc>https:\/\/humanheart\.life(\/en\/book\/[^<]+)<\/loc>/g)]
      .map((m) => m[1]);

    expect(bookingPaths.length, "no booking pages in the sitemap").toBeGreaterThan(0);

    for (const path of bookingPaths) {
      const service = nodes(await (await request.get(path)).text()).find(
        (n) => n["@type"] === "Service",
      );
      expect(service, `${path} has no Service node`).toBeTruthy();
      expect(service.offers, `${path} publishes no offer`).toMatchObject({
        priceCurrency: "EUR",
      });
    }
  });

  test("is not on pages that describe no session", async ({ request }) => {
    const html = await (await request.get("/en")).text();
    expect(nodes(html).some((n) => n["@type"] === "Service")).toBe(false);
    expect(html).not.toContain("data-service-node");
  });

  test("exists exactly once after the app mounts", async ({ page }) => {
    // The whole point of replacing rather than appending: two AggregateOffers
    // for one Service with different prices is worse than one stale offer.
    await page.goto("/en/book/individual-therapy", { waitUntil: "load" });
    await page.waitForTimeout(1500);

    const found = await page.evaluate(() => {
      const all = [...document.querySelectorAll('script[type="application/ld+json"]')];
      const services = all
        .map((s) => {
          try {
            return JSON.parse(s.textContent ?? "{}");
          } catch {
            return {};
          }
        })
        .filter((d) => d["@type"] === "Service");
      return {
        services: services.length,
        marked: all.filter((s) => s.hasAttribute("data-service-node")).length,
        attr: all.find((s) => s.hasAttribute("data-service-node"))?.getAttribute("data-service-node"),
      };
    });

    expect(found.services, "duplicate Service nodes after mount").toBe(1);
    expect(found.marked).toBe(1);
    // "runtime" proves the component adopted the build's node rather than
    // leaving it and adding its own.
    expect(found.attr).toBe("runtime");
  });
});

/**
 * The worksheet is English-only, which is new: every other route exists in
 * both languages, and the build now has to be told when one does not.
 */
test.describe("an English-only route", () => {
  test("is served with its own head", async ({ request }) => {
    const html = await (await request.get("/en/take/automatic-yes")).text();

    expect(html).toContain(
      "<title>The automatic yes — a worksheet on people-pleasing | Human Heart</title>",
    );
    expect(html).toContain(
      '<link rel="canonical" href="https://humanheart.life/en/take/automatic-yes" />',
    );
  });

  test("claims no Russian alternate it cannot honour", async ({ request }) => {
    const html = await (await request.get("/en/take/automatic-yes")).text();

    expect(html).not.toContain('hreflang="ru"');
    expect(html).not.toContain("og:locale:alternate");
    // x-default belongs on the only page there is.
    expect(html).toContain(
      '<link rel="alternate" hreflang="x-default" href="https://humanheart.life/en/take/automatic-yes" />',
    );
  });

  test("has no generated file in the language it does not exist in", async ({ request }) => {
    // The SPA fallback still answers, and redirects the reader to English —
    // but the head it serves is the fallback's, not a Russian page's.
    const html = await (await request.get("/ru/take/automatic-yes")).text();
    expect(html).not.toContain("<!-- prerendered -->");
  });

  test("appears once in the sitemap, English only", async ({ request }) => {
    const xml = await (await request.get("/sitemap.xml")).text();

    expect(xml).toContain("<loc>https://humanheart.life/en/take/automatic-yes</loc>");
    expect(xml).not.toContain("<loc>https://humanheart.life/ru/take/automatic-yes</loc>");
  });

  test("serves the worksheet's words without JavaScript", async ({ request }) => {
    const html = await (await request.get("/en/take/automatic-yes")).text();
    const body = html.match(/<div id="root">([\s\S]*?)<\/div>\s*<!-- prerendered -->/);

    expect(body, "the worksheet was not prerendered").toBeTruthy();
    expect(body![1]).toContain("automatic");
    expect(body![1].length).toBeGreaterThan(10000);
  });
});

/**
 * The letter page, and the footer item that opens the dialog.
 *
 * The page is the half of this feature that has to exist as a real document:
 * it is what a link to "the monthly letter" can point at, and the only part a
 * crawler will ever see. The dialog is the half that must never appear on its
 * own — asserted in the browser here, because a real page has the timers,
 * scrolling and pointer events that jsdom does not.
 */
test.describe("the monthly letter", () => {
  test("the page is served with its own words, before any JavaScript runs", async ({ request }) => {
    const html = await (await request.get("/en/letter")).text();
    const body = html.match(/<div id="root">([\s\S]*?)<\/div>\s*<!-- prerendered -->/);

    expect(body, "the letter page was not prerendered").toBeTruthy();
    // What it is, not just that a form exists.
    expect(body![1]).toContain("One longer piece a month");
    expect(body![1]).toContain("Gestalt Counsellor");
  });

  test("claims no Russian alternate, because there is no Russian letter", async ({ request }) => {
    const html = await (await request.get("/en/letter")).text();

    expect(html).not.toContain('hreflang="ru"');
    expect(html).not.toContain("og:locale:alternate");
    expect(html).toContain(
      '<link rel="alternate" hreflang="x-default" href="https://humanheart.life/en/letter" />',
    );
  });

  test("the footer item opens the dialog, and only on a click", async ({ page }) => {
    await page.goto("/en");

    const dialog = page.getByRole("dialog");

    // Everything that would open it by itself: a long wait, scrolling the
    // whole page, and the pointer leaving the top of the viewport.
    await page.mouse.wheel(0, 20000);
    await page.mouse.move(400, 0);
    await page.mouse.move(400, -5).catch(() => {});
    await page.waitForTimeout(6000);
    await expect(dialog, "the dialog opened without being asked for").toHaveCount(0);

    await page.getByRole("button", { name: "The monthly letter" }).click();
    await expect(dialog).toBeVisible();
    await expect(page.getByRole("dialog").getByLabel(/email/i)).toBeVisible();
  });

  test("the dialog closes on Escape and gives the page its scroll back", async ({ page }) => {
    await page.goto("/en");
    await page.getByRole("button", { name: "The monthly letter" }).click();
    await expect(page.getByRole("dialog")).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);
    // A page that cannot be scrolled after a dialog closes is the bug this
    // catches; the restore lives in the effect cleanup, not the button.
    expect(await page.evaluate(() => document.body.style.overflow)).not.toBe("hidden");
  });

  test("a Russian reader is offered the English page, not a form", async ({ page }) => {
    await page.goto("/ru");

    const item = page.getByRole("link", { name: "The monthly letter" });
    await expect(item).toHaveAttribute("href", "/en/letter");
    await item.click();
    await expect(page).toHaveURL(/\/en\/letter$/);
  });

  test("/ru/letter sends the reader to the English page", async ({ page }) => {
    await page.goto("/ru/letter");
    await expect(page).toHaveURL(/\/en\/letter$/);
  });
});

/**
 * "The first session" — the shelf's first bilingual article.
 *
 * The head sweep above covers its title and canonical in both languages. What
 * is left is the part a head cannot show: that the served bytes carry the
 * article's own words, in the right language, before any JavaScript runs.
 */
test.describe("the first-session article", () => {
  const CASES = [
    { path: "/en/take/first-session", lang: "en", opener: "What it costs", other: "Сколько стоит" },
    { path: "/ru/take/first-session", lang: "ru", opener: "Сколько стоит", other: "What it costs" },
  ] as const;

  for (const { path, lang, opener, other } of CASES) {
    test(`${path} serves its own words without JavaScript`, async ({ request }) => {
      const html = await (await request.get(path)).text();
      const body = html.match(/<div id="root">([\s\S]*?)<\/div>\s*<!-- prerendered -->/);

      expect(body, `${path} was not prerendered`).toBeTruthy();
      expect(body![1], `${path} is missing its first heading`).toContain(opener);
      // And it is this language's article, not the other one's.
      expect(body![1], `${path} served the other language's text`).not.toContain(other);
      // Substantial: the whole article, not just a heading.
      expect(body![1].length, `${path} looks truncated`).toBeGreaterThan(4000);
    });

    test(`${path} declares the right lang on <html>`, async ({ request }) => {
      // Russian prose under lang="en" is an accessibility fault, and it is
      // invisible in a browser — only the served bytes show it.
      const html = await (await request.get(path)).text();
      expect(html).toContain(`<html lang="${lang}">`);
    });

    test(`${path} offers nothing to fill in`, async ({ request }) => {
      // The page is reading. Asserted on the served markup so a form added
      // later is caught even if it only appears after hydration.
      const html = await (await request.get(path)).text();
      const body = html.match(/<div id="root">([\s\S]*?)<\/div>\s*<!-- prerendered -->/)![1];

      expect(body).not.toContain("<input");
      expect(body).not.toContain("<textarea");
      expect(body).not.toContain("<form");
    });
  }

  test("both languages are in the sitemap", async ({ request }) => {
    const xml = await (await request.get("/sitemap.xml")).text();

    expect(xml).toContain("<loc>https://humanheart.life/en/take/first-session</loc>");
    expect(xml).toContain("<loc>https://humanheart.life/ru/take/first-session</loc>");
  });

  test("each shelf links to the article in its own language", async ({ page }) => {
    for (const { path, lang } of CASES) {
      await page.goto(`/${lang}/take`);
      const card = page.locator(`a[href="${path}"]`);
      await expect(card, `/${lang}/take does not link to ${path}`).toHaveCount(1);
    }
  });

  test("the article's links resolve, and Telegram is the configured handle", async ({ page }) => {
    await page.goto("/ru/take/first-session");

    // Scoped to the article's text column: the footer links to the agreement
    // and publishes the address too, so an unscoped count matches both.
    const article = page.locator(".fs-col");

    // The Russian article must reach the Russian agreement.
    await expect(article.locator('a[href="/ru/offer-agreement"]')).toHaveCount(1);
    await expect(article.locator('a[href="mailto:be@humanheart.life"]')).toHaveCount(1);
    await expect(article.locator('a[href*="t.me/"]')).toHaveCount(1);
  });
});
