import type { IssueType } from "../data/badSnippets";

export type UserIssueSelection = {
  line: number;
  type: IssueType;
};

export function toggleIssueSelection(
  selections: UserIssueSelection[],
  candidate: UserIssueSelection
): UserIssueSelection[] {
  const exists = selections.some(
    (selection) => selection.line === candidate.line && selection.type === candidate.type
  );

  if (exists) {
    return selections.filter(
      (selection) => !(selection.line === candidate.line && selection.type === candidate.type)
    );
  }

  return [...selections, candidate].sort((a, b) => a.line - b.line || a.type.localeCompare(b.type));
}

export function getSelectionsForLine(
  selections: UserIssueSelection[],
  line: number
): UserIssueSelection[] {
  return selections.filter((selection) => selection.line === line);
}
