import type { IssueType, Snippet } from "../data/snippets";
import type { MarkedIssue } from "../engine/review";
import LineMarker from "./LineMarker";

type ReviewPanelProps = {
  snippets: Snippet[];
  issueTypes: IssueType[];
  activeSnippetId: string;
  activeIssueType: IssueType;
  selected: MarkedIssue[];
  onSnippetChange: (id: string) => void;
  onIssueTypeChange: (type: IssueType) => void;
  onClear: () => void;
  onRemove: (issue: MarkedIssue) => void;
};

export default function ReviewPanel({
  snippets,
  issueTypes,
  activeSnippetId,
  activeIssueType,
  selected,
  onSnippetChange,
  onIssueTypeChange,
  onClear,
  onRemove,
}: ReviewPanelProps) {
  return (
    <section className="panel review-panel">
      <h2>Review Panel</h2>

      <label className="field">
        <span>Snippet</span>
        <select value={activeSnippetId} onChange={(event) => onSnippetChange(event.target.value)}>
          {snippets.map((snippet) => (
            <option key={snippet.id} value={snippet.id}>
              {snippet.title}
            </option>
          ))}
        </select>
      </label>

      <div className="field">
        <span>Issue Type</span>
        <div className="tag-grid">
          {issueTypes.map((type) => (
            <button
              key={type}
              type="button"
              className={type === activeIssueType ? "active" : ""}
              onClick={() => onIssueTypeChange(type)}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      <div className="field">
        <div className="field-head">
          <span>Marked Lines</span>
          <button type="button" onClick={onClear} disabled={selected.length === 0}>
            Clear
          </button>
        </div>
        {selected.length === 0 ? (
          <p className="empty">No lines marked.</p>
        ) : (
          <ul className="selected-list">
            {selected.map((issue) => (
              <li key={`${issue.line}-${issue.type}`}>
                <span>Line {issue.line}</span>
                <LineMarker type={issue.type} />
                <button type="button" onClick={() => onRemove(issue)}>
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