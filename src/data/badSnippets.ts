export type IssueType = "bug" | "performance" | "readability" | "security";

export const issueTypes: IssueType[] = ["bug", "performance", "readability", "security"];

export type SnippetIssue = {
  line: number;
  type: IssueType;
  message: string;
  severity: 1 | 2 | 3;
};

export type BadSnippet = {
  id: string;
  title: string;
  language: "ts" | "js";
  description: string;
  code: string;
  issues: SnippetIssue[];
};

export const badSnippets: BadSnippet[] = [
  {
    id: "nested-loops",
    title: "Nested Loop Processor",
    language: "ts",
    description: "Contains nested loops and unclear variable naming.",
    code: `const d = data;
for (let i = 0; i < d.length; i += 1) {
  for (let j = 0; j < d.length; j += 1) {
    if (d[i].id === d[j].id) {
      results.push({ a: d[i], b: d[j] });
    }
  }
}`,
    issues: [
      { line: 3, type: "performance", message: "O(n^2) nested loop over same collection.", severity: 3 },
      { line: 1, type: "readability", message: "Variable name 'd' is unclear.", severity: 2 },
      { line: 5, type: "readability", message: "Object keys 'a' and 'b' are vague.", severity: 1 },
    ],
  },
  {
    id: "memory-leak",
    title: "Leaky Resize Listener",
    language: "ts",
    description: "Effect registers an event listener without cleanup.",
    code: `useEffect(() => {
  const onResize = () => setWidth(window.innerWidth);
  window.addEventListener("resize", onResize);
}, []);`,
    issues: [
      { line: 3, type: "performance", message: "Listener is not removed and leaks over time.", severity: 2 },
      { line: 1, type: "bug", message: "Effect misses cleanup function.", severity: 2 },
    ],
  },
  {
    id: "security-query",
    title: "Unsafe SQL Builder",
    language: "js",
    description: "Builds SQL with raw user input.",
    code: `function findUser(name) {
  const query = "SELECT * FROM users WHERE name = '" + name + "'";
  return db.execute(query);
}`,
    issues: [
      { line: 2, type: "security", message: "Possible SQL injection via string concatenation.", severity: 3 },
      { line: 2, type: "readability", message: "Query should be parameterized for clarity and safety.", severity: 1 },
    ],
  },
];

export function getSnippetById(id: string): BadSnippet | undefined {
  return badSnippets.find((snippet) => snippet.id === id);
}
