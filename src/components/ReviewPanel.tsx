import type { BadSnippet, IssueType } from "../data/badSnippets";
import type { UserIssueSelection } from "../engine/reviewEngine";
import IssueMarker from "./IssueMarker";

type ReviewPanelProps = {
  snippets: BadSnippet[];
  activeSnippetId: string;
  onChangeSnippet: (id: string) => void;
  issueTypes: IssueType[];
  activeIssueType: IssueType;
  onChangeIssueType: (type: IssueType) => void;
  selections: UserIssueSelection[];
  onRemoveSelection: (selection: UserIssueSelection) => void;
  onClearSelections: () => void;
};

export default function ReviewPanel({
  snippets,
  activeSnippetId,
  onChangeSnippet,
  issueTypes,
  activeIssueType,
  onChangeIssueType,
  selections,
  onRemoveSelection,
  onClearSelections,
}: ReviewPanelProps) {
  return (
    <section className="panel review-panel">
      <h2>Review Controls</h2>

      <label className="field">
        <span>Snippet</span>
        <select value={activeSnippetId} onChange={(event) => onChangeSnippet(event.target.value)}>
          {snippets.map((snippet) => (
            <option key={snippet.id} value={snippet.id}>
              {snippet.title}
            </option>
          ))}
        </select>
      </label>

      <div className="field">
        <span>Issue Type</span>
        <div className="issue-types">
          {issueTypes.map((type) => (
            <button
              key={type}
              type="button"
              className={type === activeIssueType ? "active" : ""}
              onClick={() => onChangeIssueType(type)}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      <div className="field selected-issues">
        <div className="selected-header">
          <span>Marked Issues</span>
          <button type="button" onClick={onClearSelections} disabled={selections.length === 0}>
            Clear
          </button>
        </div>

        {selections.length === 0 ? (
          <p className="empty-state">No issues marked yet.</p>
        ) : (
          <ul>
            {selections.map((selection) => (
              <li key={`${selection.line}-${selection.type}`}>
                <span>Line {selection.line}</span>
                <IssueMarker type={selection.type} />
                <button type="button" onClick={() => onRemoveSelection(selection)}>
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
