import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Period, ThemeName, Todo } from '../types';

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

  addTodo: (date: string, period: Period, text: string) => void;
  toggleTodo: (id: string) => void;
  deleteTodo: (id: string) => void;
  editTodo: (id: string, text: string) => void;

  setTheme: (theme: ThemeName) => void;
  setSelectedDate: (date: string) => void;
}

export const useTodoStore = create<StoreState>()(
  persist(
    (set) => ({
      todos: [],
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

      setTheme: (theme) => set({ theme }),
      setSelectedDate: (date) => set({ selectedDate: date }),
    }),
    { name: 'todo-storage' }
  )
);

export { todayStr };
