import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { LanguageProvider } from "@/contexts/LanguageContext";
import LanguageSwitcher from "./LanguageSwitcher";

const hrefsAt = (path: string) => {
  const switcher = (
    <LanguageProvider>
      <LanguageSwitcher />
    </LanguageProvider>
  );
  const { unmount } = render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/" element={switcher} />
        <Route path="/:lang/*" element={switcher} />
      </Routes>
    </MemoryRouter>,
  );
  const result = {
    en: screen.getByRole("link", { name: "English" }).getAttribute("href"),
    ru: screen.getByRole("link", { name: "Русский" }).getAttribute("href"),
    current: screen.getAllByRole("link").find((a) => a.getAttribute("aria-current"))?.textContent,
  };
  unmount();
  return result;
};

describe("LanguageSwitcher", () => {
  it("links to the same page in each language", () => {
    expect(hrefsAt("/ru/take/first-session")).toEqual({
      en: "/en/take/first-session",
      ru: "/ru/take/first-session",
      current: "RU",
    });
  });

  it("never links to a trailing slash", () => {
    for (const path of ["/", "/en", "/en/"]) {
      expect(hrefsAt(path)).toEqual({ en: "/en", ru: "/ru", current: "EN" });
    }
  });

  it("leads to the Russian homepage from a page written only in English", () => {
    expect(hrefsAt("/en/privacy")).toMatchObject({ en: "/en/privacy", ru: "/ru" });
  });
});
