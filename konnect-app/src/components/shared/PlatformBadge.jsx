import { PLATFORMS } from '../../data/mockData';

const sizes = {
  xs: { circle: 'w-4 h-4', text: 'text-[7px]' },
  sm: { circle: 'w-6 h-6', text: 'text-[9px]' },
  md: { circle: 'w-8 h-8', text: 'text-[11px]' },
  lg: { circle: 'w-10 h-10', text: 'text-sm' },
};

export default function PlatformBadge({ platform, size = 'sm' }) {
  const p = PLATFORMS[platform];
  if (!p) return null;
  const s = sizes[size] || sizes.sm;
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full font-bold ${s.circle} ${s.text} shrink-0`}
      style={{ backgroundColor: p.color, color: p.textColor }}
      title={p.name}
    >
      {p.label}
    </span>
  );
}
