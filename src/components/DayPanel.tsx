import { useMemo } from 'react';
import { parseISO } from 'date-fns';
import { useTodoStore } from '../store/useTodoStore';
import { PeriodSection } from './PeriodSection';
import { CountBadge } from './CountBadge';
import './DayPanel.css';

const WEEKDAYS_KO = ['일', '월', '화', '수', '목', '금', '토'];

export function DayPanel() {
  const selectedDate = useTodoStore((s) => s.selectedDate);
  const todos = useTodoStore((s) => s.todos);

  const dayTodos = useMemo(
    () => todos.filter((t) => t.date === selectedDate),
    [todos, selectedDate]
  );
  const amTodos = dayTodos.filter((t) => t.period === 'am');
  const pmTodos = dayTodos.filter((t) => t.period === 'pm');
  const done = dayTodos.filter((t) => t.done).length;

  const parsed = parseISO(selectedDate);
  const label = `${parsed.getMonth() + 1}월 ${parsed.getDate()}일 (${WEEKDAYS_KO[parsed.getDay()]})`;

  return (
    <div className="day-panel">
      <div className="day-panel__header">
        <h2 className="day-panel__date">{label}</h2>
        {dayTodos.length > 0 && <CountBadge done={done} total={dayTodos.length} />}
      </div>
      <div className="day-panel__columns">
        <PeriodSection date={selectedDate} period="am" label="오전" icon="☀️" todos={amTodos} />
        <PeriodSection date={selectedDate} period="pm" label="오후" icon="🌙" todos={pmTodos} />
      </div>
    </div>
  );
}
