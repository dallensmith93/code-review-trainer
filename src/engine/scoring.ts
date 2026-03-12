import type { Snippet } from "../data/snippets";
import type { MarkedIssue } from "./review";

export type ScoreResult = {
  score: number;
  correctIssuesFound: number;
  incorrectFlags: number;
  missedIssues: number;
  totalIssues: number;
};

export function scoreReview(snippet: Snippet, selected: MarkedIssue[]): ScoreResult {
  const expected = new Set(snippet.issues.map((issue) => key(issue.line, issue.type)));
  const actual = new Set(selected.map((issue) => key(issue.line, issue.type)));

  let correctIssuesFound = 0;
  for (const value of actual) {
    if (expected.has(value)) {
      correctIssuesFound += 1;
    }
  }

  const incorrectFlags = actual.size - correctIssuesFound;
  const missedIssues = expected.size - correctIssuesFound;

  const raw = expected.size === 0 ? 100 : (correctIssuesFound * 100 - incorrectFlags * 20) / expected.size;

  return {
    score: clamp(Math.round(raw), 0, 100),
    correctIssuesFound,
    incorrectFlags,
    missedIssues,
    totalIssues: expected.size,
  };
}

function key(line: number, type: string): string {
  return `${line}:${type}`;
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}