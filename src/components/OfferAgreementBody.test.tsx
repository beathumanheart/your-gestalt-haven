/**
 * The offer agreement points clients to "The first session" article.
 *
 * Pinned: the link exists in both languages, reaches this language's article,
 * and opens in a new tab only inside the booking modal, where following it in
 * the same tab would lose the booking form. Made to fail before being trusted
 * (link removed; langPath bypassed; flag ignored), per docs/writing-guards.md.
 */
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import OfferAgreementBody from "@/components/OfferAgreementBody";
import { offerAgreementEN, offerAgreementRU } from "@/content/offerAgreement";
import { useLanguage } from "@/contexts/LanguageContext";

vi.mock("@/contexts/LanguageContext", () => ({ useLanguage: vi.fn() }));

const renderBody = (language: "en" | "ru", linksInNewTab = false) => {
  (useLanguage as ReturnType<typeof vi.fn>).mockReturnValue({
    language,
    langPath: (path: string) => `/${language}${path === "/" ? "" : path}`,
    setLanguage: vi.fn(),
  });
  return render(
    <MemoryRouter>
      <OfferAgreementBody
        content={language === "ru" ? offerAgreementRU : offerAgreementEN}
        linksInNewTab={linksInNewTab}
      />
    </MemoryRouter>,
  );
};

afterEach(cleanup);

describe("the agreement's link to the first-session article", () => {
  for (const [language, name] of [
    ["en", "The first session"],
    ["ru", "«Первая встреча»"],
  ] as const) {
    it(`${language}: links to this language's article, same tab on the page`, () => {
      renderBody(language);
      const link = screen.getByRole("link", { name });
      expect(link).toHaveAttribute("href", `/${language}/take/first-session`);
      expect(link).not.toHaveAttribute("target");
    });

    it(`${language}: opens a new tab inside the booking modal`, () => {
      renderBody(language, true);
      const link = screen.getByRole("link", { name });
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    });
  }
});
