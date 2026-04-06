import React from 'react';
import { Rocket, Target, Ruler, ShieldCheck } from 'lucide-react';
import { GenerationFilters } from '../types';

const domains = [
  "Energy", "Water", "Infrastructure", "Health Systems", 
  "Defense / Security", "AI / Automation", "Transportation", "Environment",
  "Broadcast", "Network Broadcast"
];

const scales = ["Local", "National", "Global"];

interface SidebarProps {
  onGenerate: (filters: GenerationFilters) => void;
  loading: boolean;
}

export default function Sidebar({ onGenerate, loading }: SidebarProps) {
  const [filters, setFilters] = React.useState<GenerationFilters>({
    problem: '',
    domain: domains[0],
    scale: scales[0],
    constraints: 'Low-cost, rapid deployment'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (filters.problem.trim()) {
      onGenerate(filters);
    }
  };

  return (
    <aside className="w-85 bg-slate-900 text-slate-100 p-6 flex flex-col gap-8 border-r border-slate-800 overflow-y-auto">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-blue-600 rounded-lg">
          <Rocket className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="font-bold text-lg leading-tight tracking-tight">ENGINEER_CORE</h1>
          <p className="text-[10px] text-slate-400 font-mono uppercase tracking-widest">Brainstormer v1.0</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
            <Target className="w-3 h-3" /> Problem Statement
          </label>
          <textarea
            className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-sm h-32 focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none placeholder:text-slate-500"
            placeholder="Describe the engineering challenge..."
            value={filters.problem}
            onChange={e => setFilters({ ...filters, problem: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
            <ShieldCheck className="w-3 h-3" /> Domain
          </label>
          <select
            className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none appearance-none cursor-pointer"
            value={filters.domain}
            onChange={e => setFilters({ ...filters, domain: e.target.value })}
          >
            {domains.map(d => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
            <Ruler className="w-3 h-3" /> Implementation Scale
          </label>
          <div className="grid grid-cols-3 gap-2">
            {scales.map(s => (
              <button
                key={s}
                type="button"
                onClick={() => setFilters({ ...filters, scale: s })}
                className={`py-2 text-xs font-medium rounded-md border transition-all ${
                  filters.scale === s 
                    ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-900/20' 
                    : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-500'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Constraints</label>
          <input
            className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none placeholder:text-slate-500"
            placeholder="e.g. Low-cost, modular..."
            value={filters.constraints}
            onChange={e => setFilters({ ...filters, constraints: e.target.value })}
          />
        </div>

        <button
          type="submit"
          disabled={loading || !filters.problem.trim()}
          className="mt-4 w-full bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-3.5 rounded-lg flex items-center justify-center gap-2 transition-all shadow-lg shadow-blue-900/30 active:scale-[0.98]"
        >
          {loading ? (
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span>ANALYZING...</span>
            </div>
          ) : (
            <>
              <Rocket className="w-5 h-5" />
              <span>GENERATE SOLUTIONS</span>
            </>
          )}
        </button>
      </form>

      <div className="mt-auto pt-6 border-t border-slate-800">
        <p className="text-[10px] text-slate-500 leading-relaxed">
          AI-driven engineering analysis. Solutions are grounded in physical principles and feasibility metrics.
        </p>
      </div>
    </aside>
  );
}
