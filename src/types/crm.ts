// ============================================================
// CRM Module - Type Definitions (Light HubSpot)
// ============================================================

export type ClientStatus = 'active' | 'prospect' | 'lead' | 'churned' | 'inactive';
export type DealStage = 'lead' | 'qualified' | 'proposal' | 'negotiation' | 'closed-won' | 'closed-lost';
export type ServiceType = 'inland-ftl' | 'inland-ltl' | 'specialized-oversize' | 'specialized-hazmat' | 'small-package' | 'reefer' | 'cross-docking' | 'customs-brokerage' | 'warehousing' | 'last-mile' | 'expedited' | 'intermodal';
export type Quarter = 'Q1' | 'Q2' | 'Q3' | 'Q4';
export type BowTieStage = 'awareness' | 'consideration' | 'decision' | 'purchase' | 'onboarding' | 'adoption' | 'expansion' | 'advocacy';

export interface Client {
  id: string;
  companyName: string;
  industry: string;
  contactName: string;
  contactTitle: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  country: 'MX' | 'US' | 'CA';
  status: ClientStatus;
  serviceTypes: ServiceType[];
  monthlyRevenue: number;
  totalRevenue: number;
  shipmentsPerMonth: number;
  primaryLanes: string[];
  creditLimit: number;
  paymentTerms: number; // days
  healthScore: number; // 0-100
  lastActivity: string;
  createdDate: string;
  accountManager: string;
  notes: string;
  tags: string[];
}

export interface Deal {
  id: string;
  clientId: string;
  clientName: string;
  title: string;
  value: number;
  monthlyValue: number;
  stage: DealStage;
  probability: number;
  weightedValue: number;
  serviceTypes: ServiceType[];
  expectedCloseDate: string;
  expectedCloseQuarter: Quarter;
  expectedCloseYear: number;
  lanes: string[];
  volumePerMonth: number;
  assignedTo: string;
  createdDate: string;
  lastActivity: string;
  nextAction: string;
  notes: string;
  lostReason?: string;
}

export interface PipelineSummary {
  stage: DealStage;
  label: string;
  count: number;
  totalValue: number;
  weightedValue: number;
  color: string;
}

export interface QuarterlyForecast {
  quarter: Quarter;
  year: number;
  label: string;
  expectedDeals: number;
  expectedRevenue: number;
  weightedRevenue: number;
  confirmedRevenue: number;
  deals: Deal[];
}

export interface BowTieOpportunity {
  id: string;
  clientId: string;
  clientName: string;
  currentServices: ServiceType[];
  potentialServices: ServiceType[];
  stage: BowTieStage;
  currentMonthlyRevenue: number;
  potentialMonthlyRevenue: number;
  expansionOpportunity: number;
  healthScore: number;
  lastContact: string;
  strategy: string;
  nextAction: string;
}

export interface ServiceTypeMeta {
  id: ServiceType;
  name: string;
  description: string;
  icon: string;
  color: string;
  avgMargin: number;
  requirements: string[];
  corridors: string[];
}

export interface FunnelMetrics {
  totalLeads: number;
  qualifiedLeads: number;
  proposals: number;
  negotiations: number;
  closedWon: number;
  closedLost: number;
  conversionRate: number;
  avgDealSize: number;
  avgCycleTime: number; // days
  totalPipelineValue: number;
  weightedPipelineValue: number;
  monthlyPipelineValue: number;
}

export interface Activity {
  id: string;
  clientId: string;
  dealId?: string;
  type: 'call' | 'email' | 'meeting' | 'note' | 'proposal' | 'quote';
  description: string;
  date: string;
  user: string;
}
