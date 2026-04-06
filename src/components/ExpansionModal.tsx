import { EngineeringIdea, IdeaExpansion } from '../types';
import { X, Settings, AlertTriangle, ListChecks, Info, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ExpansionModalProps {
  idea: EngineeringIdea;
  expansion: IdeaExpansion | null;
  loading: boolean;
  onClose: () => void;
}

export default function ExpansionModal({ idea, expansion, loading, onClose }: ExpansionModalProps) {
  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
        />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-4xl max-h-[90vh] bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col"
        >
          <header className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-900/50 backdrop-blur-sm sticky top-0 z-10">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2 py-0.5 bg-blue-500/10 text-blue-400 text-[10px] font-bold uppercase rounded border border-blue-500/20">
                  {idea.domain}
                </span>
                <span className="text-slate-500 text-[10px] font-mono">ID: {idea.id}</span>
              </div>
              <h2 className="text-2xl font-bold text-slate-100">{idea.title}</h2>
            </div>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-slate-800 rounded-full text-slate-400 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </header>

          <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-10">
            {loading ? (
              <div className="flex flex-col items-center justify-center py-20 text-slate-400 gap-4">
                <Loader2 className="w-10 h-10 animate-spin text-blue-500" />
                <p className="font-mono text-sm uppercase tracking-widest">Generating Technical Specification...</p>
              </div>
            ) : expansion ? (
              <>
                <section className="space-y-4">
                  <h3 className="flex items-center gap-2 text-sm font-bold text-slate-100 uppercase tracking-widest">
                    <Info className="w-4 h-4 text-blue-400" /> System Design Overview
                  </h3>
                  <p className="text-slate-400 leading-relaxed text-lg font-light">
                    {expansion.designOverview}
                  </p>
                </section>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <section className="space-y-4">
                    <h3 className="flex items-center gap-2 text-sm font-bold text-slate-100 uppercase tracking-widest">
                      <Settings className="w-4 h-4 text-blue-400" /> Critical Components
                    </h3>
                    <div className="grid grid-cols-1 gap-2">
                      {expansion.components.map((comp, i) => (
                        <div key={i} className="flex items-center gap-3 p-3 bg-slate-800/50 border border-slate-700/50 rounded-lg text-sm text-slate-300">
                          <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                          {comp}
                        </div>
                      ))}
                    </div>
                  </section>

                  <section className="space-y-4">
                    <h3 className="flex items-center gap-2 text-sm font-bold text-slate-100 uppercase tracking-widest">
                      <AlertTriangle className="w-4 h-4 text-rose-400" /> Risks & Failure Points
                    </h3>
                    <div className="space-y-3">
                      {expansion.risks.map((risk, i) => (
                        <div key={i} className="flex gap-3 p-3 bg-rose-500/5 border border-rose-500/10 rounded-lg text-sm text-slate-400 italic">
                          <span className="text-rose-500 font-bold">!</span>
                          {risk}
                        </div>
                      ))}
                    </div>
                  </section>
                </div>

                <section className="space-y-6">
                  <h3 className="flex items-center gap-2 text-sm font-bold text-slate-100 uppercase tracking-widest">
                    <ListChecks className="w-4 h-4 text-emerald-400" /> Implementation Roadmap
                  </h3>
                  <div className="relative space-y-8 before:absolute before:left-4 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-800">
                    {expansion.implementationSteps.map((step, i) => (
                      <div key={i} className="relative pl-10">
                        <div className="absolute left-0 top-0 w-8 h-8 bg-slate-900 border-2 border-blue-600 rounded-full flex items-center justify-center text-xs font-bold text-blue-400 z-10">
                          {i + 1}
                        </div>
                        <p className="text-slate-300 text-sm leading-relaxed pt-1">{step}</p>
                      </div>
                    ))}
                  </div>
                </section>
              </>
            ) : null}
          </div>

          <footer className="p-6 border-t border-slate-800 bg-slate-900/80 backdrop-blur-sm flex justify-end">
            <button 
              onClick={onClose}
              className="px-6 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-sm font-bold transition-all border border-slate-700"
            >
              CLOSE SPECIFICATION
            </button>
          </footer>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
