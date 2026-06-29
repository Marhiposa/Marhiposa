import { useState, useRef } from 'react';
import {
  Sparkles, ImagePlus, Calendar, Send, Clock, X, ChevronDown,
  Heart, MessageCircle, Share2, Repeat2, Bookmark,
} from 'lucide-react';
import PlatformBadge from '../components/shared/PlatformBadge';
import { PLATFORMS, AI_CAPTIONS } from '../data/mockData';

function PlatformToggle({ platform, active, onToggle }) {
  const p = PLATFORMS[platform];
  return (
    <button
      onClick={() => onToggle(platform)}
      className={`flex items-center gap-2 px-3.5 py-2 rounded-full text-sm font-medium font-body transition-all border ${
        active
          ? 'text-white border-transparent shadow-sm'
          : 'bg-white text-gray-600 border-soft-border hover:border-gray-300'
      }`}
      style={active ? { backgroundColor: p.color, borderColor: p.color } : {}}
    >
      <span
        className="w-4 h-4 rounded-full flex items-center justify-center text-[8px] font-bold"
        style={{ backgroundColor: active ? 'rgba(255,255,255,0.25)' : p.color, color: '#fff' }}
      >
        {p.label}
      </span>
      {p.name}
    </button>
  );
}

function IGPreview({ text, business }) {
  return (
    <div className="bg-white rounded-2xl border border-soft-border overflow-hidden">
      <div className="flex items-center gap-2.5 p-3 border-b border-soft-border">
        <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white" style={{ background: 'linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)' }}>
          {business.initials}
        </div>
        <div>
          <p className="text-xs font-semibold text-gray-900">{business.handle || business.name.toLowerCase().replace(/[^a-z]/g, '')}</p>
          <p className="text-[10px] text-muted">Sponsored</p>
        </div>
        <span className="ml-auto text-muted">•••</span>
      </div>
      <div className="bg-gray-100 h-40 flex items-center justify-center">
        <ImagePlus size={28} className="text-gray-300" />
      </div>
      <div className="p-3">
        <div className="flex gap-4 mb-2">
          <Heart size={20} className="text-gray-700" />
          <MessageCircle size={20} className="text-gray-700" />
          <Share2 size={20} className="text-gray-700" />
          <Bookmark size={20} className="text-gray-700 ml-auto" />
        </div>
        <p className="text-xs font-semibold text-gray-900">1,204 likes</p>
        <p className="text-xs text-gray-800 mt-1 leading-relaxed">
          <span className="font-semibold">{business.handle || 'yourbusiness'}</span>{' '}
          {text || <span className="text-gray-400 italic">Your caption will appear here…</span>}
        </p>
      </div>
    </div>
  );
}

function FBPreview({ text, business }) {
  return (
    <div className="bg-white rounded-2xl border border-soft-border overflow-hidden">
      <div className="flex items-center gap-2.5 p-3 border-b border-soft-border">
        <div className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold text-white" style={{ backgroundColor: business.color }}>
          {business.initials}
        </div>
        <div>
          <p className="text-xs font-semibold text-gray-900">{business.name}</p>
          <div className="flex items-center gap-1">
            <p className="text-[10px] text-muted">Just now · </p>
            <span className="text-[10px] text-muted">🌐</span>
          </div>
        </div>
        <span className="ml-auto text-muted">•••</span>
      </div>
      <div className="p-3">
        <p className="text-xs text-gray-800 leading-relaxed">
          {text || <span className="text-gray-400 italic">Your post will appear here…</span>}
        </p>
      </div>
      <div className="bg-gray-100 h-32 flex items-center justify-center">
        <ImagePlus size={24} className="text-gray-300" />
      </div>
      <div className="flex divide-x divide-soft-border border-t border-soft-border">
        {['👍 Like', '💬 Comment', '↗ Share'].map(a => (
          <button key={a} className="flex-1 text-[11px] font-semibold text-gray-600 py-2 hover:bg-gray-50 transition-colors">{a}</button>
        ))}
      </div>
    </div>
  );
}

