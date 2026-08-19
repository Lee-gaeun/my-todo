import { useState } from 'react';
import type { Period, Todo } from '../types';
import { useTodoStore } from '../store/useTodoStore';
import { TodoItem } from './TodoItem';
import { CountBadge } from './CountBadge';
import './PeriodSection.css';

export function PeriodSection({
  date,
  period,
  label,
  icon,
  todos,
}: {
  date: string;
  period: Period;
  label: string;
  icon: string;
  todos: Todo[];
}) {
  const addTodo = useTodoStore((s) => s.addTodo);
  const [text, setText] = useState('');

  const done = todos.filter((t) => t.done).length;

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    addTodo(date, period, trimmed);
    setText('');
  }

  return (
    <div className="period-section">
      <div className="period-section__header">
        <h3 className="period-section__title">
          <span className="period-section__icon">{icon}</span>
          {label}
        </h3>
        {todos.length > 0 && <CountBadge done={done} total={todos.length} />}
      </div>

      {todos.length > 0 ? (
        <ul className="period-section__list">
          {todos.map((t) => (
            <TodoItem key={t.id} todo={t} />
          ))}
        </ul>
      ) : (
        <p className="period-section__empty">아직 할 일이 없어요</p>
      )}

      <form className="period-section__form" onSubmit={submit}>
        <input
          className="period-section__input"
          placeholder={`${label} 할 일 추가...`}
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button className="period-section__add" type="submit" aria-label="추가">
          +
        </button>
      </form>
    </div>
  );
}
