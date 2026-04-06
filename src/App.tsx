import React from 'react';
import { GoogleGenAI, Type } from "@google/genai";
import { EngineeringIdea, IdeaExpansion, GenerationFilters } from './types';
import Sidebar from './components/Sidebar';
import IdeaCard from './components/IdeaCard';
import ExpansionModal from './components/ExpansionModal';
import ComparisonView from './components/ComparisonView';
import { Lightbulb, Layers, Search, Save, Trash2, BrainCircuit } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export default function App() {
  const [ideas, setIdeas] = React.useState<EngineeringIdea[]>([]);
  const [savedIdeas, setSavedIdeas] = React.useState<EngineeringIdea[]>(() => {
    const saved = localStorage.getItem('engineer_ideas');
    return saved ? JSON.parse(saved) : [];
  });
  const [loading, setLoading] = React.useState(false);
  const [expanding, setExpanding] = React.useState(false);
  const [expandedIdea, setExpandedIdea] = React.useState<EngineeringIdea | null>(null);
  const [expansionData, setExpansionData] = React.useState<IdeaExpansion | null>(null);
  const [view, setView] = React.useState<'browse' | 'compare'>('browse');
  const [searchQuery, setSearchQuery] = React.useState('');

  React.useEffect(() => {
    localStorage.setItem('engineer_ideas', JSON.stringify(savedIdeas));
  }, [savedIdeas]);

  const generateIdeas = async (filters: GenerationFilters) => {
    setLoading(true);
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `You are a Senior Principal Systems Engineer. Generate 5-8 practical, grounded, and implementable engineering ideas for the following problem:
        Problem: ${filters.problem}
        Domain: ${filters.domain}
        Scale: ${filters.scale}
        Constraints: ${filters.constraints}

        Focus on thermodynamics, material science, mechanical integrity, and cost-effectiveness. Avoid buzzwords.`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                title: { type: Type.STRING },
                concept: { type: Type.STRING },
                approach: { type: Type.STRING },
                resources: { type: Type.ARRAY, items: { type: Type.STRING } },
                feasibility: { type: Type.STRING, enum: ["Low", "Medium", "High"] },
                impact: { type: Type.STRING },
                domain: { type: Type.STRING }
              },
              required: ["id", "title", "concept", "approach", "resources", "feasibility", "impact", "domain"]
            }
          }
        }
      });

      const data = JSON.parse(response.text || '[]');
      setIdeas(data.map((i: any) => ({ ...i, timestamp: Date.now() })));
      setView('browse');
    } catch (error) {
      console.error("Generation failed:", error);
    } finally {
      setLoading(false);
    }
  };

  const expandIdea = async (idea: EngineeringIdea) => {
    setExpandedIdea(idea);
    setExpanding(true);
    setExpansionData(null);
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Expand this engineering idea into a detailed technical specification:
        Idea: ${idea.title}
        Concept: ${idea.concept}
        Approach: ${idea.approach}

        Provide a system design overview, specific components/modules, technical risks/failure points, and implementation steps.`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              designOverview: { type: Type.STRING },
              components: { type: Type.ARRAY, items: { type: Type.STRING } },
              risks: { type: Type.ARRAY, items: { type: Type.STRING } },
              implementationSteps: { type: Type.ARRAY, items: { type: Type.STRING } }
            },
            required: ["designOverview", "components", "risks", "implementationSteps"]
          }
        }
      });

      const data = JSON.parse(response.text || '{}');
      setExpansionData(data);
    } catch (error) {
      console.error("Expansion failed:", error);
    } finally {
      setExpanding(false);
    }
  };

  const toggleSave = (idea: EngineeringIdea) => {
    setSavedIdeas(prev => {
      const exists = prev.find(i => i.id === idea.id);
      if (exists) return prev.filter(i => i.id !== idea.id);
      return [...prev, idea];
    });
  };

  const filteredIdeas = ideas.filter(i => 
    i.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    i.concept.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 font-sans selection:bg-blue-500/30">
      <Sidebar onGenerate={generateIdeas} loading={loading} />

      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="h-20 border-b border-slate-800 px-8 flex items-center justify-between bg-slate-950/50 backdrop-blur-md z-10">
          <div className="flex items-center gap-6">
            <div className="flex bg-slate-900 p-1 rounded-lg border border-slate-800">
              <button 
                onClick={() => setView('browse')}
                className={`px-4 py-1.5 rounded-md text-xs font-bold transition-all ${view === 'browse' ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' : 'text-slate-400 hover:text-slate-200'}`}
              >
                BROWSE IDEAS
              </button>
              <button 
                onClick={() => setView('compare')}
                className={`px-4 py-1.5 rounded-md text-xs font-bold transition-all flex items-center gap-2 ${view === 'compare' ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' : 'text-slate-400 hover:text-slate-200'}`}
              >
                <Layers className="w-3.5 h-3.5" />
                COMPARE ({savedIdeas.length})
              </button>
            </div>

            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input 
                type="text"
                placeholder="Search generated ideas..."
                className="bg-slate-900 border border-slate-800 rounded-lg pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none w-64 transition-all"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex flex-col items-end">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">System Status</span>
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-mono text-emerald-500">READY</span>
              </div>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          <AnimatePresence mode="wait">
            {view === 'browse' ? (
              <motion.div 
                key="browse"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="max-w-6xl mx-auto"
              >
                {ideas.length > 0 ? (
                  <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                    {filteredIdeas.map(idea => (
                      <IdeaCard 
                        key={idea.id} 
                        idea={idea} 
                        onExpand={expandIdea}
                        onSave={toggleSave}
                        isSaved={savedIdeas.some(i => i.id === idea.id)}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-32 text-slate-600 gap-6">
                    <div className="p-6 bg-slate-900/50 rounded-full border border-slate-800">
                      <BrainCircuit className="w-16 h-16 opacity-20" />
                    </div>
                    <div className="text-center space-y-2">
                      <h2 className="text-xl font-bold text-slate-400">Awaiting Problem Input</h2>
                      <p className="text-sm max-w-xs mx-auto">Use the sidebar to define an engineering challenge and generate technical solutions.</p>
                    </div>
                  </div>
                )}
              </motion.div>
            ) : (
              <motion.div 
                key="compare"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="max-w-7xl mx-auto"
              >
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-2xl font-bold flex items-center gap-3">
                    <Scale className="w-6 h-6 text-blue-500" />
                    Solution Comparison Matrix
                  </h2>
                  {savedIdeas.length > 0 && (
                    <button 
                      onClick={() => setSavedIdeas([])}
                      className="text-xs font-bold text-rose-500 hover:text-rose-400 flex items-center gap-2 px-3 py-1.5 bg-rose-500/10 rounded-lg border border-rose-500/20 transition-all"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      CLEAR ALL
                    </button>
                  )}
                </div>
                <ComparisonView 
                  ideas={savedIdeas} 
                  onRemove={(id) => setSavedIdeas(prev => prev.filter(i => i.id !== id))} 
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {expandedIdea && (
        <ExpansionModal 
          idea={expandedIdea}
          expansion={expansionData}
          loading={expanding}
          onClose={() => {
            setExpandedIdea(null);
            setExpansionData(null);
          }}
        />
      )}
    </div>
  );
}

function Scale({ className }: { className?: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>
    </svg>
  );
}
