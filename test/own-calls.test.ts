import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { OwnCalls } from "@/components/audiences/audiences";

const SENTENCE =
  "Otaku Solutions is a technology firm that educates, consults, and develops internal tools and automated workflows for businesses and organizations.";

describe("OwnCalls", () => {
  const text = renderToStaticMarkup(createElement(OwnCalls))
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ");

  it("describes the maker with the company sentence word for word", () => {
    expect(text).toContain(
      "Otaku Solutions built prepwon to prepare its own discovery calls and uses it on every one of them.",
    );
    expect(text).toContain(SENTENCE);
  });

  it("never calls the maker an agency", () => {
    expect(text).not.toMatch(/agency/i);
  });
});
