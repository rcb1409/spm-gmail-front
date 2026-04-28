import { Sparkles } from 'lucide-react';

type Props = {
  enabled: boolean;
  onToggle: () => void;
  priorityCount: number;
};

export default function PriorityToggle({ enabled, onToggle, priorityCount }: Props) {
  return (
    <div className="flex items-center gap-3 px-4 py-2.5 border-b border-gray-200 bg-white">
      <Sparkles size={16} className={enabled ? 'text-rose-600' : 'text-gray-400'} />
      <span className="text-sm font-medium text-[#202124]">Smart Priority</span>

      <button
        onClick={onToggle}
        className={`relative inline-flex items-center h-6 w-11 rounded-full transition-colors duration-200 focus:outline-none ${
          enabled ? 'bg-rose-600' : 'bg-gray-300'
        }`}
        role="switch"
        aria-checked={enabled}
      >
        <span
          className={`inline-block w-4 h-4 bg-white rounded-full shadow transform transition-transform duration-200 ${
            enabled ? 'translate-x-6' : 'translate-x-1'
          }`}
        />
      </button>

      <span className={`text-sm font-semibold ${enabled ? 'text-rose-600' : 'text-gray-400'}`}>
        {enabled ? 'ON' : 'OFF'}
      </span>

      {enabled && (
        <span className="ml-1 inline-flex items-center gap-1 bg-rose-50 text-rose-700 text-xs font-medium px-2.5 py-0.5 rounded-full border border-rose-200">
          {priorityCount} high priority
        </span>
      )}
    </div>
  );
}
