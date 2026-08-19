import { useEffect, useState } from 'react';
import { useTodoStore } from './store/useTodoStore';
import { ThemePicker } from './components/ThemePicker';
import { CalendarView } from './components/CalendarView';
import { DayPanel } from './components/DayPanel';
import { HabitsView } from './components/HabitsView';
import './App.css';

type Tab = 'calendar' | 'habits';

function App() {
  const theme = useTodoStore((s) => s.theme);
  const [tab, setTab] = useState<Tab>('calendar');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <div className="app">
      <header className="app__header">
        <h1 className="app__logo">🌷 예쁜 투두</h1>
        <div className="app__header-right">
          <nav className="app__tabs">
            <button
              className={`app__tab ${tab === 'calendar' ? 'is-active' : ''}`}
              onClick={() => setTab('calendar')}
            >
              📅 캘린더
            </button>
            <button
              className={`app__tab ${tab === 'habits' ? 'is-active' : ''}`}
              onClick={() => setTab('habits')}
            >
              🌱 습관
            </button>
          </nav>
          <ThemePicker />
        </div>
      </header>

      <main className="app__main">
        {tab === 'calendar' ? (
          <div className="app__calendar-layout">
            <CalendarView />
            <DayPanel />
          </div>
        ) : (
          <HabitsView />
        )}
      </main>
    </div>
  );
}

export default App;
