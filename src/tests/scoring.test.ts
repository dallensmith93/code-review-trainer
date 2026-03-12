import { describe, expect, it } from "vitest";
import { snippets } from "../data/snippets";
import { scoreReview } from "../engine/scoring";

describe("scoring", () => {
  it("returns 100 when all issues are correctly flagged", () => {
    const snippet = snippets[0];
    const selected = snippet.issues.map((issue) => ({ line: issue.line, type: issue.type }));

    const result = scoreReview(snippet, selected);

    expect(result.score).toBe(100);
    expect(result.correctIssuesFound).toBe(snippet.issues.length);
    expect(result.incorrectFlags).toBe(0);
  });

  it("penalizes incorrect flags", () => {
    const snippet = snippets[1];
    const result = scoreReview(snippet, [
      { line: 1, type: "memory" },
      { line: 2, type: "memory" },
      { line: 4, type: "readability" },
    ]);

    expect(result.correctIssuesFound).toBe(2);
    expect(result.incorrectFlags).toBe(1);
    expect(result.score).toBeLessThan(100);
  });

  it("returns zero when only incorrect lines are marked", () => {
    const snippet = snippets[2];
    const result = scoreReview(snippet, [{ line: 4, type: "memory" }]);

    expect(result.correctIssuesFound).toBe(0);
    expect(result.incorrectFlags).toBe(1);
    expect(result.score).toBe(0);
  });
});