export interface PricingTier {
  name: string;
  price: string;
  period: string;
  desc: string;
  features: string[];
  popular?: boolean;
}

export interface Service {
  id: string;
  title: string;
  subtitle: string;
  shortDescription: string;
  longDescription: string;
  iconName: string;
  frameworkName: string;
  frameworkSummary: string;
  frameworkSteps: string[];
  capabilities: string[];
  pricing: PricingTier[];
}

export interface CaseStudy {
  id: string;
  title: string;
  client: string;
  industry: string;
  year: string;
  summary: string;
  problem: string;
  solution: string;
  impactMetrics: { label: string; value: string; detail: string }[];
  tags: string[];
}

export interface SwotAnalysis {
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  threats: string[];
}

export interface StrategicPillar {
  title: string;
  explanation: string;
  impactMeasure: string;
}

export interface GtmTimelinePhase {
  phase: string;
  duration: string;
  objectives: string[];
}

export interface DiagnosticResult {
  executiveSummary: string;
  swotAnalysis: SwotAnalysis;
  strategicPillars: StrategicPillar[];
  gtmTimeline: GtmTimelinePhase[];
  technologyStack: string[];
  ideationConcept: string;
}

export interface DiagnosticInput {
  businessName: string;
  industry: string;
  businessSize: string;
  keyChallenge: string;
  aiAdoption: string;
  targetMarket: string;
}

export interface Consultant {
  id: string;
  name: string;
  role: string;
  avatar: string;
  bio: string;
  focus: string[];
  linkedin?: string;
  publications?: { title: string; link: string; journal: string; date: string }[];
  priorExperience?: string[];
  education?: string;
}

export interface BookingSlot {
  id: string;
  time: string;
  available: boolean;
}
