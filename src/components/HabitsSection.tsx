import { useState } from 'react';
import { useTodoStore } from '../store/useTodoStore';
import { HabitRow } from './HabitRow';
import { PlusIcon, RepeatIcon } from './icons';
import './HabitsSection.css';

export function HabitsSection() {
  const habits = useTodoStore((s) => s.habits);
  const selectedDate = useTodoStore((s) => s.selectedDate);
  const addHabit = useTodoStore((s) => s.addHabit);
  const [name, setName] = useState('');

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    addHabit(trimmed);
    setName('');
  }

  return (
    <div className="habits-section">
      <div className="habits-section__header">
        <h2 className="habits-section__title">
          <span className="habits-section__icon">
            <RepeatIcon size={14} />
          </span>
          습관
        </h2>
      </div>

      {habits.length > 0 ? (
        <ul className="habits-section__list">
          {habits.map((h) => (
            <HabitRow key={h.id} habit={h} date={selectedDate} />
          ))}
        </ul>
      ) : (
        <p className="habits-section__empty">아직 등록된 습관이 없어요</p>
      )}

      <form className="habits-section__form" onSubmit={submit}>
        <input
          className="habits-section__input"
          placeholder="새 습관 추가..."
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button className="habits-section__submit" type="submit" aria-label="추가">
          <PlusIcon size={16} />
        </button>
      </form>
    </div>
  );
}
