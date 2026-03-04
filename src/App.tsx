import { useState, useEffect, useCallback } from 'react';
import { Sidebar } from './components/layout/Sidebar';
import { SheetsConfigModal } from './components/shared/SheetsConfigModal';
import type { LogisticsTab } from './types/logistics';
import { sheetsService } from './services/googleSheets';
import { Login } from './pages/Login';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

// Logistics Pages
import { LogisticsDashboard } from './pages/logistics/LogisticsDashboard';
import { FleetTracking } from './pages/logistics/FleetTracking';
import { TripManagement } from './pages/logistics/TripManagement';
import { DriverManagement } from './pages/logistics/DriverManagement';
import { FuelManagement } from './pages/logistics/FuelManagement';
import { DispatchBoard } from './pages/logistics/DispatchBoard';
import { Compliance } from './pages/logistics/Compliance';
import { Maintenance } from './pages/logistics/Maintenance';
import { RateManagement } from './pages/logistics/RateManagement';

// CRM Pages
import { ClientDirectory } from './pages/crm/ClientDirectory';
import { SalesPipeline } from './pages/crm/SalesPipeline';
import { BowTieOpportunities } from './pages/crm/BowTieOpportunities';

// Service Pages
import { ServiceLines } from './pages/services/ServiceLines';

// Finance Pages
import { SalesRegister } from './pages/finance/SalesRegister';
import { ExpenseTracker } from './pages/finance/ExpenseTracker';
import { FixedCosts } from './pages/finance/FixedCosts';
import { FinancePL } from './pages/finance/FinancePL';
import { Invoicing } from './pages/finance/Invoicing';

// Logistics - Additional
import { Payroll } from './pages/logistics/Payroll';

// System Pages
import { NotificationsCenter } from './pages/NotificationsCenter';
import { ReportingHub } from './pages/ReportingHub';

// Analytics Pages (existing)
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

// AI Assistant
import { AIAssistant } from './pages/ai/AIAssistant';

function App() {
  const [activeTab, setActiveTab] = useState<LogisticsTab>('logistics-dashboard');
  const [showConfig, setShowConfig] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const isConnected = sheetsService.isConfigured();

  // Auth state
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState<{ id: number; username: string } | null>(null);

  const handleLogout = useCallback(() => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('auth_user');
    setIsAuthenticated(false);
    setCurrentUser(null);
  }, []);

  // Check for existing token on mount
  useEffect(() => {
    const token = localStorage.getItem('auth_token');
    const savedUser = localStorage.getItem('auth_user');

    if (token && savedUser) {
      // Verify token is still valid
      fetch(`${API_URL}/api/auth/me`, {
        headers: { Authorization: `Bearer ${token}` },
      })
        .then((res) => {
          if (res.ok) {
            setIsAuthenticated(true);
            setCurrentUser(JSON.parse(savedUser));
          } else {
            handleLogout();
          }
        })
        .catch(() => {
          // Server unreachable — still allow cached session so the app works offline with mock data
          setIsAuthenticated(true);
          setCurrentUser(JSON.parse(savedUser));
        })
        .finally(() => setAuthLoading(false));
    } else {
      setAuthLoading(false);
    }
  }, [handleLogout]);

  const handleLogin = (token: string, user: { id: number; username: string }) => {
    localStorage.setItem('auth_token', token);
    localStorage.setItem('auth_user', JSON.stringify(user));
    setIsAuthenticated(true);
    setCurrentUser(user);
  };

  // Show loading spinner while checking auth
  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#0a0e1a] flex items-center justify-center">
        <div className="text-center">
          <svg className="animate-spin h-8 w-8 text-blue-500 mx-auto mb-4" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          <p className="text-gray-400 text-sm">Loading...</p>
        </div>
      </div>
    );
  }

  // Show login page if not authenticated
  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  const renderTab = () => {
    switch (activeTab) {
      // Logistics
      case 'logistics-dashboard': return <LogisticsDashboard />;
      case 'fleet': return <FleetTracking />;
      case 'trips': return <TripManagement />;
      case 'drivers': return <DriverManagement />;
      case 'fuel': return <FuelManagement />;
      case 'dispatch': return <DispatchBoard />;
      case 'compliance': return <Compliance />;
      case 'maintenance': return <Maintenance />;
      case 'rates': return <RateManagement />;
      case 'payroll': return <Payroll />;

      // CRM
      case 'crm-clients': return <ClientDirectory />;
      case 'crm-pipeline': return <SalesPipeline />;
      case 'crm-bowtie': return <BowTieOpportunities />;

      // Services
      case 'services': return <ServiceLines />;

      // Finance
      case 'finance-sales': return <SalesRegister />;
      case 'finance-expenses': return <ExpenseTracker />;
      case 'finance-fixed-costs': return <FixedCosts />;
      case 'finance-pl': return <FinancePL />;
      case 'finance-invoicing': return <Invoicing />;

      // Analytics (existing)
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
      case 'reporting': return <ReportingHub />;

      // AI & System
      case 'ai-assistant': return <AIAssistant />;
      case 'notifications': return <NotificationsCenter />;

      default: return <LogisticsDashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0e1a]">
      <Sidebar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        isConnected={isConnected}
        onOpenSettings={() => setShowConfig(true)}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        currentUser={currentUser}
        onLogout={handleLogout}
      />

      <main
        className="transition-all duration-300"
        style={{ marginLeft: sidebarCollapsed ? '64px' : '224px' }}
      >
        <div className="max-w-[1920px] w-full mx-auto px-6 py-6">
          {renderTab()}
        </div>

        <footer className="border-t border-[#2a3654] bg-[#111827]/50 py-3">
          <div className="max-w-[1920px] mx-auto px-6 flex items-center justify-between text-xs text-gray-500">
            <span>Neovation Logistics & Finance Platform v2.0</span>
            <span>MX-US-CA Corridor | {new Date().toLocaleString()}</span>
          </div>
        </footer>
      </main>

      {showConfig && <SheetsConfigModal onClose={() => setShowConfig(false)} />}
    </div>
  );
}

export default App;
