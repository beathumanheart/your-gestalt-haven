import { test, expect } from "@playwright/test";

/**
 * The header row must fit at every width, in both languages.
 *
 * The RU row is the widest. Between 768 and 1023px it used to overflow:
 * "Обо мне" wrapped onto two lines and the "Написать мне" button was pushed
 * past the right edge of the screen. Nothing failed, because nothing
 * measured it. This measures it.
 */
const WIDTHS = [375, 640, 768, 900, 1023, 1024, 1280, 1440];

for (const lang of ["en", "ru"] as const) {
  for (const width of WIDTHS) {
    test(`header fits at ${width}px (${lang})`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(`/${lang}`);

      const header = page.locator("header nav").first();
      await expect(header).toBeVisible();

      const buttons = header.locator("button:visible, a:visible");
      const count = await buttons.count();
      // Not a pass by absence: the logo, and either the CTA or the menu
      // button, are always there.
      expect(count).toBeGreaterThanOrEqual(2);

      for (let i = 0; i < count; i++) {
        const box = await buttons.nth(i).boundingBox();
        expect(box, `button ${i} has no box`).not.toBeNull();
        const label = (await buttons.nth(i).innerText()).trim() || `button ${i}`;
        expect(box!.x, `"${label}" starts off-screen`).toBeGreaterThanOrEqual(0);
        expect(box!.x + box!.width, `"${label}" runs past the right edge`).toBeLessThanOrEqual(width);
        // One line of text-sm is ~20px; a wrapped link is ~40px.
        expect(box!.height, `"${label}" wraps onto two lines`).toBeLessThan(56);
      }

      // Text links in the row must stay on one line.
      const links = header.locator("div.col-start-2 a:visible");
      expect(await links.count(), "the text links appear from 1024px").toBe(width >= 1024 ? 4 : 0);
      for (let i = 0; i < (await links.count()); i++) {
        const box = await links.nth(i).boundingBox();
        // A 44px target around one line; two lines of it are 48px and up.
        expect(box!.height, `nav link ${i} wraps`).toBeLessThanOrEqual(45);
      }

      // They do not wrap, so a row too long shows as a collision with the
      // logo or the language switcher instead.
      if (width >= 1024) {
        const logo = (await header.locator("button:visible").first().boundingBox())!;
        const row = (await header.locator("div.col-start-2").boundingBox())!;
        const first = (await links.first().boundingBox())!;
        const last = (await links.last().boundingBox())!;
        expect(first.x, "the links run into the logo").toBeGreaterThan(logo.x + logo.width);
        expect(last.x + last.width, "the links run into the switcher").toBeLessThanOrEqual(row.x + row.width + 1);
      }
    });
  }
}
