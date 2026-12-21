import { describe, it, expect } from "vitest";
import { readFileSync } from "fs";
import { resolve } from "path";
import { staticPersonNode } from "@/config/identity";
import { HOME_TEXT, LANGS, OG_IMAGE_ALT, STATIC_ROUTES } from "@/config/pageMetadata";
import { heroEN, heroRU } from "@/content/hero";
import { credentialsEN } from "@/content/credentials";

/**
 * Genia's surname is shown on Russian pages only, by her choice. The English
 * side is searched as text rather than pinned to exact strings, so rewording
 * the copy does not break this and adding the surname does.
 */
const SURNAME = /осколков|oskolkov/i;

describe("surname appears on Russian pages only", () => {
  it("is present in Russian, so the pattern is known to match", () => {
    expect(LANGS).toContain("ru");
    expect(heroRU.subtitle).toMatch(SURNAME);
    expect(HOME_TEXT.titleRu).toMatch(SURNAME);
    expect(JSON.stringify(staticPersonNode("ru"))).toMatch(SURNAME);
  });

  it("is absent from English copy, tags and structured data", () => {
    const english = [
      readFileSync(resolve(__dirname, "../../index.html"), "utf-8"),
      readFileSync(resolve(__dirname, "../../public/llms.txt"), "utf-8"),
      JSON.stringify(staticPersonNode("en")),
      JSON.stringify(heroEN),
      JSON.stringify(credentialsEN),
      OG_IMAGE_ALT.en,
      ...STATIC_ROUTES.flatMap((r) => [r.titleEn, r.descriptionEn]),
    ].join("\n");
    expect(english).not.toMatch(SURNAME);
  });
});
