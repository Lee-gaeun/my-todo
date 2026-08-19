import { useMemo } from 'react';
import type { Habit } from '../types';
import { useTodoStore } from '../store/useTodoStore';
import { todayStr } from '../store/useTodoStore';
import './HabitRow.css';

const WEEKDAYS_KO = ['일', '월', '화', '수', '목', '금', '토'];

function lastNDays(n: number) {
  const days: string[] = [];
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    days.push(`${y}-${m}-${day}`);
  }
  return days;
}

export function HabitRow({ habit }: { habit: Habit }) {
  const toggleHabitDate = useTodoStore((s) => s.toggleHabitDate);
  const deleteHabit = useTodoStore((s) => s.deleteHabit);
  const today = todayStr();

  const week = useMemo(() => lastNDays(7), []);
  const doneToday = !!habit.completions[today];

  const { done, total } = useMemo(() => {
    const createdDate = new Date(habit.createdAt);
    createdDate.setHours(0, 0, 0, 0);
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    const diffDays = Math.max(
      1,
      Math.round((now.getTime() - createdDate.getTime()) / 86400000) + 1
    );
    const doneCount = Object.values(habit.completions).filter(Boolean).length;
    return { done: doneCount, total: diffDays };
  }, [habit]);

  return (
    <li className="habit-row">
      <div className="habit-row__main">
        <button
          className={`habit-row__today ${doneToday ? 'is-done' : ''}`}
          onClick={() => toggleHabitDate(habit.id, today)}
        >
          {doneToday && '✓'}
        </button>
        <div className="habit-row__info">
          <span className="habit-row__name">{habit.name}</span>
          <span className="habit-row__count">
            완료 <b>{done}</b> / 전체 <b>{total}</b>일
          </span>
        </div>
        <button
          className="habit-row__delete"
          onClick={() => deleteHabit(habit.id)}
          aria-label="습관 삭제"
        >
          ×
        </button>
      </div>
      <div className="habit-row__week">
        {week.map((date) => {
          const d = new Date(date);
          const isToday = date === today;
          const done = !!habit.completions[date];
          return (
            <button
              key={date}
              className={`habit-row__day ${done ? 'is-done' : ''} ${isToday ? 'is-today' : ''}`}
              onClick={() => toggleHabitDate(habit.id, date)}
              title={date}
            >
              <span className="habit-row__day-label">{WEEKDAYS_KO[d.getDay()]}</span>
              <span className="habit-row__day-dot">{done && '✓'}</span>
            </button>
          );
        })}
      </div>
    </li>
  );
}
