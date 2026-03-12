export type IssueType = "performance" | "memory" | "readability";

export const issueTypes: IssueType[] = ["performance", "memory", "readability"];

export type SnippetIssue = {
  line: number;
  type: IssueType;
  message: string;
};

export type Snippet = {
  id: string;
  title: string;
  description: string;
  language: "ts" | "js";
  code: string;
  issues: SnippetIssue[];
};

export const snippets: Snippet[] = [
  {
    id: "nested-loops",
    title: "Nested Loops In Matcher",
    description: "Double-iteration over the same array and vague names.",
    language: "ts",
    code: `function buildPairs(items: { id: string }[]) {
  const a = [];
  for (let i = 0; i < items.length; i += 1) {
    for (let j = 0; j < items.length; j += 1) {
      if (items[i].id === items[j].id) {
        a.push([items[i], items[j]]);
      }
    }
  }
  return a;
}`,
    issues: [
      { line: 3, type: "performance", message: "Nested loop causes O(n^2) runtime." },
      { line: 2, type: "readability", message: "Variable name 'a' is unclear." },
    ],
  },
  {
    id: "memory-leak",
    title: "Leaky Interval Effect",
    description: "Interval is created but never cleaned up.",
    language: "ts",
    code: `useEffect(() => {
  const id = setInterval(() => {
    refreshDashboard();
  }, 1000);

  console.log(id);
}, []);`,
    issues: [
      { line: 2, type: "memory", message: "setInterval handle should be cleaned up on unmount." },
      { line: 1, type: "memory", message: "Effect has no cleanup return function." },
    ],
  },
  {
    id: "poor-naming",
    title: "Poor Naming In Checkout",
    description: "Naming makes intent hard to understand.",
    language: "js",
    code: `function p(x, y, z) {
  const d = x * y;
  const r = d - z;
  return r;
}`,
    issues: [
      { line: 1, type: "readability", message: "Function name 'p' does not describe behavior." },
      { line: 2, type: "readability", message: "Variable name 'd' is ambiguous." },
      { line: 3, type: "readability", message: "Variable name 'r' is ambiguous." },
    ],
  },
];

export function getSnippetById(id: string): Snippet | undefined {
  return snippets.find((snippet) => snippet.id === id);
}