import { useState } from 'react';
import {
  LayoutDashboard, PenSquare, CalendarDays, Inbox, BarChart2, Users,
  ChevronDown, Check, Settings, LogOut, Zap,
} from 'lucide-react';
import { BUSINESSES } from '../../data/mockData';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'compose', label: 'Compose', icon: PenSquare },
  { id: 'calendar', label: 'Calendar', icon: CalendarDays },
  { id: 'inbox', label: 'Inbox', icon: Inbox },
  { id: 'analytics', label: 'Analytics', icon: BarChart2 },
  { id: 'team', label: 'Team', icon: Users },
];

export default function Sidebar({ activePage, setActivePage, activeBusiness, setActiveBusiness }) {
  const [bizOpen, setBizOpen] = useState(false);

  return (
    <>
      {/* Mobile bottom nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-sidebar border-t border-sidebar-active flex justify-around items-center h-16 px-2">
        {NAV_ITEMS.map(({ id, icon: Icon, label }) => (
          <button
            key={id}
            onClick={() => setActivePage(id)}
            className={`flex flex-col items-center gap-0.5 px-2 py-1 rounded-lg transition-colors ${
              activePage === id ? 'text-accent' : 'text-sidebar-text hover:text-white'
            }`}
          >
            <Icon size={20} />
            <span className="text-[10px] font-medium">{label}</span>
          </button>
        ))}
      </nav>

      {/* Desktop sidebar */}
      <aside className="hidden md:flex flex-col w-60 shrink-0 bg-sidebar h-screen overflow-y-auto scrollbar-hide">
        {/* Logo */}
        <div className="px-5 pt-6 pb-5 border-b border-sidebar-active">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center shrink-0">
              <Zap size={16} className="text-white" fill="white" />
            </div>
            <span className="font-heading font-bold text-white text-lg tracking-tight">Konnect</span>
          </div>
        </div>

        {/* Business switcher */}
        <div className="px-3 pt-4 pb-3">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-sidebar-text px-2 mb-2">Workspace</p>
          <div className="relative">
            <button
              onClick={() => setBizOpen(v => !v)}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl bg-sidebar-active hover:bg-sidebar-hover transition-colors group"
            >
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 text-xs font-bold text-white"
                style={{ backgroundColor: activeBusiness.color }}
              >
                {activeBusiness.initials}
              </div>
              <div className="flex-1 text-left min-w-0">
                <p className="text-white text-sm font-semibold truncate leading-tight">{activeBusiness.name}</p>
                <p className="text-sidebar-text text-[11px] truncate leading-tight">{activeBusiness.category}</p>
              </div>
              <ChevronDown size={14} className={`text-sidebar-text shrink-0 transition-transform ${bizOpen ? 'rotate-180' : ''}`} />
            </button>

            {bizOpen && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-sidebar-active rounded-xl border border-sidebar-hover overflow-hidden z-50 shadow-xl">
                {BUSINESSES.map(biz => (
                  <button
                    key={biz.id}
                    onClick={() => { setActiveBusiness(biz); setBizOpen(false); }}
                    className="w-full flex items-center gap-3 px-3 py-2.5 hover:bg-sidebar-hover transition-colors"
                  >
                    <div
                      className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 text-[11px] font-bold text-white"
                      style={{ backgroundColor: biz.color }}
                    >
                      {biz.initials}
                    </div>
                    <div className="flex-1 text-left min-w-0">
                      <p className="text-white text-sm font-medium truncate leading-tight">{biz.name}</p>
                      <p className="text-sidebar-text text-[11px] truncate">{biz.plan} · {biz.planPrice}</p>
                    </div>
                    {activeBusiness.id === biz.id && (
                      <Check size={14} className="text-accent shrink-0" />
                    )}
                  </button>
                ))}
                <div className="border-t border-sidebar-hover px-3 py-2">
                  <button className="w-full text-left text-[11px] text-accent font-medium hover:underline">
                    + Add business
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-2">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-sidebar-text px-2 mb-2">Menu</p>
          <ul className="space-y-0.5">
            {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
              const active = activePage === id;
              return (
                <li key={id}>
                  <button
                    onClick={() => setActivePage(id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                      active
                        ? 'bg-sidebar-active text-white'
                        : 'text-sidebar-text hover:bg-sidebar-hover hover:text-white'
                    }`}
                  >
                    {active && (
                      <span className="absolute left-3 w-0.5 h-5 bg-accent rounded-full" style={{ marginLeft: '-4px' }} />
                    )}
                    <Icon size={17} className={active ? 'text-accent' : ''} />
                    <span>{label}</span>
                    {id === 'inbox' && (
                      <span className="ml-auto bg-accent text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                        5
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Bottom user area */}
        <div className="px-3 pb-5 pt-3 border-t border-sidebar-active">
          <div className="flex items-center gap-3 px-2 py-2 rounded-xl hover:bg-sidebar-hover transition-colors cursor-pointer group">
            <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center shrink-0">
              <span className="text-accent text-xs font-bold">AA</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-semibold leading-tight truncate">Adaeze Anya</p>
              <p className="text-sidebar-text text-[11px] truncate">adaeze@konnect.ng</p>
            </div>
            <Settings size={14} className="text-sidebar-text group-hover:text-white transition-colors shrink-0" />
          </div>
        </div>
      </aside>
    </>
  );
}
