import { useMemo } from 'react';
import { useDroppable } from '@dnd-kit/core';
import type { Period, Todo } from '../types';
import { TodoItem } from './TodoItem';
import { CountBadge } from './CountBadge';
import { PeriodIcon } from './icons';
import './PeriodSection.css';

function sortTodos(todos: Todo[]): Todo[] {
  return [...todos].sort((a, b) => {
    if (a.time && b.time) return a.time.localeCompare(b.time);
    if (a.time) return -1;
    if (b.time) return 1;
    return a.createdAt - b.createdAt;
  });
}

export function PeriodSection({
  period,
  label,
  todos,
}: {
  period: Period;
  label: string;
  todos: Todo[];
}) {
  const done = todos.filter((t) => t.status === 'done').length;
  const sorted = useMemo(() => sortTodos(todos), [todos]);
  const { setNodeRef, isOver } = useDroppable({ id: period });

  return (
    <div
      ref={setNodeRef}
      className={`period-section period-section--${period} ${isOver ? 'is-drop-target' : ''}`}
    >
      <div className="period-section__header">
        <h3 className="period-section__title">
          <span className="period-section__icon">
            <PeriodIcon period={period} size={14} />
          </span>
          {label}
        </h3>
        {todos.length > 0 && <CountBadge done={done} total={todos.length} />}
      </div>

      {sorted.length > 0 ? (
        <ul className="period-section__list">
          {sorted.map((t) => (
            <TodoItem key={t.id} todo={t} />
          ))}
        </ul>
      ) : (
        <p className="period-section__empty">
          {isOver ? '여기로 놓기' : '아직 할 일이 없어요'}
        </p>
      )}
    </div>
  );
}
