import { useState } from 'react';
import Sidebar from './components/layout/Sidebar';
import Dashboard from './pages/Dashboard';
import Compose from './pages/Compose';
import Calendar from './pages/Calendar';
import Inbox from './pages/Inbox';
import Analytics from './pages/Analytics';
import Team from './pages/Team';
import { BUSINESSES } from './data/mockData';

export default function App() {
  const [activePage, setActivePage] = useState('dashboard');
  const [activeBusiness, setActiveBusiness] = useState(BUSINESSES[0]);

  const page = (() => {
    switch (activePage) {
      case 'dashboard':  return <Dashboard business={activeBusiness} />;
      case 'compose':    return <Compose business={activeBusiness} />;
      case 'calendar':   return <Calendar business={activeBusiness} />;
      case 'inbox':      return <Inbox business={activeBusiness} />;
      case 'analytics':  return <Analytics business={activeBusiness} />;
      case 'team':       return <Team business={activeBusiness} />;
      default:           return <Dashboard business={activeBusiness} />;
    }
  })();

  return (
    <div className="flex h-screen w-full overflow-hidden bg-canvas font-body">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        activeBusiness={activeBusiness}
        setActiveBusiness={setActiveBusiness}
      />
      <main className="flex-1 flex overflow-hidden">
        {page}
      </main>
    </div>
  );
}
