// ============================================================
// JOY Module Export
// ============================================================
// This file exports the Neovation FP&A Dashboard as a
// standalone module that can be embedded into the JOY platform.
//
// Usage in JOY:
//   import { NeovationFPAModule } from '@neovation/fpa-dashboard/joy-module';
//
//   <NeovationFPAModule
//     googleSheetsConfig={{ spreadsheetId: '...', apiKey: '...' }}
//     theme="dark"
//     embedded={true}
//   />
// ============================================================

import { useState } from 'react';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { ExecutiveSummary } from '../pages/ExecutiveSummary';
import { RevenueAnalysis } from '../pages/RevenueAnalysis';
import { ExpenseAnalysis } from '../pages/ExpenseAnalysis';
import { CostOfSales } from '../pages/CostOfSales';
import { PLStatement } from '../pages/PLStatement';
import { BalanceSheet } from '../pages/BalanceSheet';
import { CashFlowTracker } from '../pages/CashFlowTracker';
import { ScenarioModeler } from '../pages/ScenarioModeler';
import { RisksAndFlags } from '../pages/RisksAndFlags';
import { Recommendations } from '../pages/Recommendations';
import { sheetsService } from '../services/googleSheets';
import type { DashboardTab, GoogleSheetsConfig } from '../types/financial';

interface NeovationFPAModuleProps {
  googleSheetsConfig?: GoogleSheetsConfig;
  theme?: 'dark' | 'light';
  embedded?: boolean;
  defaultTab?: DashboardTab;
  onTabChange?: (tab: DashboardTab) => void;
}

export function NeovationFPAModule({
  googleSheetsConfig,
  defaultTab = 'executive',
  onTabChange,
}: NeovationFPAModuleProps) {
  const [activeTab, setActiveTab] = useState<DashboardTab>(defaultTab);

  // Configure Google Sheets if provided
  if (googleSheetsConfig) {
    sheetsService.configureLegacy(googleSheetsConfig);
  }

  const isConnected = sheetsService.isConfigured();

  const handleTabChange = (tab: DashboardTab) => {
    setActiveTab(tab);
    onTabChange?.(tab);
  };

  const renderTab = () => {
    switch (activeTab) {
      case 'executive': return <ExecutiveSummary />;
      case 'revenue': return <RevenueAnalysis />;
      case 'expenses': return <ExpenseAnalysis />;
      case 'cost-of-sales': return <CostOfSales />;
      case 'pl': return <PLStatement />;
      case 'balance-sheet': return <BalanceSheet />;
      case 'cash-flow': return <CashFlowTracker />;
      case 'scenario': return <ScenarioModeler />;
      case 'risks': return <RisksAndFlags />;
      case 'recommendations': return <Recommendations />;
      default: return <ExecutiveSummary />;
    }
  };

  return (
    <DashboardLayout
      activeTab={activeTab}
      onTabChange={handleTabChange}
      isConnected={isConnected}
    >
      {renderTab()}
    </DashboardLayout>
  );
}

// Re-export all components for granular usage in JOY
export { ExecutiveSummary } from '../pages/ExecutiveSummary';
export { RevenueAnalysis } from '../pages/RevenueAnalysis';
export { ExpenseAnalysis } from '../pages/ExpenseAnalysis';
export { CostOfSales } from '../pages/CostOfSales';
export { PLStatement } from '../pages/PLStatement';
export { BalanceSheet } from '../pages/BalanceSheet';
export { CashFlowTracker } from '../pages/CashFlowTracker';
export { ScenarioModeler } from '../pages/ScenarioModeler';
export { RisksAndFlags } from '../pages/RisksAndFlags';
export { Recommendations } from '../pages/Recommendations';

// Re-export services and types
export { sheetsService, GoogleSheetsService } from '../services/googleSheets';
export type { GoogleSheetsConfig, DashboardTab } from '../types/financial';
