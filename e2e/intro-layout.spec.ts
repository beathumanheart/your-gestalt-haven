import { test, expect } from "@playwright/test";

/**
 * The portrait stands beside the title at every width.
 *
 * It used to drop under the text below 1024px, which is every phone, every
 * tablet held upright and a small browser window. Genia asked for it beside
 * the text everywhere. Russian is measured as well because «Пространство,»
 * is one long word: too large a title runs under the photo instead of
 * wrapping.
 *
 * Made to fail by giving `.intro` a single column in src/index.css.
 */
const WIDTHS = [320, 375, 430, 600, 720, 820, 1024, 1440];
const ROUTES = ["/en", "/ru", "/en/about", "/ru/about", "/en/take/course", "/ru/take/emigration"];

for (const route of ROUTES) {
  test(`the picture stays beside the title on ${route}`, async ({ page }) => {
    await page.goto(route, { waitUntil: "load" });
    await expect(page.locator(".intro-photo")).toBeVisible();

    for (const width of WIDTHS) {
      await page.setViewportSize({ width, height: 800 });
      const m = await page.evaluate(() => {
        const title = document.querySelector(".intro-title")!;
        // The words themselves, not their box: a word too long for its
        // column spills out of the box without widening it.
        const range = document.createRange();
        range.selectNodeContents(title);
        const text = range.getBoundingClientRect();
        const photo = document.querySelector(".intro-photo")!.getBoundingClientRect();
        return {
          shareRow: photo.top < text.bottom && text.top < photo.bottom,
          apart: photo.left >= text.right || photo.right <= text.left,
          photoWidth: photo.width,
        };
      });
      expect(m.shareRow, `the picture is above or below the title at ${width}px`).toBe(true);
      expect(m.apart, `the title runs into the picture at ${width}px`).toBe(true);
      expect(m.photoWidth, `the picture is too small to see at ${width}px`).toBeGreaterThan(80);
    }
  });
}
