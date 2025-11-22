import { describe, expect, it } from "vitest";

import Header from "@better-ai-starter/web/components/header";

describe("Header", () => {
  it("should be defined", () => {
    expect(Header).toBeDefined();
  });

  it("should be a function component", () => {
    expect(typeof Header).toBe("function");
  });
});
