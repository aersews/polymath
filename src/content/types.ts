export type ProjectStatus =
  | 'Prototype'
  | 'Working build'
  | 'Live web app'
  | 'Research paper';

export interface ProjectLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface ProjectMetric {
  label: string;
  value: string;
  note?: string;
}

export interface CaseStudy {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  status: ProjectStatus;
  statusDetail: string;
  role: string;
  stack: readonly string[];
  summary: string;
  problem: string;
  whatIBuilt: readonly string[];
  metrics: readonly ProjectMetric[];
  recognition?: string;
  limitation: string;
  links: readonly ProjectLink[];
  coverMotif: 'waves' | 'grid' | 'nodes' | 'layers' | 'mesh';
  coverCaption: string;
  seoTitle: string;
  seoDescription: string;
  note?: string;
}

export interface ServiceItem {
  index: string;
  title: string;
  whoItIsFor: string;
  whatYouGet: string;
  timeline: string;
  proof: string;
  proofSlug?: string;
  proofHref?: string;
}

export interface ProofItem {
  label: string;
  value: string;
  detail: string;
  href?: string;
  external?: boolean;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface EducationEntry {
  period: string;
  institution: string;
  program: string;
  detail: string;
}

export interface PublicationEntry {
  title: string;
  venue: string;
  detail: string;
  statusLabel: string;
}

export interface AwardEntry {
  title: string;
  event: string;
  year: string;
  note: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}
