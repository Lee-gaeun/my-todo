import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { STATUS_ORDER, type Period, type ThemeName, type Todo } from '../types';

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

interface StoreState {
  todos: Todo[];
  theme: ThemeName;
  selectedDate: string;

  addTodo: (date: string, period: Period, text: string, time?: string) => void;
  cycleTodoStatus: (id: string) => void;
  deleteTodo: (id: string) => void;
  editTodo: (id: string, text: string) => void;
  moveTodo: (id: string, period: Period) => void;

  setTheme: (theme: ThemeName) => void;
  setSelectedDate: (date: string) => void;
}

export const useTodoStore = create<StoreState>()(
  persist(
    (set) => ({
      todos: [],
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

      setTheme: (theme) => set({ theme }),
      setSelectedDate: (date) => set({ selectedDate: date }),
    }),
    {
      name: 'todo-storage',
      version: 2,
      migrate: (persistedState) => {
        const state = persistedState as { todos?: (Todo & { done?: boolean })[] };
        if (state?.todos) {
          state.todos = state.todos.map((t) => {
            if (t.status) return t;
            const { done, ...rest } = t;
            return { ...rest, status: done ? 'done' : 'todo' };
          });
        }
        return state;
      },
    }
  )
);

export { todayStr };
