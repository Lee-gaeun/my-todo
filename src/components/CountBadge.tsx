import './CountBadge.css';

export function CountBadge({ done, total }: { done: number; total: number }) {
  const undone = total - done;
  return (
    <div className="count-badge">
      <span className="count-badge__item count-badge__item--done">
        완료 <b>{done}</b>
      </span>
      <span className="count-badge__divider" />
      <span className="count-badge__item count-badge__item--undone">
        안한 일 <b>{undone}</b>
      </span>
    </div>
  );
}
