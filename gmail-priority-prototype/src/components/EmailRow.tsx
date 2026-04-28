import { Star, Paperclip } from 'lucide-react';
import type { MockEmail } from '../data/mockEmails';
import { classify } from '../lib/classify';

type Props = {
  email: MockEmail;
  priorityEnabled: boolean;
};

export default function EmailRow({ email, priorityEnabled }: Props) {
  const classification = classify(email);
  const isHighlighted = priorityEnabled && classification.priority === 'high';

  return (
    <div
      className={`group flex items-center gap-1 px-2 border-b border-gray-100 cursor-default transition-all duration-150 relative
        ${isHighlighted
          ? 'border-l-4 border-l-rose-600 bg-rose-50/40 hover:shadow-sm hover:bg-rose-50/60'
          : 'hover:shadow-sm hover:bg-gray-50'}
        ${email.read ? 'bg-white' : isHighlighted ? '' : 'bg-white font-medium'}
      `}
      style={{ height: '36px', minHeight: '36px' }}
    >
      {/* Checkbox + star */}
      <input
        type="checkbox"
        className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity accent-gray-500 cursor-pointer flex-shrink-0"
        onClick={(e) => e.stopPropagation()}
      />
      <button className="p-1 text-gray-300 hover:text-yellow-400 transition-colors flex-shrink-0">
        <Star size={14} fill="none" />
      </button>

      {/* Sender name */}
      <span
        className={`flex-shrink-0 text-sm truncate ${
          email.read ? 'text-[#444746] font-normal' : 'text-[#202124] font-semibold'
        }`}
        style={{ width: '160px' }}
      >
        {email.sender}
      </span>

      {/* Subject + snippet + priority chip */}
      <div className="flex-1 flex items-center gap-2 min-w-0 overflow-hidden">
        <span className={`text-sm flex-shrink-0 ${email.read ? 'text-[#202124]' : 'text-[#202124] font-semibold'}`}>
          {email.subject}
        </span>
        <span className="text-sm text-[#777] truncate">
          – {email.snippet}
        </span>
        {isHighlighted && classification.reason && (
          <span className={`flex-shrink-0 flex items-center gap-1 text-xs font-medium px-1.5 py-0.5 rounded-full bg-white/80 border ${
            classification.category === 'academic'
              ? 'border-blue-200 text-blue-700'
              : classification.category === 'recruiting'
              ? 'border-emerald-200 text-emerald-700'
              : 'border-rose-200 text-rose-700'
          }`}>
            <span className={`w-1.5 h-1.5 rounded-full inline-block ${
              classification.category === 'academic'
                ? 'bg-blue-500'
                : classification.category === 'recruiting'
                ? 'bg-emerald-500'
                : 'bg-rose-500'
            }`} />
            {classification.reason}
          </span>
        )}
      </div>

      {/* Attachment + timestamp */}
      <div className="flex items-center gap-1 flex-shrink-0 ml-2">
        {email.hasAttachment && (
          <Paperclip size={13} className="text-[#777]" />
        )}
        <span className="text-xs text-[#444746] w-20 text-right">{email.timestamp}</span>
      </div>
    </div>
  );
}
