import { useEffect } from 'react';
import { useTodoStore } from './store/useTodoStore';
import { ThemePicker } from './components/ThemePicker';
import { CalendarView } from './components/CalendarView';
import { HabitsSection } from './components/HabitsSection';
import { DayPanel } from './components/DayPanel';
import { CheckIcon } from './components/icons';
import './App.css';

function App() {
  const theme = useTodoStore((s) => s.theme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <div className="app">
      <header className="app__header">
        <div className="app__brand">
          <span className="app__mark" aria-hidden="true">
            <CheckIcon size={16} />
          </span>
          <h1 className="app__logo">Todo</h1>
        </div>
        <ThemePicker />
      </header>

      <main className="app__main">
        <div className="app__calendar-layout">
          <CalendarView />
          <HabitsSection />
          <DayPanel />
        </div>
      </main>
    </div>
  );
}

export default App;
