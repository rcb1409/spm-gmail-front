import type { SmartCategory } from '../lib/classify';

type Props = {
  counts: Record<SmartCategory, number>;
  onSelect: (cat: SmartCategory) => void;
};

const CATEGORIES: { key: SmartCategory; label: string; emoji: string; description: string; color: string; bg: string }[] = [
  {
    key: 'school',
    label: 'School',
    emoji: '🎓',
    description: 'Professors, Canvas, registrar, deadlines',
    color: 'text-blue-700',
    bg: 'hover:bg-blue-50',
  },
  {
    key: 'finance',
    label: 'Finance',
    emoji: '💳',
    description: 'Payments, receipts, bank notifications',
    color: 'text-emerald-700',
    bg: 'hover:bg-emerald-50',
  },
  {
    key: 'work',
    label: 'Work',
    emoji: '🏢',
    description: 'Recruiters, interviews, GitHub, LinkedIn',
    color: 'text-violet-700',
    bg: 'hover:bg-violet-50',
  },
  {
    key: 'personal',
    label: 'Personal',
    emoji: '👤',
    description: 'Clubs, friends, personal accounts',
    color: 'text-orange-700',
    bg: 'hover:bg-orange-50',
  },
  {
    key: 'shopping',
    label: 'Shopping',
    emoji: '🛍️',
    description: 'Orders, deliveries, retail',
    color: 'text-pink-700',
    bg: 'hover:bg-pink-50',
  },
  {
    key: 'noise',
    label: 'Noise',
    emoji: '🔕',
    description: 'Newsletters, promotions, digests',
    color: 'text-gray-500',
    bg: 'hover:bg-gray-50',
  },
];

export default function CategoryBuckets({ counts, onSelect }: Props) {
  return (
    <div className="flex-1 overflow-y-auto">
      <div className="px-4 py-4 border-b border-gray-100">
        <p className="text-sm text-[#444746]">
          Your inbox organized by what matters to you — not how it was sent.
        </p>
      </div>
      <div className="divide-y divide-gray-100">
        {CATEGORIES.map(({ key, label, emoji, description, color, bg }) => (
          <button
            key={key}
            onClick={() => onSelect(key)}
            className={`w-full flex items-center gap-4 px-6 py-4 text-left transition-colors ${bg} group`}
          >
            <span className="text-2xl flex-shrink-0 w-8 text-center">{emoji}</span>
            <div className="flex-1 min-w-0">
              <div className={`text-sm font-semibold ${color}`}>{label}</div>
              <div className="text-xs text-[#777] mt-0.5">{description}</div>
            </div>
            <div className="flex items-center gap-3 flex-shrink-0">
              {counts[key] > 0 && (
                <span className={`text-sm font-medium ${color}`}>{counts[key]}</span>
              )}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-gray-300 group-hover:text-gray-400 transition-colors">
                <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
