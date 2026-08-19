import { useMemo, useState } from 'react';
import {
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isSameDay,
  isSameMonth,
  parseISO,
  startOfMonth,
  startOfWeek,
  subMonths,
} from 'date-fns';
import { useTodoStore } from '../store/useTodoStore';
import { formatKoreanDate, shiftDate } from '../utils/date';
import { CheckIcon, ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon } from './icons';
import './CalendarView.css';

const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'];

export function CalendarView() {
  const selectedDate = useTodoStore((s) => s.selectedDate);
  const setSelectedDate = useTodoStore((s) => s.setSelectedDate);
  const todos = useTodoStore((s) => s.todos);

  const [cursor, setCursor] = useState(() => new Date(selectedDate));
  const [collapsed, setCollapsed] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(max-width: 430px)').matches
  );

  const days = useMemo(() => {
    const start = startOfWeek(startOfMonth(cursor));
    const end = endOfWeek(endOfMonth(cursor));
    return eachDayOfInterval({ start, end });
  }, [cursor]);

  const countsByDate = useMemo(() => {
    const map: Record<string, { done: number; total: number }> = {};
    for (const t of todos) {
      if (!map[t.date]) map[t.date] = { done: 0, total: 0 };
      map[t.date].total += 1;
      if (t.status === 'done') map[t.date].done += 1;
    }
    return map;
  }, [todos]);

  const today = new Date();

  function goToDay(delta: number) {
    const next = shiftDate(selectedDate, delta);
    setSelectedDate(next);
    setCursor(parseISO(next));
  }

  return (
    <div className="calendar">
      <div className={`calendar__full ${collapsed ? 'is-collapsed' : ''}`}>
        <div className="calendar__header">
          <button
            className="calendar__nav"
            onClick={() => setCursor((c) => subMonths(c, 1))}
            aria-label="이전 달"
          >
            <ChevronLeftIcon size={16} />
          </button>
          <h2 className="calendar__title">{format(cursor, 'yyyy년 M월')}</h2>
          <button
            className="calendar__nav"
            onClick={() => setCursor((c) => addMonths(c, 1))}
            aria-label="다음 달"
          >
            <ChevronRightIcon size={16} />
          </button>
          <button
            className="calendar__collapse-toggle"
            onClick={() => setCollapsed(true)}
            aria-label="달력 접기"
            title="달력 접기"
          >
            <ChevronDownIcon size={13} className="calendar__collapse-icon is-up" />
          </button>
        </div>

        <div className="calendar__weekdays">
          {WEEKDAYS.map((w, i) => (
            <span
              key={w}
              className={`calendar__weekday ${i === 0 ? 'is-sun' : ''} ${i === 6 ? 'is-sat' : ''}`}
            >
              {w}
            </span>
          ))}
        </div>

        <div className="calendar__grid">
          {days.map((day) => {
            const key = format(day, 'yyyy-MM-dd');
            const inMonth = isSameMonth(day, cursor);
            const isSelected = key === selectedDate;
            const isToday = isSameDay(day, today);
            const counts = countsByDate[key];
            const dow = day.getDay();

            return (
              <button
                key={key}
                className={[
                  'calendar__day',
                  inMonth ? '' : 'is-outside',
                  isSelected ? 'is-selected' : '',
                  isToday ? 'is-today' : '',
                  dow === 0 ? 'is-sun' : '',
                  dow === 6 ? 'is-sat' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                onClick={() => {
                  setSelectedDate(key);
                  if (!inMonth) setCursor(day);
                }}
              >
                <span className="calendar__day-num">{day.getDate()}</span>
                {counts && counts.total > 0 && (
                  <span className="calendar__day-dots">
                    {counts.done === counts.total ? (
                      <span className="calendar__dot calendar__dot--complete">
                        <CheckIcon size={8} />
                      </span>
                    ) : (
                      <span className="calendar__dot">{counts.total - counts.done}</span>
                    )}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className={`calendar__compact ${collapsed ? 'is-open' : ''}`}>
        <button className="calendar__compact-nav" onClick={() => goToDay(-1)} aria-label="이전 날">
          <ChevronLeftIcon size={16} />
        </button>
        <span className="calendar__compact-date">{formatKoreanDate(selectedDate)}</span>
        <button className="calendar__compact-nav" onClick={() => goToDay(1)} aria-label="다음 날">
          <ChevronRightIcon size={16} />
        </button>
        <button
          className="calendar__expand-toggle"
          onClick={() => setCollapsed(false)}
          aria-label="달력 펼치기"
          title="달력 펼치기"
        >
          <ChevronDownIcon size={13} />
        </button>
      </div>
    </div>
  );
}
