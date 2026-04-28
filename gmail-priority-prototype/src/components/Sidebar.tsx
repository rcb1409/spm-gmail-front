import {
  Inbox, Star, Clock, Send, FileText, ChevronDown,
  Tag, Users, Info, Pencil,
} from 'lucide-react';

const navItems = [
  { icon: Inbox, label: 'Inbox', count: 12, active: true },
  { icon: Star, label: 'Starred' },
  { icon: Clock, label: 'Snoozed' },
  { icon: Send, label: 'Sent' },
  { icon: FileText, label: 'Drafts', count: 2 },
  { icon: ChevronDown, label: 'More' },
];

const categoryItems = [
  { icon: Tag, label: 'Categories' },
  { icon: Users, label: 'Social', count: 4 },
  { icon: Info, label: 'Updates', count: 18 },
  { icon: Tag, label: 'Promotions', count: 9 },
];

export default function Sidebar() {
  return (
    <aside className="w-60 flex-shrink-0 flex flex-col py-2 pr-2">
      <button className="mx-3 mb-4 flex items-center gap-3 bg-[#c2e7ff] hover:bg-[#a8d8f8] text-[#001d35] font-medium rounded-2xl px-4 py-4 transition-colors shadow-sm">
        <Pencil size={18} />
        <span className="text-sm">Compose</span>
      </button>

      <nav className="flex flex-col gap-0.5">
        {navItems.map(({ icon: Icon, label, count, active }) => (
          <button
            key={label}
            className={`flex items-center gap-4 px-4 py-1.5 rounded-r-full text-sm transition-colors w-full text-left ${
              active
                ? 'bg-[#d3e3fd] text-[#001d35] font-semibold'
                : 'text-[#444746] hover:bg-gray-100'
            }`}
          >
            <Icon size={18} className={active ? 'text-[#001d35]' : 'text-[#444746]'} />
            <span className="flex-1">{label}</span>
            {count && (
              <span className={`text-xs font-medium ${active ? 'text-[#001d35]' : 'text-[#444746]'}`}>
                {count}
              </span>
            )}
          </button>
        ))}
      </nav>

      <div className="mt-4 pt-4 border-t border-gray-200 flex flex-col gap-0.5">
        {categoryItems.map(({ icon: Icon, label, count }) => (
          <button
            key={label}
            className="flex items-center gap-4 px-4 py-1.5 rounded-r-full text-sm text-[#444746] hover:bg-gray-100 transition-colors w-full text-left"
          >
            <Icon size={18} />
            <span className="flex-1">{label}</span>
            {count && <span className="text-xs text-[#444746]">{count}</span>}
          </button>
        ))}
      </div>
    </aside>
  );
}
