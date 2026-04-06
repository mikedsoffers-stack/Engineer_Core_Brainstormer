export type Feasibility = 'Low' | 'Medium' | 'High';

export interface EngineeringIdea {
  id: string;
  title: string;
  concept: string;
  approach: string;
  resources: string[];
  feasibility: Feasibility;
  impact: string;
  domain: string;
  timestamp: number;
}

export interface IdeaExpansion {
  designOverview: string;
  components: string[];
  risks: string[];
  implementationSteps: string[];
}

export interface IdeaRefinement {
  refinedTitle: string;
  refinedConcept: string;
  improvements: string[];
}

export interface GenerationFilters {
  problem: string;
  domain: string;
  scale: string;
  constraints: string;
}
