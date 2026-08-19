import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Habit, Period, ThemeName, Todo } from '../types';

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
  habits: Habit[];
  theme: ThemeName;
  selectedDate: string;

  addTodo: (date: string, period: Period, text: string) => void;
  toggleTodo: (id: string) => void;
  deleteTodo: (id: string) => void;
  editTodo: (id: string, text: string) => void;

  addHabit: (name: string) => void;
  toggleHabitDate: (id: string, date: string) => void;
  deleteHabit: (id: string) => void;

  setTheme: (theme: ThemeName) => void;
  setSelectedDate: (date: string) => void;
}

export const useTodoStore = create<StoreState>()(
  persist(
    (set) => ({
      todos: [],
      habits: [],
      theme: 'pink',
      selectedDate: todayStr(),

      addTodo: (date, period, text) =>
        set((s) => ({
          todos: [
            ...s.todos,
            { id: uid(), date, period, text, done: false, createdAt: Date.now() },
          ],
        })),

      toggleTodo: (id) =>
        set((s) => ({
          todos: s.todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
        })),

      deleteTodo: (id) =>
        set((s) => ({ todos: s.todos.filter((t) => t.id !== id) })),

      editTodo: (id, text) =>
        set((s) => ({
          todos: s.todos.map((t) => (t.id === id ? { ...t, text } : t)),
        })),

      addHabit: (name) =>
        set((s) => ({
          habits: [
            ...s.habits,
            { id: uid(), name, createdAt: Date.now(), completions: {} },
          ],
        })),

      toggleHabitDate: (id, date) =>
        set((s) => ({
          habits: s.habits.map((h) =>
            h.id === id
              ? {
                  ...h,
                  completions: { ...h.completions, [date]: !h.completions[date] },
                }
              : h
          ),
        })),

      deleteHabit: (id) =>
        set((s) => ({ habits: s.habits.filter((h) => h.id !== id) })),

      setTheme: (theme) => set({ theme }),
      setSelectedDate: (date) => set({ selectedDate: date }),
    }),
    { name: 'pretty-todo-storage' }
  )
);

export { todayStr };
