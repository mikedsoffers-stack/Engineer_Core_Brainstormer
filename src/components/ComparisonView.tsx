import { EngineeringIdea } from '../types';
import { Check, X, Scale, Zap, Cpu, Package, BarChart3 } from 'lucide-react';

interface ComparisonViewProps {
  ideas: EngineeringIdea[];
  onRemove: (id: string) => void;
}

export default function ComparisonView({ ideas, onRemove }: ComparisonViewProps) {
  if (ideas.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-slate-500 gap-4">
        <Scale className="w-12 h-12 opacity-20" />
        <p className="text-sm font-mono uppercase tracking-widest">No ideas saved for comparison</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto pb-8">
      <table className="w-full border-separate border-spacing-x-4 min-w-[800px]">
        <thead>
          <tr>
            <th className="w-48"></th>
            {ideas.map(idea => (
              <th key={idea.id} className="p-6 bg-slate-900 border border-slate-800 rounded-t-2xl text-left relative group">
                <button 
                  onClick={() => onRemove(idea.id)}
                  className="absolute -top-2 -right-2 p-1.5 bg-rose-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                >
                  <X className="w-3 h-3" />
                </button>
                <div className="text-[10px] font-bold text-blue-500 uppercase mb-2">{idea.domain}</div>
                <h3 className="text-lg font-bold text-slate-100 leading-tight">{idea.title}</h3>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="space-y-4">
          <tr className="h-4"></tr>
          
          {/* Feasibility Row */}
          <tr>
            <td className="p-4 text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
              <BarChart3 className="w-4 h-4" /> Feasibility
            </td>
            {ideas.map(idea => (
              <td key={idea.id} className="p-6 bg-slate-900/50 border-x border-slate-800 text-sm">
                <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${
                  idea.feasibility === 'High' ? 'text-emerald-400 bg-emerald-400/10' :
                  idea.feasibility === 'Medium' ? 'text-amber-400 bg-amber-400/10' :
                  'text-rose-400 bg-rose-400/10'
                }`}>
                  {idea.feasibility}
                </span>
              </td>
            ))}
          </tr>

          {/* Approach Row */}
          <tr>
            <td className="p-4 text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
              <Cpu className="w-4 h-4" /> Approach
            </td>
            {ideas.map(idea => (
              <td key={idea.id} className="p-6 bg-slate-900/50 border-x border-slate-800 text-sm text-slate-400 leading-relaxed">
                {idea.approach}
              </td>
            ))}
          </tr>

          {/* Resources Row */}
          <tr>
            <td className="p-4 text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
              <Package className="w-4 h-4" /> Resources
            </td>
            {ideas.map(idea => (
              <td key={idea.id} className="p-6 bg-slate-900/50 border-x border-slate-800 text-sm">
                <div className="flex flex-wrap gap-2">
                  {idea.resources.map((res, i) => (
                    <span key={i} className="px-2 py-1 bg-slate-800 text-slate-400 rounded text-[10px] border border-slate-700">
                      {res}
                    </span>
                  ))}
                </div>
              </td>
            ))}
          </tr>

          {/* Impact Row */}
          <tr>
            <td className="p-4 text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
              <Zap className="w-4 h-4" /> Impact
            </td>
            {ideas.map(idea => (
              <td key={idea.id} className="p-6 bg-slate-900/50 border-x border-slate-800 border-b rounded-b-2xl text-sm text-blue-400 font-medium">
                {idea.impact}
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}
