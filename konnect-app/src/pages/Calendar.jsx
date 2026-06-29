import { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import PlatformBadge from '../components/shared/PlatformBadge';
import { SCHEDULED_POSTS } from '../data/mockData';

const WEEK_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const BASE_DATE = new Date('2026-06-29'); // Monday of current week (actually it's Sunday; let's use Jun 29 as Day 0)

function getWeekDates(weekOffset) {
  const days = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date('2026-06-29');
    d.setDate(d.getDate() + weekOffset * 7 + i);
    days.push(d);
  }
  return days;
}

function formatMonth(dates) {
  const first = dates[0];
  const last = dates[6];
  if (first.getMonth() === last.getMonth()) {
    return first.toLocaleDateString('en-NG', { month: 'long', year: 'numeric' });
  }
  return `${first.toLocaleDateString('en-NG', { month: 'short' })} – ${last.toLocaleDateString('en-NG', { month: 'short', year: 'numeric' })}`;
}

function formatTime(iso) {
  const d = new Date(iso);
  return d.toLocaleTimeString('en-NG', { hour: 'numeric', minute: '2-digit', hour12: true });
}

export default function Calendar({ business }) {
  const [weekOffset, setWeekOffset] = useState(0);
  const weekDates = getWeekDates(weekOffset);
  const posts = SCHEDULED_POSTS[business.id] || [];

  const getPostsForDay = (dayIndex) => {
    const targetDay = weekOffset * 7 + dayIndex;
    return posts.filter(p => p.day === targetDay);
  };

  const today = new Date('2026-06-29');

  return (
    <div className="flex-1 min-h-screen bg-canvas overflow-hidden flex flex-col pb-16 md:pb-0">
      {/* Header */}
      <div className="px-6 py-4 border-b border-soft-border bg-canvas">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-heading font-bold text-xl text-gray-900">Calendar</h1>
            <p className="text-muted text-sm font-body">{formatMonth(weekDates)}</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setWeekOffset(v => v - 1)}
              className="w-9 h-9 rounded-xl border border-soft-border bg-white flex items-center justify-center hover:border-accent hover:text-accent transition-colors"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={() => setWeekOffset(0)}
              className="px-4 h-9 rounded-xl border border-soft-border bg-white text-sm font-medium font-body hover:border-accent hover:text-accent transition-colors"
            >
              This week
            </button>
            <button
              onClick={() => setWeekOffset(v => v + 1)}
              className="w-9 h-9 rounded-xl border border-soft-border bg-white flex items-center justify-center hover:border-accent hover:text-accent transition-colors"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Week grid */}
      <div className="flex-1 overflow-x-auto overflow-y-auto">
        <div className="min-w-[700px] h-full">
          {/* Day headers */}
          <div className="grid grid-cols-7 border-b border-soft-border sticky top-0 bg-canvas z-10">
            {weekDates.map((date, i) => {
              const isToday = date.toDateString() === today.toDateString();
              return (
                <div key={i} className={`px-3 py-3 text-center border-r border-soft-border last:border-r-0 ${isToday ? 'bg-accent/5' : ''}`}>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-muted font-body">{WEEK_DAYS[i]}</p>
                  <div className={`mt-1 w-8 h-8 rounded-full flex items-center justify-center mx-auto font-heading font-bold text-sm ${
                    isToday ? 'bg-accent text-white' : 'text-gray-900'
                  }`}>
                    {date.getDate()}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Day columns */}
          <div className="grid grid-cols-7 h-full">
            {weekDates.map((date, i) => {
              const dayPosts = getPostsForDay(i);
              const isToday = date.toDateString() === today.toDateString();
              return (
                <div
                  key={i}
                  className={`border-r border-soft-border last:border-r-0 p-2 min-h-[400px] ${isToday ? 'bg-accent/3' : ''}`}
                >
                  {dayPosts.map(post => (
                    <div
                      key={post.id}
                      className="mb-2 p-2.5 rounded-xl bg-white border border-soft-border shadow-card hover:shadow-card-hover cursor-pointer transition-shadow group"
                    >
                      <div className="flex items-center gap-1.5 mb-1.5">
                        <PlatformBadge platform={post.platform} size="xs" />
                        <span className="text-[10px] text-muted font-body">{formatTime(post.scheduledAt)}</span>
                      </div>
                      <p className="text-[11px] text-gray-700 font-body leading-snug line-clamp-3">{post.content}</p>
                    </div>
                  ))}

                  <button className="w-full mt-1 flex items-center justify-center gap-1 py-2 rounded-xl border border-dashed border-soft-border text-muted text-xs font-medium font-body hover:border-accent hover:text-accent transition-colors group">
                    <Plus size={12} className="group-hover:text-accent" />
                    Add
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
