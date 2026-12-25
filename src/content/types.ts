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
  /** Optional editorial headline shown as H1 on /work/<slug>. Falls back to title. */
  headline?: string;
  subtitle: string;
  category: string;
  year: string;
  status: ProjectStatus;
  /** Short status tag displayed on homepage work cards. Falls back to status. */
  statusTag?: string;
  statusDetail: string;
  /** Single concise benefit line displayed on homepage work cards. */
  benefitLine?: string;
  role: string;
  stack: readonly string[];
  summary: string;
  problem: string;
  whatIBuilt: readonly string[];
  keyDecisions?: readonly string[];
  result?: string;
  /** Displayed directly beside results (e.g., audit caveats). */
  resultNote?: string;
  metrics: readonly ProjectMetric[];
  recognition?: string;
  limitation: string;
  /** Optional live deployment URL shown as "Visit live site" on homepage cards. */
  liveUrl?: string;
  links: readonly ProjectLink[];
  /** Optional real screenshot path (e.g., "/images/drishti-mitra.webp"). Hidden when unset. */
  screenshot?: string;
  screenshotAlt?: string;
  /** Optional demo video URL (mp4/webm or external link). Hidden when unset. */
  videoUrl?: string;
  videoLabel?: string;
  /** Pre-selected enquiry topic when clicking "Get a quote" on this page. */
  enquiryTopic?: string;
  coverMotif: 'waves' | 'grid' | 'nodes' | 'layers' | 'mesh';
  coverCaption: string;
  seoTitle: string;
  seoDescription: string;
  note?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  tools: string;
  enquiryTopic: string;
}

export interface PackageItem {
  id: 'website' | 'app' | 'ai-tool';
  name: string;
  summary: string;
  included: readonly string[];
  /** Optional starting price string (e.g. "From ₹25,000"). Shows "Quoted to your scope" when empty. */
  startingPrice?: string;
  /** Option label pre-selected in the closing enquiry form */
  enquiryTopic: string;
}

export interface ProofItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface SocialLink {
  label: string;
  href: string;
  external?: boolean;
}
