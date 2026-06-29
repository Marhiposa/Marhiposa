import { CalendarDays, MessageSquare, TrendingUp, Users, ArrowRight, Clock } from 'lucide-react';
import PlatformBadge from '../components/shared/PlatformBadge';
import { SCHEDULED_POSTS } from '../data/mockData';

const STAT_ICONS = { calendar: CalendarDays, message: MessageSquare, trending: TrendingUp, users: Users };

function StatCard({ icon: Icon, label, value, sub, color }) {
  return (
    <div className="bg-white rounded-card p-5 shadow-card flex items-start gap-4">
      <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: color + '18' }}>
        <Icon size={20} style={{ color }} />
      </div>
      <div className="min-w-0">
        <p className="text-muted text-sm font-medium font-body">{label}</p>
        <p className="font-heading font-bold text-2xl text-gray-900 mt-0.5 leading-none">{value}</p>
        {sub && <p className="text-sm mt-1 font-body" style={{ color }}>{sub}</p>}
      </div>
    </div>
  );
}

function formatTime(iso) {
  const d = new Date(iso);
  return d.toLocaleTimeString('en-NG', { hour: '2-digit', minute: '2-digit', hour12: true });
}

function formatDayLabel(dayOffset) {
  if (dayOffset === 0) return 'Today';
  if (dayOffset === 1) return 'Tomorrow';
  const d = new Date('2026-06-29');
  d.setDate(d.getDate() + dayOffset);
  return d.toLocaleDateString('en-NG', { weekday: 'short', month: 'short', day: 'numeric' });
}

export default function Dashboard({ business }) {
  const posts = SCHEDULED_POSTS[business.id] || [];
  const upcomingPosts = posts.slice(0, 6);

  const unreadCount = business.id === 'tiwa' ? 8 : business.id === 'bukka' ? 4 : 3;
  const replyRate = business.id === 'tiwa' ? '87%' : business.id === 'bukka' ? '91%' : '78%';
  const newFollowers = business.id === 'tiwa' ? '+234' : business.id === 'bukka' ? '+89' : '+1,204';

  return (
    <div className="flex-1 min-h-screen bg-canvas p-6 pb-20 md:pb-6 overflow-y-auto">
      {/* Header */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="font-heading font-bold text-2xl text-gray-900">
            Good morning, Adaeze! 👋
          </h1>
          <p className="text-muted font-body text-sm mt-1">
            Sunday, 29 June 2026 · {business.name}
          </p>
        </div>
        <div className="hidden md:flex items-center gap-2 bg-white rounded-xl px-4 py-2.5 shadow-card border border-soft-border">
          <CalendarDays size={16} className="text-accent" />
          <span className="text-sm font-medium font-body text-gray-700">Jun 29, 2026</span>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard icon={CalendarDays} label="Posts Scheduled" value={String(posts.length)} sub="this week" color="#E8973A" />
        <StatCard icon={MessageSquare} label="Unread Messages" value={String(unreadCount)} sub="needs attention" color="#E1306C" />
        <StatCard icon={TrendingUp} label="Reply Rate" value={replyRate} sub="vs 79% last mo." color="#25D366" />
        <StatCard icon={Users} label="New Followers" value={newFollowers} sub="across all platforms" color="#1877F2" />
      </div>

      <div className="grid lg:grid-cols-5 gap-6">
        {/* Coming up */}
        <div className="lg:col-span-3 bg-white rounded-card shadow-card p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-heading font-semibold text-base text-gray-900">Coming up</h2>
            <button className="text-accent text-sm font-medium flex items-center gap-1 hover:gap-2 transition-all">
              View calendar <ArrowRight size={14} />
            </button>
          </div>

          {upcomingPosts.length === 0 ? (
            <div className="text-center py-8 text-muted">
              <CalendarDays size={32} className="mx-auto mb-2 opacity-40" />
              <p className="font-body text-sm">No posts scheduled yet</p>
            </div>
          ) : (
            <ul className="space-y-3">
              {upcomingPosts.map(post => (
                <li key={post.id} className="flex items-start gap-3 p-3 rounded-xl hover:bg-canvas transition-colors group cursor-pointer">
                  <PlatformBadge platform={post.platform} size="md" />
                  <div className="flex-1 min-w-0">
                    <p className="font-body text-sm text-gray-800 leading-snug line-clamp-2">{post.content}</p>
                    <div className="flex items-center gap-1.5 mt-1.5">
                      <Clock size={11} className="text-muted" />
                      <span className="text-xs text-muted font-body">
                        {formatDayLabel(post.day)} · {formatTime(post.scheduledAt)}
                      </span>
                    </div>
                  </div>
                  <ArrowRight size={14} className="text-soft-border group-hover:text-accent transition-colors shrink-0 mt-0.5" />
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Quick overview */}
        <div className="lg:col-span-2 space-y-4">
          {/* Platforms connected */}
          <div className="bg-white rounded-card shadow-card p-5">
            <h2 className="font-heading font-semibold text-base text-gray-900 mb-4">Connected platforms</h2>
            <div className="space-y-3">
              {business.platforms.map(platform => (
                <div key={platform} className="flex items-center gap-3">
                  <PlatformBadge platform={platform} size="md" />
                  <div className="flex-1">
                    <p className="font-body text-sm font-medium text-gray-800">
                      {platform === 'IG' ? 'Instagram' : platform === 'FB' ? 'Facebook' : platform === 'TT' ? 'TikTok' : platform === 'X' ? 'X (Twitter)' : 'WhatsApp'}
                    </p>
                    <p className="text-xs text-muted font-body">
                      {(business.followers[platform] || 0).toLocaleString('en-NG')} followers
                    </p>
                  </div>
                  <span className="w-2 h-2 rounded-full bg-green-400 shrink-0" />
                </div>
              ))}
            </div>
          </div>

          {/* Plan badge */}
          <div className="rounded-card p-5 border-2 border-soft-border bg-white">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-muted font-body">Current Plan</span>
              <span className="bg-accent/10 text-accent text-xs font-bold px-2.5 py-1 rounded-full font-heading">
                {business.plan}
              </span>
            </div>
            <p className="font-heading font-bold text-xl text-gray-900">{business.planPrice}</p>
            <p className="text-xs text-muted font-body mt-1">Renews July 29, 2026</p>
            <button className="mt-3 w-full bg-canvas border border-soft-border text-sm font-medium font-body text-gray-700 py-2 rounded-xl hover:border-accent hover:text-accent transition-colors">
              Manage plan
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
