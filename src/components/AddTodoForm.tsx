import { useEffect, useRef, useState } from 'react';
import { PERIODS, type Period } from '../types';
import { useTodoStore } from '../store/useTodoStore';
import { ChevronDownIcon, ClockIcon, PeriodIcon, PlusIcon } from './icons';
import './AddTodoForm.css';

function deriveHourPeriod(time: string): Period {
  const hour = parseInt(time.split(':')[0], 10);
  return hour < 12 ? 'am' : 'pm';
}

export function AddTodoForm({ date }: { date: string }) {
  const addTodo = useTodoStore((s) => s.addTodo);
  const [text, setText] = useState('');
  const [time, setTime] = useState('');
  const [showTime, setShowTime] = useState(false);
  const [period, setPeriod] = useState<Period>('none');
  const [periodOpen, setPeriodOpen] = useState(false);
  const periodRef = useRef<HTMLDivElement>(null);

  const effectivePeriod = time ? deriveHourPeriod(time) : period;
  const effectiveMeta = PERIODS.find((p) => p.value === effectivePeriod)!;
  const locked = !!time;

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (periodRef.current && !periodRef.current.contains(e.target as Node)) {
        setPeriodOpen(false);
      }
    }
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    addTodo(date, effectivePeriod, trimmed, time || undefined);
    setText('');
    setTime('');
    setShowTime(false);
  }

  return (
    <form className="add-todo-form" onSubmit={submit}>
      <div className="add-todo-form__row">
        <div className="add-todo-form__period-select" ref={periodRef}>
          <button
            type="button"
            className={`add-todo-form__period-trigger ${locked ? 'is-locked' : ''}`}
            onClick={() => !locked && setPeriodOpen((o) => !o)}
            title={locked ? '시간을 입력하면 오전/오후가 자동으로 정해져요' : '구분 선택'}
          >
            <span className="add-todo-form__period-icon">
              <PeriodIcon period={effectivePeriod} size={13} />
            </span>
            <span className="add-todo-form__period-label">{effectiveMeta.label}</span>
            <ChevronDownIcon size={9} className="add-todo-form__period-chevron" />
          </button>
          {periodOpen && !locked && (
            <div className="add-todo-form__period-menu">
              {PERIODS.map((p) => (
                <button
                  key={p.value}
                  type="button"
                  className={`add-todo-form__period-item ${period === p.value ? 'is-active' : ''}`}
                  onClick={() => {
                    setPeriod(p.value);
                    setPeriodOpen(false);
                  }}
                >
                  <PeriodIcon period={p.value} size={14} />
                  {p.label}
                </button>
              ))}
            </div>
          )}
        </div>
        <input
          className="add-todo-form__input"
          placeholder="할 일 추가..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button
          type="button"
          className={`add-todo-form__time-toggle ${showTime || time ? 'is-active' : ''}`}
          onClick={() => setShowTime((v) => !v)}
          aria-label="시간 지정"
          title="시간 지정"
        >
          <ClockIcon size={15} />
        </button>
        <button className="add-todo-form__submit" type="submit" aria-label="추가">
          <PlusIcon size={18} />
        </button>
      </div>

      {showTime && (
        <input
          className="add-todo-form__time-input"
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          aria-label="시간"
        />
      )}
    </form>
  );
}
