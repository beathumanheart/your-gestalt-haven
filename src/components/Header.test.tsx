import { render, screen, fireEvent, within } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import Header from "./Header";
import { MemoryRouter } from "react-router-dom";
import { ctaLabel, navigationEN, navigationRU } from "@/content/navigation";

// ── Mocks ──────────────────────────────────────────────────────

const mockNavigate = vi.fn();

vi.mock("react-router-dom", async (importOriginal) => ({
  ...(await importOriginal<typeof import("react-router-dom")>()),
  useNavigate: () => mockNavigate,
}));

vi.mock("@/contexts/LanguageContext", () => ({
  useLanguage: vi.fn(() => ({
    language: "en",
    langPath: (path: string) => `/en${path}`,
  })),
}));

vi.mock("./LanguageSwitcher", () => ({ default: () => null }));

vi.mock("@/hooks/useBookingAnalytics", () => ({
  trackBookNowClick: vi.fn(),
}));

import { useLanguage } from "@/contexts/LanguageContext";

beforeEach(() => {
  vi.clearAllMocks();
  (useLanguage as ReturnType<typeof vi.fn>).mockReturnValue({
    language: "en",
    langPath: (path: string) => `/en${path}`,
  });
});

const renderHeader = () =>
  render(
    <MemoryRouter>
      <Header />
    </MemoryRouter>,
  );

// ── Navigation ──────────────────────────────────────────────────

describe("Header – navigation", () => {
  it("links every nav item to its place, as a real link", () => {
    renderHeader();
    const nav = screen.getByRole("navigation", { name: navigationEN.navLabel });

    expect(navigationEN.navItems.length).toBeGreaterThan(0);
    for (const item of navigationEN.navItems) {
      expect(within(nav).getByRole("link", { name: item.label })).toHaveAttribute(
        "href",
        `/en${item.path}`,
      );
    }
  });

  it("clicking the contact CTA navigates to /#contact", () => {
    renderHeader();
    const bookButtons = screen.getAllByRole("button", { name: ctaLabel(navigationEN) });
    fireEvent.click(bookButtons[0]);
    expect(mockNavigate).toHaveBeenCalledWith("/en/#contact");
  });

  it("uses the Russian labels and paths in Russian", () => {
    (useLanguage as ReturnType<typeof vi.fn>).mockReturnValue({
      language: "ru",
      langPath: (path: string) => `/ru${path}`,
    });
    renderHeader();
    const nav = screen.getByRole("navigation", { name: navigationRU.navLabel });
    for (const item of navigationRU.navItems) {
      expect(within(nav).getByRole("link", { name: item.label })).toHaveAttribute(
        "href",
        `/ru${item.path}`,
      );
    }
  });

  it("offers the same items in the mobile menu, and closes when one is chosen", () => {
    renderHeader();
    fireEvent.click(screen.getByRole("button", { name: /menu/i }));
    const { label } = navigationEN.navItems[0];
    expect(screen.getAllByRole("link", { name: label })).toHaveLength(2);

    fireEvent.click(screen.getAllByRole("link", { name: label })[1]);
    expect(screen.getAllByRole("link", { name: label })).toHaveLength(1);
  });
});
