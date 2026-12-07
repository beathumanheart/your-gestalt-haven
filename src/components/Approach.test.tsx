import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import Approach from "./Approach";
import { approachEN, approachRU } from "@/content/approach";

vi.mock("@/contexts/LanguageContext", () => ({
  useLanguage: vi.fn(() => ({ language: "en" })),
}));

import { useLanguage } from "@/contexts/LanguageContext";

describe("Approach section", () => {
  it("renders the English text under the #approach anchor", () => {
    const { container } = render(<Approach />);
    expect(container.querySelector("section#approach")).not.toBeNull();
    for (const p of approachEN.paragraphs) expect(screen.getByText(p)).toBeInTheDocument();
  });

  it("renders the Russian text when the language is ru", () => {
    (useLanguage as ReturnType<typeof vi.fn>).mockReturnValue({ language: "ru" });
    render(<Approach />);
    for (const p of approachRU.paragraphs) expect(screen.getByText(p)).toBeInTheDocument();
  });
});
