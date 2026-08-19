import { useMemo } from 'react';
import { useTodoStore } from '../store/useTodoStore';
import { PeriodSection } from './PeriodSection';
import { AddTodoForm } from './AddTodoForm';
import { CountBadge } from './CountBadge';
import { formatKoreanDate } from '../utils/date';
import './DayPanel.css';

export function DayPanel() {
  const selectedDate = useTodoStore((s) => s.selectedDate);
  const todos = useTodoStore((s) => s.todos);

  const dayTodos = useMemo(
    () => todos.filter((t) => t.date === selectedDate),
    [todos, selectedDate]
  );
  const amTodos = dayTodos.filter((t) => t.period === 'am');
  const pmTodos = dayTodos.filter((t) => t.period === 'pm');
  const noneTodos = dayTodos.filter((t) => t.period === 'none');
  const done = dayTodos.filter((t) => t.status === 'done').length;

  const label = formatKoreanDate(selectedDate);

  return (
    <div className="day-panel">
      <div className="day-panel__header">
        <h2 className="day-panel__date">{label}</h2>
        {dayTodos.length > 0 && <CountBadge done={done} total={dayTodos.length} />}
      </div>
      <div className="day-panel__card">
        <PeriodSection period="am" label="오전" todos={amTodos} />
        <div className="day-panel__divider" />
        <PeriodSection period="pm" label="오후" todos={pmTodos} />
        <div className="day-panel__divider" />
        <PeriodSection period="none" label="종일" todos={noneTodos} />
        <AddTodoForm date={selectedDate} />
      </div>
    </div>
  );
}
