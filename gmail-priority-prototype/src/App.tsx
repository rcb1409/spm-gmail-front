import { useState, useMemo } from 'react';
import { Search, Settings, HelpCircle, Grid3X3 } from 'lucide-react';
import Sidebar from './components/Sidebar';
import Toolbar from './components/Toolbar';
import PriorityToggle from './components/PriorityToggle';
import EmailList from './components/EmailList';
import InboxTabs from './components/InboxTabs';
import CategoryBuckets from './components/CategoryBuckets';
import CategoryDetail from './components/CategoryDetail';
import { mockEmails } from './data/mockEmails';
import { classify } from './lib/classify';
import type { SmartCategory } from './lib/classify';

type Tab = 'primary' | 'categories';

const classifiedEmails = mockEmails.map((e) => ({ email: e, classification: classify(e) }));

const priorityCount = classifiedEmails.filter((c) => c.classification.priority === 'high').length;

const categoryCounts = classifiedEmails.reduce((acc, { classification }) => {
  acc[classification.smartCategory] = (acc[classification.smartCategory] || 0) + 1;
  return acc;
}, {} as Record<SmartCategory, number>);

export default function App() {
  const [priorityEnabled, setPriorityEnabled] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>('primary');
  const [selectedCategory, setSelectedCategory] = useState<SmartCategory | null>(null);

  const categoryEmails = useMemo(() => {
    if (!selectedCategory) return [];
    return classifiedEmails
      .filter((c) => c.classification.smartCategory === selectedCategory)
      .map((c) => c.email);
  }, [selectedCategory]);

  return (
    <div className="flex flex-col h-screen bg-[#f6f8fc]">
      {/* Top bar */}
      <header className="flex items-center gap-4 px-4 py-2 bg-[#f6f8fc] flex-shrink-0">
        <div className="flex items-center gap-1 w-56 flex-shrink-0">
          <svg width="40" height="30" viewBox="0 0 40 30" fill="none">
            <path d="M3 7L20 19L37 7" stroke="#EA4335" strokeWidth="2.5" strokeLinecap="round" />
            <rect x="1" y="5" width="38" height="22" rx="3" stroke="#9AA0A6" strokeWidth="1.5" fill="none" />
            <path d="M1 7L20 19L39 7" stroke="#4285F4" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <span className="text-[22px] font-normal text-[#5f6368] ml-1" style={{ fontFamily: 'Product Sans, Google Sans, Arial, sans-serif' }}>
            Gmail
          </span>
        </div>

        <div className="flex-1 max-w-2xl">
          <div className="flex items-center gap-3 bg-[#eaf1fb] hover:bg-[#dde4f0] rounded-2xl px-4 py-2.5 transition-colors">
            <Search size={18} className="text-[#444746] flex-shrink-0" />
            <span className="text-[#777] text-sm flex-1">Search mail</span>
          </div>
        </div>

        <div className="flex items-center gap-1 ml-auto">
          <button className="p-2 hover:bg-gray-200 rounded-full transition-colors">
            <HelpCircle size={20} className="text-[#444746]" />
          </button>
          <button className="p-2 hover:bg-gray-200 rounded-full transition-colors">
            <Settings size={20} className="text-[#444746]" />
          </button>
          <button className="p-2 hover:bg-gray-200 rounded-full transition-colors">
            <Grid3X3 size={20} className="text-[#444746]" />
          </button>
          <div className="w-8 h-8 rounded-full bg-rose-500 flex items-center justify-center text-white text-sm font-medium ml-1 cursor-pointer">
            R
          </div>
        </div>
      </header>

      {/* Body */}
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />

        <main className="flex-1 flex flex-col bg-white rounded-2xl mr-4 mb-3 overflow-hidden border border-gray-200 shadow-sm">
          <Toolbar />
          <InboxTabs
            active={activeTab}
            onChange={(tab) => {
              setActiveTab(tab);
              setSelectedCategory(null);
            }}
          />

          {activeTab === 'primary' ? (
            <>
              <PriorityToggle
                enabled={priorityEnabled}
                onToggle={() => setPriorityEnabled((v) => !v)}
                priorityCount={priorityCount}
              />
              <EmailList emails={mockEmails} priorityEnabled={priorityEnabled} />
            </>
          ) : selectedCategory ? (
            <CategoryDetail
              category={selectedCategory}
              emails={categoryEmails}
              onBack={() => setSelectedCategory(null)}
            />
          ) : (
            <CategoryBuckets
              counts={categoryCounts}
              onSelect={setSelectedCategory}
            />
          )}
        </main>
      </div>
    </div>
  );
}
