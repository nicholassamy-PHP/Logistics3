import { useState } from 'react';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { ExecutiveSummary } from './pages/ExecutiveSummary';
import { RevenueAnalysis } from './pages/RevenueAnalysis';
import { ExpenseAnalysis } from './pages/ExpenseAnalysis';
import { CostOfSales } from './pages/CostOfSales';
import { PLStatement } from './pages/PLStatement';
import { BalanceSheet } from './pages/BalanceSheet';
import { CashFlowTracker } from './pages/CashFlowTracker';
import { ScenarioModeler } from './pages/ScenarioModeler';
import { RisksAndFlags } from './pages/RisksAndFlags';
import { Recommendations } from './pages/Recommendations';
import { sheetsService } from './services/googleSheets';
import type { DashboardTab } from './types/financial';

function App() {
  const [activeTab, setActiveTab] = useState<DashboardTab>('executive');
  const isConnected = sheetsService.isConfigured();

  const renderTab = () => {
    switch (activeTab) {
      case 'executive': return <ExecutiveSummary onNavigate={setActiveTab} />;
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
      onTabChange={setActiveTab}
      isConnected={isConnected}
    >
      {renderTab()}
    </DashboardLayout>
  );
}

export default App;
