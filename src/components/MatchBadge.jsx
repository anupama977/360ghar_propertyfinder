export default function MatchBadge({ text }) {
  if (!text) return null;
  return <div className="badge-match">✦ {text}</div>;
}

