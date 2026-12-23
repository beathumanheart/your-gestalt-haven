import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";

/**
 * The slider on the service pages and the price line on the homepage both draw
 * the database's scale, or nothing.
 *
 * Asserted through the rendered output rather than by reading the source, and
 * both directions are covered: a published scale must appear with the right
 * bounds, and an unpublished one must leave the block out entirely rather than
 * falling back to a figure written in the component.
 */

const mockRows = vi.hoisted(() => ({ current: [] as unknown[] }));

vi.mock("@/hooks/useAvailability", () => ({
  useSessionTypes: () => ({ sessionTypes: mockRows.current, loading: false }),
}));
vi.mock("@/contexts/LanguageContext", () => ({
  useLanguage: () => ({ language: "en", setLanguage: vi.fn(), langPath: (p: string) => `/en${p}` }),
}));

import Services from "./Services";
import SolidarityScale from "./SolidarityScale";
import { servicesEN } from "@/content/services";

const solidarity = (min: number, max: number, currency = "EUR") => ({
  show_price: true,
  pricing_type: "solidarity",
  min_price: min,
  max_price: max,
  currency,
});

describe("the solidarity slider", () => {
  it("does not render while the rows publish no scale", () => {
    mockRows.current = [{ show_price: false, pricing_type: "fixed", price: null, currency: "EUR" }];
    render(<SolidarityScale />);

    expect(screen.queryByRole("slider")).toBeNull();
    // and the block's heading goes with it, rather than leaving an empty card
    expect(screen.queryByText(servicesEN.pricingLabel)).toBeNull();
  });

  it("draws the bounds the rows publish", () => {
    mockRows.current = [solidarity(40, 100)];
    render(<SolidarityScale />);

    const slider = screen.getByRole("slider");
    expect(slider).toHaveAttribute("min", "40");
    expect(slider).toHaveAttribute("max", "100");
    expect(screen.getByText(servicesEN.pricingLabel)).toBeInTheDocument();
  });

  it("starts at the bottom of the scale, not the middle", () => {
    mockRows.current = [solidarity(40, 100)];
    render(<SolidarityScale />);

    expect(screen.getByRole("slider")).toHaveValue("40");
    // The first figure a reader sees is the one that asks least of them.
    expect(screen.getAllByText("€40").length).toBeGreaterThan(0);
  });

  it("follows the rows if the scale changes, with no code edit", () => {
    mockRows.current = [solidarity(30, 120)];
    render(<SolidarityScale />);

    const slider = screen.getByRole("slider");
    expect(slider).toHaveAttribute("min", "30");
    expect(slider).toHaveAttribute("max", "120");
    expect(slider).toHaveValue("30");
  });

  it("shows the currency the rows state, not a hardcoded symbol", () => {
    mockRows.current = [solidarity(40, 100, "USD")];
    render(<SolidarityScale />);

    expect(screen.queryByText("€40")).toBeNull();
    expect(screen.getAllByText(/\$40/).length).toBeGreaterThan(0);
  });
});

const row = (over: Record<string, unknown> = {}) => ({
  id: "row-1",
  slug: "individual-therapy",
  name: "Individual therapy",
  description: "From the database.",
  duration_minutes: 50,
  ...solidarity(40, 100),
  ...over,
});

const renderServices = () =>
  render(
    <MemoryRouter>
      <Services />
    </MemoryRouter>,
  );

describe("the homepage sessions", () => {
  it("states both ends of the scale the rows publish", () => {
    mockRows.current = [row(solidarity(30, 120))];
    renderServices();

    const band = screen.getByTestId("price-band");
    expect(within(band).getByText(/€30.*€120/)).toBeInTheDocument();
    expect(band).toHaveTextContent(servicesEN.bandNote);
  });

  it("uses the currency the rows state", () => {
    mockRows.current = [row(solidarity(40, 100, "USD"))];
    renderServices();

    expect(screen.getByTestId("price-band")).toHaveTextContent(/\$40.*\$100/);
  });

  it("states no price while the rows publish none, and still lists the session", () => {
    mockRows.current = [row({ show_price: false })];
    renderServices();

    expect(screen.queryByTestId("price-band")).toBeNull();
    expect(screen.getByRole("link", { name: /Individual therapy/ })).toHaveAttribute(
      "href",
      "/en/book/individual-therapy",
    );
  });

  it("falls back to the row's own description for a session with no blurb", () => {
    mockRows.current = [row({ slug: "something-new" })];
    renderServices();

    expect(screen.getByText("From the database.")).toBeInTheDocument();
  });
});
