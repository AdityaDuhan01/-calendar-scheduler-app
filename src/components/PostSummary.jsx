import { memo } from "react";

// React.memo: only re-renders when `counts` itself changes (a new object
// reference from the memoized selector), not on every store update that
// leaves counts untouched.
function PostSummary({ counts }) {
  const entries = Object.entries(counts).sort(([a], [b]) => a.localeCompare(b));

  if (entries.length === 0) {
    return <p className="summary-empty">No posts scheduled yet.</p>;
  }

  return (
    <div className="post-summary">
      <h3>Posts per day</h3>
      <ul>
        {entries.map(([date, count]) => (
          <li key={date}>
            {date}: {count} post{count > 1 ? "s" : ""}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default memo(PostSummary);
