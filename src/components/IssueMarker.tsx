import type { IssueType } from "../data/badSnippets";

type IssueMarkerProps = {
  type: IssueType;
  label?: string;
  compact?: boolean;
};

export default function IssueMarker({ type, label, compact = false }: IssueMarkerProps) {
  return (
    <span className={`issue-marker issue-${type}${compact ? " compact" : ""}`}>
      {label ?? type}
    </span>
  );
}
