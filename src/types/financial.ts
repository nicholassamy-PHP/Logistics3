// ============================================================
// Neovation FP&A Dashboard - Financial Data Types
// ============================================================

export interface MonthlyData {
  month: string;
  actual: number;
  budget: number;
  variance: number;
  variancePercent: number;
  priorYear?: number;
}

export interface RevenueStream {
  name: string;
  actual: number;
  budget: number;
  variance: number;
  variancePercent: number;
  color: string;
  monthly: MonthlyData[];
}

export interface ExpenseCategory {
  name: string;
  actual: number;
  budget: number;
  variance: number;
  variancePercent: number;
  color: string;
  subcategories?: ExpenseSubcategory[];
}

export interface ExpenseSubcategory {
  name: string;
  actual: number;
  budget: number;
}

export interface CostOfSalesItem {
  name: string;
  amount: number;
  percentOfRevenue: number;
  budget: number;
  budgetPercent: number;
  color: string;
}

export interface PLLineItem {
  label: string;
  currentMonth: number;
  currentMonthBudget: number;
  ytdActual: number;
  ytdBudget: number;
  priorYTD?: number;
  isHeader?: boolean;
  isTotal?: boolean;
  isBold?: boolean;
  indent?: number;
}

export interface BalanceSheetItem {
  label: string;
  currentPeriod: number;
  priorPeriod: number;
  change: number;
  changePercent: number;
  isHeader?: boolean;
  isTotal?: boolean;
  indent?: number;
}

export interface CashFlowWeek {
  week: number;
  weekLabel: string;
  startDate: string;
  endDate: string;
  openingBalance: number;
  cashInflows: number;
  cashOutflows: number;
  netCashFlow: number;
  closingBalance: number;
  isPitfall: boolean;
  financingOpportunity: boolean;
  inflowBreakdown: {
    collections: number;
    otherIncome: number;
    financing: number;
  };
  outflowBreakdown: {
    payroll: number;
    suppliers: number;
    rent: number;
    taxes: number;
    loanRepayments: number;
    other: number;
  };
}

export interface ScenarioInput {
  revenueGrowth: number;
  expenseChange: number;
  cogsChange: number;
  headcountChange: number;
  priceChange: number;
}

export interface ScenarioResult {
  revenue: number;
  cogs: number;
  grossProfit: number;
  grossMargin: number;
  opex: number;
  ebitda: number;
  ebitdaMargin: number;
  netIncome: number;
  netMargin: number;
}

export interface RiskFlag {
  id: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  category: string;
  title: string;
  description: string;
  impact: string;
  recommendation: string;
  metric?: string;
  threshold?: string;
}

export interface Recommendation {
  id: string;
  priority: 'immediate' | 'short-term' | 'medium-term' | 'long-term';
  category: string;
  title: string;
  description: string;
  expectedImpact: string;
  effort: 'low' | 'medium' | 'high';
  potentialSavings?: string;
}

export interface KPIMetric {
  label: string;
  value: string;
  change: number;
  changeLabel: string;
  trend: 'up' | 'down' | 'flat';
  isPositive: boolean;
  icon: string;
}

export interface GoogleSheetsConfig {
  spreadsheetId: string;
  apiKey: string;
  ranges: {
    revenue: string;
    expenses: string;
    costOfSales: string;
    balanceSheet: string;
    cashFlow: string;
    pl: string;
  };
}

export type DashboardTab =
  | 'executive'
  | 'revenue'
  | 'expenses'
  | 'cost-of-sales'
  | 'pl'
  | 'balance-sheet'
  | 'cash-flow'
  | 'scenario'
  | 'risks'
  | 'recommendations';
