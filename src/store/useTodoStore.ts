import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { STATUS_ORDER, type Habit, type Period, type ThemeName, type Todo } from '../types';

function uid() {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}

function todayStr() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function defaultHabits(): Habit[] {
  return [
    { id: uid(), name: '물 마시기', kind: 'counter', target: 5, createdAt: Date.now(), progress: {} },
    { id: uid(), name: '영양제 챙겨 먹기', kind: 'check', createdAt: Date.now(), progress: {} },
  ];
}

interface StoreState {
  todos: Todo[];
  habits: Habit[];
  theme: ThemeName;
  selectedDate: string;

  addTodo: (date: string, period: Period, text: string, time?: string) => void;
  cycleTodoStatus: (id: string) => void;
  deleteTodo: (id: string) => void;
  editTodo: (id: string, text: string) => void;
  moveTodo: (id: string, period: Period) => void;

  addHabit: (name: string) => void;
  deleteHabit: (id: string) => void;
  toggleHabitCheck: (id: string, date: string) => void;
  setHabitCounter: (id: string, date: string, value: number) => void;

  setTheme: (theme: ThemeName) => void;
  setSelectedDate: (date: string) => void;
}

export const useTodoStore = create<StoreState>()(
  persist(
    (set) => ({
      todos: [],
      habits: defaultHabits(),
      theme: 'pink',
      selectedDate: todayStr(),

      addTodo: (date, period, text, time) =>
        set((s) => ({
          todos: [
            ...s.todos,
            {
              id: uid(),
              date,
              period,
              text,
              time: time || undefined,
              status: 'todo',
              createdAt: Date.now(),
            },
          ],
        })),

      cycleTodoStatus: (id) =>
        set((s) => ({
          todos: s.todos.map((t) => {
            if (t.id !== id) return t;
            const next = STATUS_ORDER[(STATUS_ORDER.indexOf(t.status) + 1) % STATUS_ORDER.length];
            return { ...t, status: next };
          }),
        })),

      deleteTodo: (id) =>
        set((s) => ({ todos: s.todos.filter((t) => t.id !== id) })),

      editTodo: (id, text) =>
        set((s) => ({
          todos: s.todos.map((t) => (t.id === id ? { ...t, text } : t)),
        })),

      moveTodo: (id, period) =>
        set((s) => ({
          todos: s.todos.map((t) =>
            t.id === id && t.period !== period ? { ...t, period, time: undefined } : t
          ),
        })),

      addHabit: (name) =>
        set((s) => ({
          habits: [
            ...s.habits,
            { id: uid(), name, kind: 'check', createdAt: Date.now(), progress: {} },
          ],
        })),

      deleteHabit: (id) =>
        set((s) => ({ habits: s.habits.filter((h) => h.id !== id) })),

      toggleHabitCheck: (id, date) =>
        set((s) => ({
          habits: s.habits.map((h) =>
            h.id === id
              ? { ...h, progress: { ...h.progress, [date]: h.progress[date] ? 0 : 1 } }
              : h
          ),
        })),

      setHabitCounter: (id, date, value) =>
        set((s) => ({
          habits: s.habits.map((h) =>
            h.id === id
              ? {
                  ...h,
                  progress: {
                    ...h.progress,
                    [date]: Math.max(0, Math.min(value, h.target ?? value)),
                  },
                }
              : h
          ),
        })),

      setTheme: (theme) => set({ theme }),
      setSelectedDate: (date) => set({ selectedDate: date }),
    }),
    {
      name: 'todo-storage',
      version: 3,
      migrate: (persistedState) => {
        const state = persistedState as {
          todos?: (Todo & { done?: boolean })[];
          habits?: Habit[];
        };
        if (state?.todos) {
          state.todos = state.todos.map((t) => {
            if (t.status) return t;
            const { done, ...rest } = t;
            return { ...rest, status: done ? 'done' : 'todo' };
          });
        }
        if (!state.habits || state.habits.length === 0) {
          state.habits = defaultHabits();
        }
        return state;
      },
    }
  )
);

export { todayStr };
