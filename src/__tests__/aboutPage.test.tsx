/**
 * What the redesign folded away must still be in the document.
 *
 * Training, ethics and three of the four topics are out of a reader's first
 * view on purpose. They have to stay in the HTML all the same: the page is
 * prerendered, so anything React does not render while closed is missing for
 * search engines and assistants, and the credentials in the structured data
 * would then describe something the page does not say. A tidy-up that swaps
 * `<details>` for the Radix accordion, or renders only the chosen topic, is
 * exactly that regression.
 *
 * Made to fail by rendering only the selected panel in Topics.tsx, and by
 * dropping the closed sections in Credentials.tsx.
 */
import { fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";

const language = vi.hoisted(() => ({ current: "en" as "en" | "ru" }));
const rows = vi.hoisted(() => ({ current: [] as unknown[] }));

vi.mock("@/contexts/LanguageContext", () => ({
  useLanguage: () => ({
    language: language.current,
    langPath: (p: string) => `/${language.current}${p}`,
    setLanguage: vi.fn(),
  }),
}));
vi.mock("@/hooks/useAvailability", () => ({
  useSessionTypes: () => ({ sessionTypes: rows.current, loading: false }),
}));

import Credentials from "@/components/Credentials";
import Topics from "@/components/Topics";
import { credentialsEN, credentialsRU } from "@/content/credentials";
import { topicsEN, topicsRU } from "@/content/topics";

const inRouter = (ui: React.ReactElement) => render(<MemoryRouter>{ui}</MemoryRouter>);

beforeEach(() => {
  language.current = "en";
  rows.current = [];
});

describe.each([
  ["en", credentialsEN, topicsEN],
  ["ru", credentialsRU, topicsRU],
] as const)("folded content in %s", (lang, credentials, topics) => {
  beforeEach(() => {
    language.current = lang;
  });

  it("keeps every credential in the document while closed", () => {
    const { container } = inRouter(<Credentials />);
    const sections = container.querySelectorAll("details");
    expect(sections).toHaveLength(3);
    sections.forEach((d) => expect(d.open).toBe(false));

    const items = [
      ...credentials.training.items,
      ...credentials.education.items,
      ...credentials.ethics.items,
      ...credentials.clinical.items,
    ];
    expect(items.length).toBeGreaterThan(5);
    for (const item of items) expect(container.textContent).toContain(item.text);
  });

  it("keeps every topic in the document while one is shown", () => {
    const { container } = inRouter(<Topics />);
    expect(topics.topics.length).toBe(4);
    for (const topic of topics.topics) {
      for (const line of topic.lines) expect(container.textContent).toContain(line);
      expect(container.textContent).toContain(topic.session.description);
    }
    expect(screen.getAllByRole("tabpanel")).toHaveLength(1);
  });

  it("gives every topic something to do alone, with a link", () => {
    const { container } = inRouter(<Topics />);
    const panels = [...container.querySelectorAll('[role="tabpanel"]')];
    expect(panels).toHaveLength(4);
    for (const panel of panels) {
      expect(panel.textContent).toContain(topics.ownLabel);
      expect(panel.querySelectorAll("a")).toHaveLength(2);
    }
  });
});

describe("the topic tabs", () => {
  it("opens the chosen topic and closes the one before", () => {
    inRouter(<Topics />);
    const second = screen.getByRole("tab", { name: topicsEN.topics[1].title });
    fireEvent.click(second);

    expect(second).toHaveAttribute("aria-selected", "true");
    expect(within(screen.getByRole("tabpanel")).getByText(topicsEN.topics[1].lines[0])).toBeVisible();
    expect(screen.getByText(topicsEN.topics[0].lines[0])).not.toBeVisible();
  });

  it("moves with the arrow keys and wraps round", () => {
    inRouter(<Topics />);
    fireEvent.keyDown(screen.getByRole("tablist"), { key: "ArrowLeft" });
    const last = screen.getByRole("tab", { name: topicsEN.topics[3].title });
    expect(last).toHaveFocus();
    expect(last).toHaveAttribute("aria-selected", "true");
  });

  it("states a price only when the database publishes one", () => {
    const { unmount } = inRouter(<Topics />);
    expect(screen.getByRole("tabpanel").textContent).not.toMatch(/€/);
    unmount();

    rows.current = [
      { show_price: true, pricing_type: "solidarity", min_price: 45, max_price: 95, currency: "EUR" },
    ];
    inRouter(<Topics />);
    expect(screen.getByRole("tabpanel")).toHaveTextContent("€45–95");
  });
});
