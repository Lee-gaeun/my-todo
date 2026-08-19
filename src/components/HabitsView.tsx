import { useState } from 'react';
import { useTodoStore } from '../store/useTodoStore';
import { HabitRow } from './HabitRow';
import './HabitsView.css';

export function HabitsView() {
  const habits = useTodoStore((s) => s.habits);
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
    <div className="habits-view">
      <div className="habits-view__intro">
        <h2 className="habits-view__title">🌱 습관</h2>
        <p className="habits-view__sub">매일 챙기고 싶은 습관을 따로 관리해보세요</p>
      </div>

      <form className="habits-view__form" onSubmit={submit}>
        <input
          className="habits-view__input"
          placeholder="새 습관 추가 (예: 물 2L 마시기)"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button className="habits-view__add" type="submit">
          추가
        </button>
      </form>

      {habits.length === 0 ? (
        <p className="habits-view__empty">아직 등록된 습관이 없어요. 하나 추가해보세요!</p>
      ) : (
        <ul className="habits-view__list">
          {habits.map((h) => (
            <HabitRow key={h.id} habit={h} />
          ))}
        </ul>
      )}
    </div>
  );
}
