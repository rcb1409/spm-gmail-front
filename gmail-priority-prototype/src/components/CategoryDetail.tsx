import { ChevronLeft } from 'lucide-react';
import type { MockEmail } from '../data/mockEmails';
import type { SmartCategory } from '../lib/classify';
import EmailRow from './EmailRow';

type Props = {
  category: SmartCategory;
  emails: MockEmail[];
  onBack: () => void;
};

const LABELS: Record<SmartCategory, { label: string; emoji: string; color: string }> = {
  school:   { label: 'School',   emoji: '🎓', color: 'text-blue-700' },
  finance:  { label: 'Finance',  emoji: '💳', color: 'text-emerald-700' },
  work:     { label: 'Work',     emoji: '🏢', color: 'text-violet-700' },
  personal: { label: 'Personal', emoji: '👤', color: 'text-orange-700' },
  shopping: { label: 'Shopping', emoji: '🛍️', color: 'text-pink-700' },
  noise:    { label: 'Noise',    emoji: '🔕', color: 'text-gray-500' },
};

export default function CategoryDetail({ category, emails, onBack }: Props) {
  const { label, emoji, color } = LABELS[category];

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-200 flex-shrink-0">
        <button
          onClick={onBack}
          className="p-1.5 hover:bg-gray-100 rounded-full transition-colors"
        >
          <ChevronLeft size={18} className="text-[#444746]" />
        </button>
        <span className="text-lg">{emoji}</span>
        <span className={`text-sm font-semibold ${color}`}>{label}</span>
        <span className="text-xs text-[#777]">{emails.length} emails</span>
      </div>

      {emails.length === 0 ? (
        <div className="flex-1 flex items-center justify-center text-sm text-[#777]">
          No emails in this category
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto">
          {emails.map((email) => (
            <EmailRow key={email.id} email={email} priorityEnabled={false} />
          ))}
        </div>
      )}
    </div>
  );
}
