import { describe, expect, it } from "vitest";
import { badSnippets } from "../data/badSnippets";
import { scoreReview, scoring } from "../engine/scoring";

describe("scoring", () => {
  it("returns a high score for correct selections", () => {
    const snippet = badSnippets[0];
    const selections = snippet.issues.map((issue) => ({ line: issue.line, type: issue.type }));

    expect(scoring(snippet, selections)).toBe(100);
  });

  it("penalizes false positives and missed issues", () => {
    const snippet = badSnippets[1];
    const result = scoreReview(snippet, [
      { line: 1, type: "bug" },
      { line: 2, type: "security" },
    ]);

    expect(result.score).toBeLessThan(70);
    expect(result.falsePositives).toBe(1);
    expect(result.missedIssues).toBe(1);
  });

  it("returns zero when no issues are identified", () => {
    const snippet = badSnippets[2];
    expect(scoring(snippet, [])).toBe(0);
  });
});
