import type { IssueType } from "../data/snippets";

type LineMarkerProps = {
  type: IssueType;
  compact?: boolean;
};

export default function LineMarker({ type, compact = false }: LineMarkerProps) {
  return <span className={`line-marker line-marker-${type}${compact ? " compact" : ""}`}>{type}</span>;
}