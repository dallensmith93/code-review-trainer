import { useMemo, useState } from "react";
import CodeViewer from "./components/CodeViewer";
import ReviewPanel from "./components/ReviewPanel";
import ScorePanel from "./components/ScorePanel";
import {
  badSnippets,
  getSnippetById,
  issueTypes,
  type BadSnippet,
  type IssueType,
} from "./data/badSnippets";
import { toggleIssueSelection, type UserIssueSelection } from "./engine/reviewEngine";
import { scoreReview } from "./engine/scoring";

function getInitialSnippet(): BadSnippet {
  return badSnippets[0];
}

export default function App() {
  const [activeSnippetId, setActiveSnippetId] = useState(getInitialSnippet().id);
  const [activeIssueType, setActiveIssueType] = useState<IssueType>(issueTypes[0]);
  const [selectionsBySnippet, setSelectionsBySnippet] = useState<Record<string, UserIssueSelection[]>>({});

  const activeSnippet = getSnippetById(activeSnippetId) ?? getInitialSnippet();
  const activeSelections = selectionsBySnippet[activeSnippet.id] ?? [];

  const score = useMemo(() => scoreReview(activeSnippet, activeSelections), [activeSelections, activeSnippet]);

  const handleToggleLine = (line: number) => {
    setSelectionsBySnippet((previous) => {
      const current = previous[activeSnippet.id] ?? [];
      const next = toggleIssueSelection(current, { line, type: activeIssueType });
      return { ...previous, [activeSnippet.id]: next };
    });
  };

  const handleRemoveSelection = (selection: UserIssueSelection) => {
    setSelectionsBySnippet((previous) => {
      const current = previous[activeSnippet.id] ?? [];
      const next = current.filter(
        (item) => !(item.line === selection.line && item.type === selection.type)
      );
      return { ...previous, [activeSnippet.id]: next };
    });
  };

  const handleClearSelections = () => {
    setSelectionsBySnippet((previous) => ({ ...previous, [activeSnippet.id]: [] }));
  };

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <h1>Code Review Trainer</h1>
          <p>Click line numbers and tag issues like a real review workflow.</p>
        </div>
      </header>

      <main className="app-main">
        <CodeViewer
          snippet={activeSnippet}
          activeIssueType={activeIssueType}
          selections={activeSelections}
          onToggleLine={handleToggleLine}
        />

        <ReviewPanel
          snippets={badSnippets}
          activeSnippetId={activeSnippet.id}
          onChangeSnippet={setActiveSnippetId}
          issueTypes={issueTypes}
          activeIssueType={activeIssueType}
          onChangeIssueType={setActiveIssueType}
          selections={activeSelections}
          onRemoveSelection={handleRemoveSelection}
          onClearSelections={handleClearSelections}
        />

        <ScorePanel score={score} />
      </main>
    </div>
  );
}
