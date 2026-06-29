import { useState } from 'react';
import { Search, Sparkles, UserPlus, Send, ChevronDown } from 'lucide-react';
import PlatformBadge from '../components/shared/PlatformBadge';
import { INBOX_CONVERSATIONS, AI_REPLIES } from '../data/mockData';

const TAG_STYLES = {
  Order: 'bg-green-50 text-green-700 border-green-200',
  Lead: 'bg-blue-50 text-blue-700 border-blue-200',
};

export default function Inbox({ business }) {
  const conversations = INBOX_CONVERSATIONS[business.id] || [];
  const [selected, setSelected] = useState(conversations[0] || null);
  const [reply, setReply] = useState('');
  const [threads, setThreads] = useState(
    Object.fromEntries(conversations.map(c => [c.id, c.messages]))
  );
  const [aiLoading, setAiLoading] = useState(false);
  const [filter, setFilter] = useState('All');
  const [assignOpen, setAssignOpen] = useState(false);
  const [search, setSearch] = useState('');

  const platforms = ['All', ...new Set(conversations.map(c => c.platform))];

  const visible = conversations
    .filter(c => filter === 'All' || c.platform === filter)
    .filter(c => !search || c.contact.toLowerCase().includes(search.toLowerCase()) || c.lastMessage.toLowerCase().includes(search.toLowerCase()));

  const sendReply = () => {
    if (!reply.trim() || !selected) return;
    const newMsg = { id: Date.now(), from: 'business', text: reply.trim(), time: 'Just now' };
    setThreads(prev => ({ ...prev, [selected.id]: [...(prev[selected.id] || []), newMsg] }));
    setReply('');
  };

  const handleSuggest = () => {
    if (!selected) return;
    setAiLoading(true);
    setTimeout(() => {
      const suggestion = AI_REPLIES[selected.tag] || AI_REPLIES.default;
      setReply(suggestion);
      setAiLoading(false);
    }, 1200);
  };

  const currentMessages = selected ? (threads[selected.id] || selected.messages) : [];

  return (
    <div className="flex-1 flex overflow-hidden pb-16 md:pb-0">
      {/* Conversation list */}
      <div className={`${selected ? 'hidden md:flex' : 'flex'} w-full md:w-80 shrink-0 flex-col bg-white border-r border-soft-border`}>
        {/* List header */}
        <div className="px-4 pt-4 pb-3 border-b border-soft-border">
          <h1 className="font-heading font-bold text-xl text-gray-900 mb-3">Inbox</h1>
          {/* Search */}
          <div className="flex items-center gap-2 bg-canvas rounded-xl px-3 py-2 border border-soft-border">
            <Search size={14} className="text-muted shrink-0" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search conversations…"
              className="flex-1 bg-transparent text-sm font-body text-gray-700 placeholder-gray-400 outline-none"
            />
          </div>
          {/* Platform filter */}
          <div className="flex gap-1.5 mt-3 overflow-x-auto scrollbar-hide">
            {platforms.map(p => (
              <button
                key={p}
                onClick={() => setFilter(p)}
                className={`shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold font-body transition-all ${
                  filter === p ? 'bg-gray-900 text-white' : 'bg-canvas text-muted hover:text-gray-700'
                }`}
              >
                {p !== 'All' && <PlatformBadge platform={p} size="xs" />}
                {p === 'All' ? `All (${conversations.length})` : p}
              </button>
            ))}
          </div>
        </div>

        {/* Conversation list */}
        <div className="flex-1 overflow-y-auto divide-y divide-soft-border">
          {visible.length === 0 ? (
            <div className="py-12 text-center text-sm text-muted font-body">No conversations found</div>
          ) : (
            visible.map(conv => (
              <button
                key={conv.id}
                onClick={() => setSelected(conv)}
                className={`w-full text-left px-4 py-3.5 hover:bg-canvas transition-colors ${
                  selected?.id === conv.id ? 'bg-accent/5 border-r-2 border-accent' : ''
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="relative shrink-0">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold text-white"
                      style={{ backgroundColor: conv.avatarColor }}
                    >
                      {conv.avatar}
                    </div>
                    <div className="absolute -bottom-0.5 -right-0.5">
                      <PlatformBadge platform={conv.platform} size="xs" />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-0.5">
                      <span className="font-semibold text-sm text-gray-900 font-body truncate">{conv.contact}</span>
                      <span className="text-[10px] text-muted font-body shrink-0 ml-1">{conv.time}</span>
                    </div>
                    <p className="text-xs text-muted font-body truncate leading-relaxed">{conv.lastMessage}</p>
                    <div className="flex items-center gap-1.5 mt-1.5">
                      {conv.tag && (
                        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border font-body ${TAG_STYLES[conv.tag]}`}>
                          {conv.tag}
                        </span>
                      )}
                      {conv.unread > 0 && (
                        <span className="ml-auto bg-accent text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                          {conv.unread}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </button>
            ))
          )}
        </div>
      </div>

      {/* Conversation thread */}
      {selected ? (
        <div className="flex-1 flex flex-col bg-canvas min-w-0">
          {/* Thread header */}
          <div className="flex items-center gap-3 px-5 py-3.5 bg-white border-b border-soft-border">
            <button
              className="md:hidden mr-1 text-muted hover:text-gray-700"
              onClick={() => setSelected(null)}
            >
              ←
            </button>
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold text-white shrink-0"
              style={{ backgroundColor: selected.avatarColor }}
            >
              {selected.avatar}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <p className="font-semibold text-sm text-gray-900 font-body">{selected.contact}</p>
                <PlatformBadge platform={selected.platform} size="xs" />
                {selected.tag && (
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border font-body ${TAG_STYLES[selected.tag]}`}>
                    {selected.tag}
                  </span>
                )}
              </div>
              <p className="text-xs text-muted font-body">via {selected.platform === 'IG' ? 'Instagram' : selected.platform === 'FB' ? 'Facebook' : selected.platform === 'TT' ? 'TikTok' : selected.platform === 'X' ? 'X (Twitter)' : 'WhatsApp'}</p>
            </div>
            <div className="relative">
              <button
                onClick={() => setAssignOpen(v => !v)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-soft-border bg-white text-xs font-semibold font-body text-gray-700 hover:border-accent hover:text-accent transition-colors"
              >
                <UserPlus size={13} /> Assign <ChevronDown size={11} />
              </button>
              {assignOpen && (
                <div className="absolute right-0 top-full mt-1 bg-white rounded-xl border border-soft-border shadow-card-hover z-10 w-44 py-1 overflow-hidden">
                  {['Blessing Osei', 'Amara Okafor', 'Me (Adaeze)'].map(name => (
                    <button key={name} onClick={() => setAssignOpen(false)} className="w-full text-left px-3 py-2 text-xs font-body text-gray-700 hover:bg-canvas transition-colors">
                      {name}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
            {currentMessages.map(msg => (
              <div key={msg.id} className={`flex ${msg.from === 'business' ? 'justify-end' : 'justify-start'}`}>
                {msg.from === 'contact' && (
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold text-white shrink-0 mr-2 mt-auto"
                    style={{ backgroundColor: selected.avatarColor }}
                  >
                    {selected.avatar}
                  </div>
                )}
                <div className={`max-w-[70%] ${msg.from === 'business' ? 'items-end' : 'items-start'} flex flex-col gap-0.5`}>
                  <div className={`px-3.5 py-2.5 rounded-2xl text-sm font-body leading-relaxed ${
                    msg.from === 'business'
                      ? 'bg-accent text-white rounded-br-sm'
                      : 'bg-white text-gray-800 border border-soft-border rounded-bl-sm shadow-card'
                  }`}>
                    {msg.text}
                  </div>
                  <span className="text-[10px] text-muted font-body px-1">{msg.time}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Reply box */}
          <div className="px-5 pb-4 pt-3 bg-white border-t border-soft-border">
            <div className="flex items-end gap-2">
              <div className="flex-1 bg-canvas rounded-2xl border border-soft-border px-4 py-2.5 focus-within:border-accent transition-colors">
                <textarea
                  value={reply}
                  onChange={e => setReply(e.target.value)}
                  onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendReply(); } }}
                  placeholder="Type a reply…"
                  rows={2}
                  className="w-full resize-none bg-transparent text-sm font-body text-gray-800 placeholder-gray-400 outline-none leading-relaxed"
                />
                <div className="flex items-center justify-between mt-1.5">
                  <button
                    onClick={handleSuggest}
                    disabled={aiLoading}
                    className="flex items-center gap-1 text-xs font-semibold text-accent font-body hover:underline disabled:opacity-60"
                  >
                    {aiLoading ? (
                      <><span className="w-3 h-3 rounded-full border-2 border-accent/30 border-t-accent animate-spin" /> Thinking…</>
                    ) : (
                      <><Sparkles size={12} /> Suggest reply</>
                    )}
                  </button>
                  <span className="text-[10px] text-muted font-body">Enter to send</span>
                </div>
              </div>
              <button
                onClick={sendReply}
                disabled={!reply.trim()}
                className="w-10 h-10 rounded-xl bg-accent text-white flex items-center justify-center hover:bg-accent-hover transition-colors disabled:opacity-40 shrink-0"
              >
                <Send size={15} />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 hidden md:flex items-center justify-center bg-canvas">
          <div className="text-center">
            <div className="w-16 h-16 rounded-2xl bg-soft-border flex items-center justify-center mx-auto mb-4">
              <Search size={28} className="text-muted" />
            </div>
            <p className="font-heading font-semibold text-gray-700">Select a conversation</p>
            <p className="text-sm text-muted font-body mt-1">Choose a message from the left to start replying</p>
          </div>
        </div>
      )}
    </div>
  );
}
