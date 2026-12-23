import { describe, expect, it } from "vitest";
import { INDUSTRIES } from "../src/components/home/industries";
import { parseFigure } from "../src/lib/figure";

describe("parseFigure", () => {
  it.each([
    ["60", { prefix: "", value: 60, decimals: 0, suffix: "" }],
    ["35%", { prefix: "", value: 35, decimals: 0, suffix: "%" }],
    ["$1,200", { prefix: "$", value: 1200, decimals: 0, suffix: "" }],
    ["2.4", { prefix: "", value: 2.4, decimals: 1, suffix: "" }],
    ["+61%", { prefix: "+", value: 61, decimals: 0, suffix: "%" }],
  ])("splits %s", (text, figure) => {
    expect(parseFigure(text)).toEqual(figure);
  });

  it("leaves text without one number alone", () => {
    expect(parseFigure("Profit")).toBeNull();
    expect(parseFigure("9 to 5")).toBeNull();
  });

  it("reads every formula figure and writes it back the same", () => {
    for (const ind of INDUSTRIES)
      for (const { value } of ind.call.metrics) {
        const f = parseFigure(value);
        expect(f, value).not.toBeNull();
        const number = f!.value.toLocaleString("en-US", { minimumFractionDigits: f!.decimals });
        expect(`${f!.prefix}${number}${f!.suffix}`).toBe(value);
      }
  });
});
