import { useState, useRef, useEffect } from 'react';
import { THEMES } from '../types';
import { useTodoStore } from '../store/useTodoStore';
import { CheckIcon, PaletteIcon } from './icons';
import './ThemePicker.css';

export function ThemePicker() {
  const theme = useTodoStore((s) => s.theme);
  const setTheme = useTodoStore((s) => s.setTheme);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  const current = THEMES.find((t) => t.name === theme)!;

  return (
    <div className="theme-picker" ref={ref}>
      <button
        className="theme-picker__toggle"
        onClick={() => setOpen((o) => !o)}
        aria-label="테마 선택"
        style={{ color: current.swatch, borderColor: current.swatch }}
      >
        <PaletteIcon size={18} />
      </button>
      {open && (
        <div className="theme-picker__panel">
          <p className="theme-picker__title">테마 색상</p>
          <div className="theme-picker__swatches">
            {THEMES.map((t) => (
              <button
                key={t.name}
                className={`theme-picker__swatch ${theme === t.name ? 'is-active' : ''}`}
                style={{ background: t.swatch }}
                onClick={() => {
                  setTheme(t.name);
                  setOpen(false);
                }}
                title={t.label}
              >
                {theme === t.name && <CheckIcon size={13} className="theme-picker__check" />}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
