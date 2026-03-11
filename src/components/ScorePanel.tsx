import type { ScoreResult } from "../engine/scoring";

type ScorePanelProps = {
  score: ScoreResult;
};

export default function ScorePanel({ score }: ScorePanelProps) {
  return (
    <aside className="panel score-panel">
      <h2>Score</h2>
      <p className="score-number">{score.score}</p>
      <p className="score-scale">out of 100</p>

      <dl>
        <div>
          <dt>Matched</dt>
          <dd>{score.truePositives}</dd>
        </div>
        <div>
          <dt>False Positives</dt>
          <dd>{score.falsePositives}</dd>
        </div>
        <div>
          <dt>Missed</dt>
          <dd>{score.missedIssues}</dd>
        </div>
        <div>
          <dt>Expected</dt>
          <dd>{score.expectedIssues}</dd>
        </div>
      </dl>

      <p className="score-note">
        Higher score means your selected line/type tags match the reference review more closely.
      </p>
    </aside>
  );
}
