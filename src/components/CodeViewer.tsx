import { useMemo } from "react";
import type { Snippet, IssueType } from "../data/snippets";
import { getMarkedIssuesForLine, type MarkedIssue } from "../engine/review";
import LineMarker from "./LineMarker";

type CodeViewerProps = {
  snippet: Snippet;
  activeIssueType: IssueType;
  selected: MarkedIssue[];
  onToggleLine: (line: number) => void;
};

export default function CodeViewer({ snippet, activeIssueType, selected, onToggleLine }: CodeViewerProps) {
  const lines = useMemo(() => snippet.code.split("\n"), [snippet.code]);

  return (
    <section className="panel code-panel">
      <div className="panel-header">
        <h2>{snippet.title}</h2>
        <span className="hint">Current tag: {activeIssueType}</span>
      </div>
      <p className="snippet-description">{snippet.description}</p>

      <div className="code-surface" role="table" aria-label="Snippet lines">
        {lines.map((line, index) => {
          const lineNumber = index + 1;
          const marks = getMarkedIssuesForLine(selected, lineNumber);

          return (
            <button
              key={lineNumber}
              type="button"
              className={`code-line${marks.length > 0 ? " marked" : ""}`}
              onClick={() => onToggleLine(lineNumber)}
              title={`Mark line ${lineNumber} as ${activeIssueType}`}
            >
              <span className="line-number">{lineNumber}</span>
              <code className="line-content">{line || " "}</code>
              <span className="line-tags">
                {marks.map((mark) => (
                  <LineMarker key={`${mark.line}-${mark.type}`} type={mark.type} compact />
                ))}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}