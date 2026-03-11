import type { BadSnippet } from "../data/badSnippets";
import type { UserIssueSelection } from "./reviewEngine";

export type ScoreResult = {
  score: number;
  truePositives: number;
  falsePositives: number;
  missedIssues: number;
  expectedIssues: number;
  matchedKeys: string[];
};

export function scoring(snippet: BadSnippet, selections: UserIssueSelection[]): number {
  return scoreReview(snippet, selections).score;
}

export function scoreReview(snippet: BadSnippet, selections: UserIssueSelection[]): ScoreResult {
  const expectedKeys = new Set(snippet.issues.map((issue) => key(issue.line, issue.type)));
  const selectedKeys = new Set(selections.map((selection) => key(selection.line, selection.type)));

  let truePositives = 0;
  for (const answer of selectedKeys) {
    if (expectedKeys.has(answer)) {
      truePositives += 1;
    }
  }

  const falsePositives = selectedKeys.size - truePositives;
  const missedIssues = expectedKeys.size - truePositives;

  const expectedIssues = expectedKeys.size;
  const rawScore =
    expectedIssues === 0
      ? 100
      : (truePositives * 100 - falsePositives * 20 - missedIssues * 30) / expectedIssues;

  return {
    score: clamp(Math.round(rawScore), 0, 100),
    truePositives,
    falsePositives,
    missedIssues,
    expectedIssues,
    matchedKeys: [...selectedKeys].filter((item) => expectedKeys.has(item)),
  };
}

function key(line: number, type: string): string {
  return `${line}:${type}`;
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}
