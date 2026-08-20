export type Period = 'none' | 'am' | 'pm';

export const PERIODS: { value: Period; label: string }[] = [
  { value: 'none', label: '종일' },
  { value: 'am', label: '오전' },
  { value: 'pm', label: '오후' },
];

export type ThemeName = 'yellow' | 'green' | 'sky' | 'purple' | 'pink';

export type TodoStatus = 'todo' | 'in-progress' | 'done';

export const STATUS_ORDER: TodoStatus[] = ['todo', 'in-progress', 'done'];

export const STATUS_LABEL: Record<TodoStatus, string> = {
  todo: '시작 전',
  'in-progress': '진행중',
  done: '완료',
};

export interface Todo {
  id: string;
  date: string; // YYYY-MM-DD
  period: Period;
  text: string;
  time?: string; // HH:mm, optional
  status: TodoStatus;
  createdAt: number;
}

export type HabitKind = 'check' | 'counter';

export interface Habit {
  id: string;
  name: string;
  kind: HabitKind;
  target?: number; // only for 'counter' kind
  createdAt: number;
  progress: Record<string, number>; // date -> value (0/1 for check, 0..target for counter)
}

export const THEMES: { name: ThemeName; label: string; swatch: string }[] = [
  { name: 'yellow', label: '노랑', swatch: '#FFD34D' },
  { name: 'green', label: '연두', swatch: '#A9D96C' },
  { name: 'sky', label: '하늘', swatch: '#6FBFEF' },
  { name: 'purple', label: '연보라', swatch: '#B992E3' },
  { name: 'pink', label: '연핑크', swatch: '#F599B2' },
];
