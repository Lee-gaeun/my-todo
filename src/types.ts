export type Period = 'am' | 'pm';

export type ThemeName = 'yellow' | 'green' | 'sky' | 'purple' | 'pink';

export interface Todo {
  id: string;
  date: string; // YYYY-MM-DD
  period: Period;
  text: string;
  done: boolean;
  createdAt: number;
}

export interface Habit {
  id: string;
  name: string;
  createdAt: number;
  completions: Record<string, boolean>; // date -> done
}

export const THEMES: { name: ThemeName; label: string; swatch: string }[] = [
  { name: 'yellow', label: '노랑', swatch: '#FFD34D' },
  { name: 'green', label: '연두', swatch: '#A9D96C' },
  { name: 'sky', label: '하늘', swatch: '#6FBFEF' },
  { name: 'purple', label: '연보라', swatch: '#B992E3' },
  { name: 'pink', label: '연핑크', swatch: '#F599B2' },
];
