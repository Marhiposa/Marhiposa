import { TrendingUp, TrendingDown, Users, Heart, Eye, Link } from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend,
} from 'recharts';
import PlatformBadge from '../components/shared/PlatformBadge';
import { ANALYTICS_DATA } from '../data/mockData';

const STAT_ICONS = { users: Users, heart: Heart, eye: Eye, link: Link };

function StatCard({ stat }) {
  return (
    <div className="bg-white rounded-card shadow-card p-5">
      <p className="text-sm text-muted font-body font-medium">{stat.label}</p>
      <p className="font-heading font-bold text-2xl text-gray-900 mt-1">{stat.value}</p>
      <div className={`flex items-center gap-1 mt-2 text-sm font-medium font-body ${stat.up ? 'text-green-600' : 'text-red-500'}`}>
        {stat.up ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
        <span>{stat.change}% vs last month</span>
      </div>
    </div>
  );
}

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white rounded-xl border border-soft-border shadow-card-hover p-3">
        <p className="font-semibold text-xs font-body text-gray-900 mb-2">{label}</p>
        {payload.map(p => (
          <div key={p.name} className="flex items-center gap-2 text-xs font-body text-gray-700">
            <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: p.fill }} />
            {p.name}: <span className="font-semibold">{p.value.toLocaleString('en-NG')}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function Analytics({ business }) {
  const data = ANALYTICS_DATA[business.id];

  return (
    <div className="flex-1 min-h-screen bg-canvas p-6 pb-20 md:pb-6 overflow-y-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-heading font-bold text-2xl text-gray-900">Analytics</h1>
        <p className="text-muted font-body text-sm mt-1">Performance overview · Last 30 days vs previous 30 days</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {data.stats.map((s, i) => <StatCard key={i} stat={s} />)}
      </div>

      {/* Chart */}
      <div className="bg-white rounded-card shadow-card p-5 mb-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="font-heading font-semibold text-base text-gray-900">Engagement by platform</h2>
            <p className="text-xs text-muted font-body mt-0.5">Reach vs engagement — last 30 days</p>
          </div>
          <div className="flex items-center gap-3">
            {business.platforms.map(p => <PlatformBadge key={p} platform={p} size="sm" />)}
          </div>
        </div>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={data.chartData} barGap={4} barCategoryGap="30%">
            <CartesianGrid strokeDasharray="3 3" stroke="#ECE6DA" vertical={false} />
            <XAxis
              dataKey="platform"
              tick={{ fontSize: 12, fontFamily: 'Inter', fill: '#9B8E7A' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 11, fontFamily: 'Inter', fill: '#9B8E7A' }}
              axisLine={false}
              tickLine={false}
              tickFormatter={v => v >= 1000 ? `${(v / 1000).toFixed(0)}k` : v}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: '#FAF7F1' }} />
            <Legend
              iconType="circle"
              iconSize={8}
              wrapperStyle={{ fontSize: '12px', fontFamily: 'Inter', paddingTop: '12px' }}
            />
            <Bar dataKey="Reach" fill="#E8973A" radius={[4, 4, 0, 0]} />
            <Bar dataKey="Engagement" fill="#0F1F1A" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Top performing posts */}
      <div className="bg-white rounded-card shadow-card p-5">
        <h2 className="font-heading font-semibold text-base text-gray-900 mb-4">Top performing posts</h2>
        <div className="space-y-0 divide-y divide-soft-border">
          {data.topPosts.map((post, i) => (
            <div key={post.id} className="flex items-center gap-4 py-3.5">
              <span className="font-heading font-bold text-2xl text-soft-border w-6 shrink-0">{i + 1}</span>
              <PlatformBadge platform={post.platform} size="md" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-body text-gray-800 truncate">{post.content}</p>
                <p className="text-xs text-muted font-body mt-0.5">{post.date}</p>
              </div>
              <div className="text-right shrink-0">
                <div className="flex items-center gap-3">
                  <div>
                    <p className="text-[10px] text-muted font-body uppercase tracking-wide">Reach</p>
                    <p className="font-heading font-semibold text-sm text-gray-900">{post.reach.toLocaleString('en-NG')}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-muted font-body uppercase tracking-wide">Engage</p>
                    <p className="font-heading font-semibold text-sm text-accent">{post.engagement.toLocaleString('en-NG')}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
