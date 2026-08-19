import { useEffect } from 'react';
import { useTodoStore } from './store/useTodoStore';
import { ThemePicker } from './components/ThemePicker';
import { CalendarView } from './components/CalendarView';
import { DayPanel } from './components/DayPanel';
import './App.css';

function App() {
  const theme = useTodoStore((s) => s.theme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <div className="app">
      <header className="app__header">
        <h1 className="app__logo">Todo</h1>
        <ThemePicker />
      </header>

      <main className="app__main">
        <div className="app__calendar-layout">
          <CalendarView />
          <DayPanel />
        </div>
      </main>
    </div>
  );
}

export default App;
