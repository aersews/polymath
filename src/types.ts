export type ExplorationStatus = 
  | 'Building with' 
  | 'Exploring' 
  | 'Experimenting with' 
  | 'Learning' 
  | 'Used in projects';

export interface Discipline {
  id: string;
  name: string;
  category: 'core' | 'ai' | 'engineering' | 'design' | 'creative' | 'meta';
  status: ExplorationStatus;
  tagline: string;
  description: string;
  philosophicalNote: string;
  toolsAndConcepts: string[];
  connections: string[]; // Connected disciplines in the polymath graph
  colorAccent?: string;
  featuredExperiment?: string;
}

export interface ProjectMilestone {
  phase: string;
  title: string;
  description: string;
}

export interface FeaturedProject {
  id: string;
  title: string;
  subtitle: string;
  timeframe: string;
  statusTag: string;
  concept: string;
  theProblem: string;
  theExperiment: string;
  keyFeatures: {
    title: string;
    description: string;
    iconName: string;
  }[];
  techStack: string[];
  architectureOverview: string;
  whatChandanLearned: string[];
  liveStatusNote: string;
}

export interface LabExperiment {
  id: string;
  title: string;
  category: 'Automation' | 'AI & Tools' | 'Web & UI' | 'Video & Media' | 'Utility';
  year: string;
  description: string;
  tags: string[];
  outcome: string;
  highlight?: boolean;
}

export interface ResearchPaperData {
  title: string;
  subtitle: string;
  award: string;
  category: string;
  abstract: string;
  coreMotivation: string;
  architecturesAnalyzed: {
    name: string;
    role: string;
    efficiencyFocus: string;
  }[];
  keyInsights: string[];
  significance: string;
}

export interface KnowledgeInputMetric {
  category: string;
  count: string;
  label: string;
  description: string;
  iconName: string;
  sampleTopics: string[];
}

export interface TimelineMilestone {
  year: string;
  phaseTitle: string;
  headline: string;
  description: string;
  areas: string[];
  items: string[];
  isActiveNow?: boolean;
}

export interface CreativeDiscipline {
  title: string;
  description: string;
  manifestation: string;
  tools: string[];
}

export interface ThinkingStep {
  step: number;
  name: string;
  subhead: string;
  description: string;
  quoteOrExample: string;
}

export interface CurrentlyExploringTopic {
  domain: string;
  focus: string;
  curiosityQuestion: string;
  stage: 'Active Prototype' | 'Deep Ingestion' | 'Architecting';
}
