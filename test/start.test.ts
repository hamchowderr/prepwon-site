import { describe, expect, it } from "vitest";
import { WORKS_WITH } from "@/lib/integrations";

describe("beta page Works With list", () => {
  it("lists only the tools a new account can connect today", () => {
    expect(WORKS_WITH.map((t) => t.name)).toEqual([
      "Google Calendar",
      "Outlook Calendar",
      "GoHighLevel",
      "HubSpot",
      "Salesforce",
    ]);
  });
});
