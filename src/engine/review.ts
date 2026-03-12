import type { IssueType } from "../data/snippets";

export type MarkedIssue = {
  line: number;
  type: IssueType;
};

export function toggleMarkedIssue(
  selected: MarkedIssue[],
  candidate: MarkedIssue
): MarkedIssue[] {
  const exists = selected.some(
    (item) => item.line === candidate.line && item.type === candidate.type
  );

  if (exists) {
    return selected.filter(
      (item) => !(item.line === candidate.line && item.type === candidate.type)
    );
  }

  return [...selected, candidate].sort((a, b) => a.line - b.line || a.type.localeCompare(b.type));
}

export function getMarkedIssuesForLine(selected: MarkedIssue[], line: number): MarkedIssue[] {
  return selected.filter((item) => item.line === line);
}