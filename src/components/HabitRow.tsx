import { useTodoStore } from '../store/useTodoStore';
import type { Habit } from '../types';
import { CheckIcon, CupIcon, XIcon } from './icons';
import './HabitRow.css';

export function HabitRow({ habit, date }: { habit: Habit; date: string }) {
  const toggleHabitCheck = useTodoStore((s) => s.toggleHabitCheck);
  const setHabitCounter = useTodoStore((s) => s.setHabitCounter);
  const deleteHabit = useTodoStore((s) => s.deleteHabit);

  const value = habit.progress[date] ?? 0;

  if (habit.kind === 'counter') {
    const target = habit.target ?? 5;
    return (
      <li className="habit-row habit-row--counter" aria-label={habit.name}>
        <div className="habit-row__cups">
          {Array.from({ length: target }).map((_, i) => {
            const filled = i < value;
            return (
              <button
                key={i}
                type="button"
                className={`habit-row__cup ${filled ? 'is-filled' : ''}`}
                onClick={() => setHabitCounter(habit.id, date, filled ? i : i + 1)}
                aria-label={`${habit.name} ${i + 1}번째 컵`}
              >
                <CupIcon filled={filled} size={27} />
              </button>
            );
          })}
        </div>
        <span className="habit-row__count">
          {value}/{target}
        </span>
      </li>
    );
  }

  const done = value > 0;
  return (
    <li className="habit-row habit-row--check">
      <button
        className={`habit-row__check ${done ? 'is-done' : ''}`}
        onClick={() => toggleHabitCheck(habit.id, date)}
        aria-label={done ? '완료 취소' : '완료 처리'}
      >
        {done && <CheckIcon size={11} />}
      </button>
      <span className={`habit-row__name ${done ? 'is-done' : ''}`}>{habit.name}</span>
      <button
        className="habit-row__delete"
        onClick={() => deleteHabit(habit.id)}
        aria-label="습관 삭제"
      >
        <XIcon size={12} />
      </button>
    </li>
  );
}
