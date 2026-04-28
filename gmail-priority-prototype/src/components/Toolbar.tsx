import { RefreshCw, MoreVertical, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Toolbar() {
  return (
    <div className="flex items-center justify-between px-4 py-2 border-b border-gray-200">
      <div className="flex items-center gap-1">
        <input type="checkbox" className="w-4 h-4 rounded accent-gray-500 cursor-pointer" />
        <button className="p-1 hover:bg-gray-100 rounded-full transition-colors">
          <ChevronLeft size={14} className="text-gray-500" />
        </button>
        <button className="p-1.5 hover:bg-gray-100 rounded-full transition-colors">
          <RefreshCw size={16} className="text-[#444746]" />
        </button>
        <button className="p-1.5 hover:bg-gray-100 rounded-full transition-colors">
          <MoreVertical size={16} className="text-[#444746]" />
        </button>
      </div>
      <div className="text-xs text-[#444746] flex items-center gap-1">
        <span>1–28 of 28</span>
        <button className="p-1 hover:bg-gray-100 rounded-full transition-colors">
          <ChevronLeft size={16} className="text-[#444746]" />
        </button>
        <button className="p-1 hover:bg-gray-100 rounded-full transition-colors">
          <ChevronRight size={16} className="text-[#444746]" />
        </button>
      </div>
    </div>
  );
}
