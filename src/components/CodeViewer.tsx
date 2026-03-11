import { useMemo } from "react";
import type { BadSnippet, IssueType } from "../data/badSnippets";
import { getSelectionsForLine, type UserIssueSelection } from "../engine/reviewEngine";
import IssueMarker from "./IssueMarker";

type CodeViewerProps = {
  snippet: BadSnippet;
  activeIssueType: IssueType;
  selections: UserIssueSelection[];
  onToggleLine: (line: number) => void;
};

type Token = {
  text: string;
  kind: "plain" | "keyword" | "string" | "number" | "comment";
};

const KEYWORDS = new Set([
  "const",
  "let",
  "var",
  "for",
  "if",
  "return",
  "function",
  "useEffect",
  "new",
]);

const TOKEN_REGEX = /(\/\/.*$|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\b\d+\b|\b[a-zA-Z_][a-zA-Z0-9_]*\b)/g;

export default function CodeViewer({ snippet, activeIssueType, selections, onToggleLine }: CodeViewerProps) {
  const lines = useMemo(() => snippet.code.split("\n"), [snippet.code]);

  return (
    <section className="panel code-viewer">
      <div className="panel-header">
        <h2>{snippet.title}</h2>
        <span className="hint">Tag: {activeIssueType}</span>
      </div>
      <p className="snippet-description">{snippet.description}</p>

      <div className="code-surface" role="table" aria-label="Code with clickable lines">
        {lines.map((line, index) => {
          const lineNumber = index + 1;
          const lineSelections = getSelectionsForLine(selections, lineNumber);

          return (
            <button
              key={lineNumber}
              type="button"
              className={`code-line${lineSelections.length > 0 ? " has-issue" : ""}`}
              onClick={() => onToggleLine(lineNumber)}
              title={`Mark line ${lineNumber} as ${activeIssueType}`}
            >
              <span className="line-number">{lineNumber}</span>
              <code className="line-content">
                {tokenize(line).map((token, tokenIndex) => (
                  <span key={`${lineNumber}-${tokenIndex}`} className={`token-${token.kind}`}>
                    {token.text}
                  </span>
                ))}
              </code>
              <span className="line-markers">
                {lineSelections.map((selection) => (
                  <IssueMarker
                    key={`${selection.line}-${selection.type}`}
                    type={selection.type}
                    compact
                  />
                ))}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

function tokenize(line: string): Token[] {
  const tokens: Token[] = [];
  let cursor = 0;

  for (const match of line.matchAll(TOKEN_REGEX)) {
    const value = match[0];
    const start = match.index ?? 0;

    if (start > cursor) {
      tokens.push({ text: line.slice(cursor, start), kind: "plain" });
    }

    if (value.startsWith("//")) {
      tokens.push({ text: value, kind: "comment" });
    } else if (value.startsWith("\"") || value.startsWith("'")) {
      tokens.push({ text: value, kind: "string" });
    } else if (/^\d+$/.test(value)) {
      tokens.push({ text: value, kind: "number" });
    } else if (KEYWORDS.has(value)) {
      tokens.push({ text: value, kind: "keyword" });
    } else {
      tokens.push({ text: value, kind: "plain" });
    }

    cursor = start + value.length;
  }

  if (cursor < line.length) {
    tokens.push({ text: line.slice(cursor), kind: "plain" });
  }

  return tokens.length > 0 ? tokens : [{ text: " ", kind: "plain" }];
}
