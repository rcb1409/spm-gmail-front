type Tab = 'primary' | 'categories';

type Props = {
  active: Tab;
  onChange: (tab: Tab) => void;
};

export default function InboxTabs({ active, onChange }: Props) {
  return (
    <div className="flex border-b border-gray-200 bg-white flex-shrink-0">
      <button
        onClick={() => onChange('primary')}
        className={`flex items-center gap-2 px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
          active === 'primary'
            ? 'border-[#1a73e8] text-[#1a73e8]'
            : 'border-transparent text-[#444746] hover:bg-gray-50'
        }`}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="flex-shrink-0">
          <rect x="2" y="4" width="20" height="16" rx="2" stroke="currentColor" strokeWidth="1.8" fill="none"/>
          <path d="M2 9l10 6 10-6" stroke="currentColor" strokeWidth="1.8"/>
        </svg>
        Primary
      </button>
      <button
        onClick={() => onChange('categories')}
        className={`flex items-center gap-2 px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
          active === 'categories'
            ? 'border-[#f59e0b] text-[#b45309]'
            : 'border-transparent text-[#444746] hover:bg-gray-50'
        }`}
      >
        <span className="text-base leading-none">🗂️</span>
        Smart Categories
        {active !== 'categories' && (
          <span className="text-[10px] font-semibold bg-amber-100 text-amber-700 px-1.5 py-0.5 rounded-full">NEW</span>
        )}
      </button>
    </div>
  );
}