function XPreview({ text, business }) {
  return (
    <div className="bg-white rounded-2xl border border-soft-border p-3">
      <div className="flex gap-2.5">
        <div className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold text-white shrink-0" style={{ backgroundColor: business.color }}>
          {business.initials}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <p className="text-xs font-bold text-gray-900">{business.name}</p>
            <p className="text-[10px] text-muted">@{business.handle || 'yourbusiness'} · now</p>
          </div>
          <p className="text-xs text-gray-800 mt-1 leading-relaxed">
            {text || <span className="text-gray-400 italic">Your tweet will appear here…</span>}
          </p>
          <div className="flex gap-5 mt-2.5">
            {[MessageCircle, Repeat2, Heart, Share2].map((Icon, i) => (
              <div key={i} className="flex items-center gap-1 text-muted">
                <Icon size={14} />
                <span className="text-[10px]">{[0, 0, 0, ''][i]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function TTPreview({ text }) {
  return (
    <div className="bg-gray-900 rounded-2xl overflow-hidden relative" style={{ aspectRatio: '9/16', maxHeight: '220px' }}>
      <div className="absolute inset-0 flex flex-col justify-end p-3">
        <p className="text-white text-xs font-semibold leading-relaxed line-clamp-3">
          {text || <span className="text-white/50 italic">Your TikTok caption…</span>}
        </p>
        <p className="text-white/70 text-[10px] mt-1">♫ Original sound</p>
      </div>
      <div className="absolute right-2 bottom-8 flex flex-col gap-4 items-center">
        {[Heart, MessageCircle, Share2, Bookmark].map((Icon, i) => (
          <div key={i} className="flex flex-col items-center gap-0.5">
            <Icon size={20} className="text-white" />
            <span className="text-white text-[9px]">{['0', '0', '0', ''][i]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function WAPreview({ text, business }) {
  return (
    <div className="bg-[#ECE5DD] rounded-2xl p-3 min-h-[120px]">
      <div className="flex items-center gap-2 mb-3 pb-2 border-b border-[#D4CFC8]">
        <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white" style={{ backgroundColor: '#25D366' }}>
          {business.initials}
        </div>
        <div>
          <p className="text-xs font-bold text-gray-900">{business.name}</p>
          <p className="text-[10px] text-muted">Business Account</p>
        </div>
      </div>
      <div className="bg-white rounded-xl rounded-tl-none p-2.5 shadow-sm max-w-[85%]">
        <p className="text-xs text-gray-800 leading-relaxed">
          {text || <span className="text-gray-400 italic">Your broadcast message…</span>}
        </p>
        <p className="text-[9px] text-muted text-right mt-1">10:00 AM ✓✓</p>
      </div>
    </div>
  );
}

const PREVIEW_MAP = { IG: IGPreview, FB: FBPreview, X: XPreview, TT: TTPreview, WA: WAPreview };

export default function Compose({ business }) {
  const [text, setText] = useState('');
  const [selected, setSelected] = useState(['IG']);
  const [scheduleMode, setScheduleMode] = useState(false);
  const [scheduleDate, setScheduleDate] = useState('2026-06-30');
  const [scheduleTime, setScheduleTime] = useState('10:00');
  const [aiLoading, setAiLoading] = useState(false);
  const [published, setPublished] = useState(false);
  const textareaRef = useRef(null);

  const toggle = (p) => {
    setSelected(prev =>
      prev.includes(p) ? prev.filter(x => x !== p) : [...prev, p]
    );
  };

  const handleAI = () => {
    setAiLoading(true);
    setTimeout(() => {
      const captions = AI_CAPTIONS[business.id] || AI_CAPTIONS.tiwa;
      setText(captions[Math.floor(Math.random() * captions.length)]);
      setAiLoading(false);
    }, 1400);
  };

  const handlePublish = () => {
    if (!text.trim()) return;
    setPublished(true);
    setTimeout(() => setPublished(false), 3000);
    setText('');
  };

  const charCount = text.length;
  const charLimit = 280;

  return (
    <div className="flex-1 min-h-screen bg-canvas overflow-y-auto pb-20 md:pb-0">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-canvas border-b border-soft-border px-6 py-4">
        <h1 className="font-heading font-bold text-xl text-gray-900">Compose</h1>
        <p className="text-muted font-body text-sm">Write once, publish everywhere</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 p-6">
        {/* Compose panel */}
        <div className="flex-1 space-y-4">
          {/* Platform toggles */}
          <div className="bg-white rounded-card shadow-card p-4">
            <p className="text-xs font-semibold text-muted uppercase tracking-wider font-body mb-3">Publish to</p>
            <div className="flex flex-wrap gap-2">
              {business.platforms.map(p => (
                <PlatformToggle key={p} platform={p} active={selected.includes(p)} onToggle={toggle} />
              ))}
            </div>
          </div>

          {/* Text area */}
          <div className="bg-white rounded-card shadow-card overflow-hidden">
            <div className="p-4">
              <textarea
                ref={textareaRef}
                value={text}
                onChange={e => setText(e.target.value)}
                placeholder="What do you want to share? Write something amazing for your audience…"
                className="w-full resize-none font-body text-sm text-gray-800 placeholder-gray-300 outline-none leading-relaxed min-h-[140px]"
                rows={6}
              />
            </div>
            <div className="flex items-center justify-between px-4 py-2.5 border-t border-soft-border bg-canvas/50">
              <div className="flex items-center gap-2">
                <button className="p-2 rounded-lg hover:bg-soft-border transition-colors text-muted hover:text-gray-700">
                  <ImagePlus size={18} />
                </button>
                <button
                  onClick={handleAI}
                  disabled={aiLoading}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-accent/10 text-accent text-xs font-semibold font-body hover:bg-accent/20 transition-colors disabled:opacity-60"
                >
                  {aiLoading ? (
                    <>
                      <span className="w-3 h-3 rounded-full border-2 border-accent/40 border-t-accent animate-spin" />
                      Generating…
                    </>
                  ) : (
                    <><Sparkles size={13} /> AI Caption</>
                  )}
                </button>
              </div>
              <span className={`text-xs font-body font-medium ${charCount > charLimit ? 'text-red-500' : 'text-muted'}`}>
                {charCount}/{charLimit}
              </span>
            </div>
          </div>

          {/* Schedule / Publish */}
          <div className="bg-white rounded-card shadow-card p-4">
            <div className="flex items-center gap-2 mb-3">
              <button
                onClick={() => setScheduleMode(false)}
                className={`flex-1 py-2 rounded-xl text-sm font-semibold font-body transition-all ${!scheduleMode ? 'bg-gray-900 text-white' : 'text-muted hover:bg-canvas'}`}
              >
                Publish now
              </button>
              <button
                onClick={() => setScheduleMode(true)}
                className={`flex-1 py-2 rounded-xl text-sm font-semibold font-body transition-all flex items-center justify-center gap-1.5 ${scheduleMode ? 'bg-accent text-white' : 'text-muted hover:bg-canvas'}`}
              >
                <Clock size={14} /> Schedule
              </button>
            </div>

            {scheduleMode && (
              <div className="flex gap-3 mt-3">
                <input
                  type="date"
                  value={scheduleDate}
                  onChange={e => setScheduleDate(e.target.value)}
                  className="flex-1 bg-canvas border border-soft-border rounded-xl px-3 py-2 text-sm font-body text-gray-700 outline-none focus:border-accent"
                />
                <input
                  type="time"
                  value={scheduleTime}
                  onChange={e => setScheduleTime(e.target.value)}
                  className="w-32 bg-canvas border border-soft-border rounded-xl px-3 py-2 text-sm font-body text-gray-700 outline-none focus:border-accent"
                />
              </div>
            )}

            <button
              onClick={handlePublish}
              disabled={!text.trim() || selected.length === 0}
              className={`mt-3 w-full py-3 rounded-xl text-sm font-bold font-body flex items-center justify-center gap-2 transition-all ${
                published
                  ? 'bg-green-500 text-white'
                  : text.trim() && selected.length > 0
                  ? 'bg-accent text-white hover:bg-accent-hover shadow-sm'
                  : 'bg-gray-100 text-gray-400 cursor-not-allowed'
              }`}
            >
              {published ? (
                '✓ Posted successfully!'
              ) : scheduleMode ? (
                <><Calendar size={15} /> Schedule post</>
              ) : (
                <><Send size={15} /> Publish now</>
              )}
            </button>
          </div>
        </div>

        {/* Previews panel */}
        <div className="lg:w-80 space-y-4">
          <div className="flex items-center gap-2">
            <h2 className="font-heading font-semibold text-sm text-gray-700">Live preview</h2>
            <span className="text-xs text-muted font-body">({selected.length} platform{selected.length !== 1 ? 's' : ''})</span>
          </div>

          {selected.length === 0 ? (
            <div className="bg-white rounded-card shadow-card p-8 text-center">
              <p className="text-sm text-muted font-body">Select at least one platform to see a preview</p>
            </div>
          ) : (
            selected.map(p => {
              const Preview = PREVIEW_MAP[p];
              return Preview ? (
                <div key={p}>
                  <div className="flex items-center gap-2 mb-2">
                    <PlatformBadge platform={p} size="xs" />
                    <span className="text-xs font-semibold text-muted font-body">{PLATFORMS[p].name}</span>
                  </div>
                  <Preview text={text} business={business} />
                </div>
              ) : null;
            })
          )}
        </div>
      </div>
    </div>
  );
}
