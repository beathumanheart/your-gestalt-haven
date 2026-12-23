/**
 * Waiting lists for courses that are not written yet.
 *
 * The rule worth guarding is consent: joining one course's list must never
 * become a subscription to the letter, on either side of the request.
 */
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter } from "react-router-dom";

const invoke = vi.hoisted(() => vi.fn());
const language = vi.hoisted(() => ({ current: "en" as "en" | "ru" }));

vi.mock("@/integrations/supabase/client", () => ({ supabase: { functions: { invoke } } }));
vi.mock("@/contexts/LanguageContext", () => ({
  useLanguage: () => ({
    language: language.current,
    langPath: (p: string) => `/${language.current}${p}`,
    setLanguage: vi.fn(),
  }),
}));

import { SOURCES, isKnownSource, refuse, waitlistReturnUrl } from "@takesignup/sources.ts";
import { STATIC_ROUTES } from "@/config/pageMetadata";
import { takeEN, takeRU } from "@/content/take";
import { waitlistEN, waitlistRU } from "@/content/waitlist";
import TakeCourse from "@/pages/TakeCourse";

const show = (slug: "course" | "emigration", at = "") =>
  render(
    <HelmetProvider>
      <MemoryRouter initialEntries={[`/x${at}`]}>
        <TakeCourse slug={slug} />
      </MemoryRouter>
    </HelmetProvider>,
  );

const join = (c: typeof waitlistEN, email = "reader@example.com") => {
  fireEvent.change(screen.getByLabelText(c.label), { target: { value: email } });
  fireEvent.click(screen.getByRole("button", { name: c.join }));
};

beforeEach(() => {
  language.current = "en";
  invoke.mockReset();
  invoke.mockResolvedValue({ data: { ok: true, waitlist: "pending" }, error: null });
});

describe("joining from a course page", () => {
  it.each([
    ["course", "waitlist-burnout", "en", waitlistEN],
    ["emigration", "waitlist-emigration", "ru", waitlistRU],
  ] as const)("%s asks for %s only, in %s", async (slug, source, lang, c) => {
    language.current = lang;
    show(slug);
    join(c);

    expect((await screen.findByText(c.pending)).getAttribute("role")).toBe("status");
    expect(invoke.mock.calls[0][1].body).toMatchObject({
      source,
      lang,
      waitlist: true,
      letter: false,
      pdf: false,
    });
    expect(isKnownSource(source)).toBe(true);
  });

  it("does not claim success when Brevo did not accept the address", async () => {
    invoke.mockResolvedValue({ data: { ok: true, waitlist: "failed" }, error: null });
    show("course");
    join(waitlistEN);

    expect(await screen.findByText(waitlistEN.error)).toBeInTheDocument();
    expect(screen.queryByText(waitlistEN.pending)).toBeNull();
    expect(screen.getByLabelText(waitlistEN.label)).toHaveValue("reader@example.com");
  });

  it("keeps the address out of analytics", () => {
    show("course");
    const field = screen.getByLabelText(waitlistEN.label);
    expect(field).toHaveClass("ph-no-capture");
    expect(field).toHaveAttribute("data-ph-no-capture");
  });

  it("says so when someone returns from the confirmation email", async () => {
    show("course", "?waitlist=confirmed");
    expect(screen.getByText(waitlistEN.confirmedTitle)).toBeInTheDocument();
    await waitFor(() => expect(screen.queryByLabelText(waitlistEN.label)).toBeNull());
  });
});

describe("the function's rules", () => {
  const ask = { pdf: false, letter: false, waitlist: false };

  it("keeps the waiting lists and the letter apart", () => {
    expect(refuse("waitlist-burnout", { ...ask, waitlist: true })).toBeNull();
    expect(refuse("waitlist-burnout", { ...ask, letter: true })).toBe("wrong-list");
    expect(refuse("waitlist-burnout", { ...ask, waitlist: true, letter: true })).toBe("wrong-list");
    expect(refuse("letter-page", { ...ask, waitlist: true })).toBe("wrong-list");
    expect(refuse("letter-page", { ...ask, letter: true })).toBeNull();
  });

  it("returns a reader to the page they came from, in their language", () => {
    expect(waitlistReturnUrl("https://humanheart.life", "waitlist-burnout", "ru")).toBe(
      "https://humanheart.life/ru/take/course?waitlist=confirmed",
    );
    expect(waitlistReturnUrl("https://humanheart.life", "waitlist-emigration", "en")).toBe(
      "https://humanheart.life/en/take/emigration?waitlist=confirmed",
    );
  });

  it("gives every waiting list a page that exists in both languages", () => {
    const lists = Object.values(SOURCES).filter((s) => s.waitlist);
    expect(lists).toHaveLength(2);
    for (const { pagePath } of lists) {
      const path = pagePath.replace("/en", "");
      const route = STATIC_ROUTES.find((r) => r.path === path);
      expect(route, `${path} gets no file`).toBeTruthy();
      expect(route!.langs, `${path} is missing in a language`).toBeUndefined();
      for (const take of [takeEN, takeRU]) {
        expect(take.items.find((i) => `/take/${i.slug}` === path)?.status).toBe("waitlist");
      }
    }
  });
});
