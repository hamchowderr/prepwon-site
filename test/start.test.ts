import { describe, expect, it } from "vitest";
import { WORKS_WITH } from "@/lib/integrations";

describe("Request Beta Access Works With list", () => {
  it("shows only tools a new account can connect today", () => {
    expect(WORKS_WITH.map((t) => t.name)).toEqual(["Google Calendar", "Outlook Calendar", "GoHighLevel", "HubSpot"]);
  });

  it("never lists Salesforce until the app connects it", () => {
    expect(WORKS_WITH.some((t) => /salesforce/i.test(t.name))).toBe(false);
  });
});
