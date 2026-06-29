import { useState } from 'react';
import { UserPlus, Check, X, Clock, RotateCcw, Mail } from 'lucide-react';
import PlatformBadge from '../components/shared/PlatformBadge';
import { TEAM_DATA } from '../data/mockData';

const ROLE_STYLES = {
  Owner: 'bg-amber-50 text-amber-700 border-amber-200',
  Manager: 'bg-blue-50 text-blue-700 border-blue-200',
  Editor: 'bg-purple-50 text-purple-700 border-purple-200',
};

const ACTIVITY_ICONS = {
  post: '📤',
  draft: '📝',
  approve: '✅',
  reply: '💬',
  schedule: '📅',
  invite: '👋',
};

function Avatar({ member }) {
  return (
    <div
      className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white shrink-0"
      style={{ backgroundColor: member.color || member.avatarColor || '#E8973A' }}
    >
      {member.initials || member.authorInitials}
    </div>
  );
}

export default function Team({ business }) {
  const data = TEAM_DATA[business.id];
  const [queue, setQueue] = useState(data.approvalQueue);
  const [showInvite, setShowInvite] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState('Editor');
  const [inviteSent, setInviteSent] = useState(false);

  const handleApprove = (id) => {
    setQueue(q => q.filter(item => item.id !== id));
  };

  const handleReject = (id) => {
    setQueue(q => q.filter(item => item.id !== id));
  };

  const handleInvite = () => {
    if (!inviteEmail.trim()) return;
    setInviteSent(true);
    setTimeout(() => {
      setInviteSent(false);
      setInviteEmail('');
      setShowInvite(false);
    }, 2000);
  };

  return (
    <div className="flex-1 min-h-screen bg-canvas p-6 pb-20 md:pb-6 overflow-y-auto">
      {/* Header */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="font-heading font-bold text-2xl text-gray-900">Team</h1>
          <p className="text-muted font-body text-sm mt-1">{data.members.length} members · {business.name}</p>
        </div>
        <button
          onClick={() => setShowInvite(v => !v)}
          className="flex items-center gap-2 bg-accent text-white px-4 py-2.5 rounded-xl text-sm font-semibold font-body hover:bg-accent-hover transition-colors shadow-sm"
        >
          <UserPlus size={15} /> Invite member
        </button>
      </div>

      {/* Invite panel */}
      {showInvite && (
        <div className="bg-white rounded-card shadow-card p-5 mb-6 border-2 border-accent/20">
          <h3 className="font-heading font-semibold text-sm text-gray-900 mb-4">Invite a team member</h3>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1 flex items-center gap-2 bg-canvas border border-soft-border rounded-xl px-3 py-2.5 focus-within:border-accent transition-colors">
              <Mail size={14} className="text-muted shrink-0" />
              <input
                value={inviteEmail}
                onChange={e => setInviteEmail(e.target.value)}
                placeholder="colleague@email.com"
                type="email"
                className="flex-1 bg-transparent text-sm font-body text-gray-700 placeholder-gray-400 outline-none"
              />
            </div>
            <select
              value={inviteRole}
              onChange={e => setInviteRole(e.target.value)}
              className="bg-canvas border border-soft-border rounded-xl px-3 py-2.5 text-sm font-body text-gray-700 outline-none focus:border-accent"
            >
              <option>Manager</option>
              <option>Editor</option>
            </select>
            <button
              onClick={handleInvite}
              className={`px-5 py-2.5 rounded-xl text-sm font-bold font-body transition-colors ${
                inviteSent ? 'bg-green-500 text-white' : 'bg-accent text-white hover:bg-accent-hover'
              }`}
            >
              {inviteSent ? '✓ Invite sent!' : 'Send invite'}
            </button>
          </div>
        </div>
      )}

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Members */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-card shadow-card p-5">
            <h2 className="font-heading font-semibold text-base text-gray-900 mb-4">Members</h2>
            <div className="space-y-4">
              {data.members.map(member => (
                <div key={member.id} className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white shrink-0"
                    style={{ backgroundColor: member.color }}
                  >
                    {member.initials}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-900 font-body truncate">{member.name}</p>
                    <p className="text-xs text-muted font-body truncate">{member.email}</p>
                  </div>
                  <div className="flex flex-col items-end gap-1.5 shrink-0">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border font-body ${ROLE_STYLES[member.role]}`}>
                      {member.role}
                    </span>
                    <span className="text-[10px] text-muted font-body">{member.lastActive}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Approval queue + Activity */}
        <div className="lg:col-span-2 space-y-5">
          {/* Approval queue */}
          <div className="bg-white rounded-card shadow-card p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-heading font-semibold text-base text-gray-900">Approval queue</h2>
              {queue.length > 0 && (
                <span className="bg-accent text-white text-[10px] font-bold px-2 py-0.5 rounded-full font-heading">
                  {queue.length} pending
                </span>
              )}
            </div>

            {queue.length === 0 ? (
              <div className="py-8 text-center">
                <div className="w-12 h-12 rounded-2xl bg-green-50 flex items-center justify-center mx-auto mb-3">
                  <Check size={20} className="text-green-500" />
                </div>
                <p className="text-sm font-semibold text-gray-700 font-body">All caught up!</p>
                <p className="text-xs text-muted font-body mt-1">No posts waiting for approval</p>
              </div>
            ) : (
              <div className="space-y-4">
                {queue.map(item => (
                  <div key={item.id} className="border border-soft-border rounded-2xl p-4 hover:border-accent/40 transition-colors">
                    <div className="flex items-start gap-3 mb-3">
                      <div
                        className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
                        style={{ backgroundColor: data.members.find(m => m.initials === item.authorInitials)?.color || '#E8973A' }}
                      >
                        {item.authorInitials}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-xs font-semibold text-gray-900 font-body">{item.author}</span>
                          <span className="text-[10px] text-muted font-body">drafted for</span>
                          <PlatformBadge platform={item.platform} size="xs" />
                          <span className="text-[10px] text-muted font-body ml-auto flex items-center gap-1">
                            <Clock size={10} /> {item.submittedAt}
                          </span>
                        </div>
                        <p className="text-sm text-gray-700 font-body mt-2 leading-relaxed bg-canvas rounded-xl p-3">
                          "{item.content}"
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2 justify-end">
                      <button
                        onClick={() => handleReject(item.id)}
                        className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-soft-border text-sm font-semibold font-body text-gray-600 hover:border-red-300 hover:text-red-600 transition-colors"
                      >
                        <RotateCcw size={13} /> Request changes
                      </button>
                      <button
                        onClick={() => handleApprove(item.id)}
                        className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-green-500 text-white text-sm font-semibold font-body hover:bg-green-600 transition-colors"
                      >
                        <Check size={13} /> Approve
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Recent activity */}
          <div className="bg-white rounded-card shadow-card p-5">
            <h2 className="font-heading font-semibold text-base text-gray-900 mb-4">Recent activity</h2>
            <ul className="space-y-0 divide-y divide-soft-border">
              {data.recentActivity.map(item => (
                <li key={item.id} className="flex items-center gap-3 py-3">
                  <span className="text-lg shrink-0">{ACTIVITY_ICONS[item.type] || '📌'}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-body text-gray-800">
                      <span className="font-semibold">{item.user}</span>{' '}
                      <span className="text-muted">{item.action}</span>
                    </p>
                  </div>
                  <span className="text-xs text-muted font-body shrink-0">{item.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
