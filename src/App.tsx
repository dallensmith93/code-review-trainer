import { useMemo, useState } from "react";
import CodeViewer from "./components/CodeViewer";
import ReviewPanel from "./components/ReviewPanel";
import ScorePanel from "./components/ScorePanel";
import { getSnippetById, issueTypes, snippets, type IssueType } from "./data/snippets";
import { scoreReview } from "./engine/scoring";
import { toggleMarkedIssue, type MarkedIssue } from "./engine/review";

export default function App() {
  const [activeSnippetId, setActiveSnippetId] = useState(snippets[0].id);
  const [activeIssueType, setActiveIssueType] = useState<IssueType>(issueTypes[0]);
  const [selectedBySnippet, setSelectedBySnippet] = useState<Record<string, MarkedIssue[]>>({});

  const activeSnippet = getSnippetById(activeSnippetId) ?? snippets[0];
  const selected = selectedBySnippet[activeSnippet.id] ?? [];

  const score = useMemo(() => scoreReview(activeSnippet, selected), [activeSnippet, selected]);

  const toggleLine = (line: number) => {
    setSelectedBySnippet((current) => {
      const existing = current[activeSnippet.id] ?? [];
      return {
        ...current,
        [activeSnippet.id]: toggleMarkedIssue(existing, { line, type: activeIssueType }),
      };
    });
  };

  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>Code Review Trainer</h1>
        <p>Click a line to flag an issue and practice spotting bad code.</p>
      </header>

      <main className="app-main">
        <CodeViewer
          snippet={activeSnippet}
          activeIssueType={activeIssueType}
          selected={selected}
          onToggleLine={toggleLine}
        />
        <ReviewPanel
          snippets={snippets}
          issueTypes={issueTypes}
          activeSnippetId={activeSnippet.id}
          activeIssueType={activeIssueType}
          selected={selected}
          onSnippetChange={setActiveSnippetId}
          onIssueTypeChange={setActiveIssueType}
          onClear={() => {
            setSelectedBySnippet((current) => ({ ...current, [activeSnippet.id]: [] }));
          }}
          onRemove={(issue) => {
            setSelectedBySnippet((current) => {
              const existing = current[activeSnippet.id] ?? [];
              return {
                ...current,
                [activeSnippet.id]: existing.filter(
                  (item) => !(item.line === issue.line && item.type === issue.type)
                ),
              };
            });
          }}
        />
        <ScorePanel result={score} />
      </main>
    </div>
  );
}