import type { ScoreResult } from "../engine/scoring";

type ScorePanelProps = {
  result: ScoreResult;
};

export default function ScorePanel({ result }: ScorePanelProps) {
  return (
    <aside className="panel score-panel">
      <h2>Score</h2>
      <p className="score-value">{result.score}</p>
      <p className="score-scale">/ 100</p>

      <dl>
        <div>
          <dt>Correct Issues</dt>
          <dd>{result.correctIssuesFound}</dd>
        </div>
        <div>
          <dt>Incorrect Flags</dt>
          <dd>{result.incorrectFlags}</dd>
        </div>
        <div>
          <dt>Missed</dt>
          <dd>{result.missedIssues}</dd>
        </div>
        <div>
          <dt>Total Issues</dt>
          <dd>{result.totalIssues}</dd>
        </div>
      </dl>
    </aside>
  );
}