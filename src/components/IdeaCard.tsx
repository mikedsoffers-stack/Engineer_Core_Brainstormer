import React from 'react';
import { EngineeringIdea } from '../types';
import { Maximize2, Bookmark, BookmarkCheck, Zap, Layers, Cpu } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

interface IdeaCardProps {
  idea: EngineeringIdea;
  onExpand: (idea: EngineeringIdea) => void | Promise<void>;
  onSave: (idea: EngineeringIdea) => void;
  isSaved: boolean;
  key?: React.Key;
}

export default function IdeaCard({ idea, onExpand, onSave, isSaved }: IdeaCardProps) {
  const feasibilityStyles = {
    High: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
    Medium: "text-amber-400 bg-amber-400/10 border-amber-400/20",
    Low: "text-rose-400 bg-rose-400/10 border-rose-400/20"
  };

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="group bg-slate-900 border border-slate-800 rounded-xl p-6 flex flex-col gap-4 hover:border-slate-700 transition-all hover:shadow-2xl hover:shadow-blue-900/10"
    >
      <div className="flex justify-between items-start">
        <div className={cn(
          "px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border",
          feasibilityStyles[idea.feasibility]
        )}>
          {idea.feasibility} Feasibility
        </div>
        <button 
          onClick={() => onSave(idea)}
          className={cn(
            "p-2 rounded-lg transition-colors",
            isSaved ? "text-blue-500 bg-blue-500/10" : "text-slate-500 hover:text-slate-300 hover:bg-slate-800"
          )}
        >
          {isSaved ? <BookmarkCheck className="w-5 h-5" /> : <Bookmark className="w-5 h-5" />}
        </button>
      </div>

      <div>
        <h3 className="text-xl font-bold text-slate-100 mb-2 group-hover:text-blue-400 transition-colors">{idea.title}</h3>
        <p className="text-slate-400 text-sm leading-relaxed line-clamp-3">{idea.concept}</p>
      </div>

      <div className="grid grid-cols-1 gap-4 mt-2">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
            <Cpu className="w-3 h-3" /> Engineering Approach
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">{idea.approach}</p>
        </div>
        
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
            <Zap className="w-3 h-3" /> Potential Impact
          </div>
          <p className="text-xs text-blue-400 font-medium">{idea.impact}</p>
        </div>
      </div>

      <div className="mt-auto pt-4 flex gap-3">
        <button 
          onClick={() => onExpand(idea)}
          className="flex-1 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-bold flex items-center justify-center gap-2 transition-all border border-slate-700"
        >
          <Maximize2 className="w-4 h-4" /> 
          EXPAND DESIGN
        </button>
      </div>
    </motion.div>
  );
}
