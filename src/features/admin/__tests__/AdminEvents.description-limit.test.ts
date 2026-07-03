import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

describe("AdminEvents description validation", () => {
  it("does not enforce a fixed character limit for event descriptions", () => {
    const source = readFileSync(
      path.resolve(process.cwd(), "src/features/admin/AdminEvents.tsx"),
      "utf8"
    );

    expect(source).not.toContain("最多200字");
    expect(source).not.toContain("at most 200 characters");
    expect(source).not.toMatch(/desc(?:Zh|En):\s*{[^}]*pattern:/s);
  });
});
