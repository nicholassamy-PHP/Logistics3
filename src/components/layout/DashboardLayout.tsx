import { useState } from 'react';
import type { DashboardTab } from '../../types/financial';
import { SheetsConfigModal } from '../shared/SheetsConfigModal';
import {
  LayoutDashboard,
  TrendingUp,
  Receipt,
  ShoppingCart,
  FileText,
  Scale,
  Banknote,
  SlidersHorizontal,
  AlertTriangle,
  Lightbulb,
  Settings,
  Database,
} from 'lucide-react';

interface DashboardLayoutProps {
  activeTab: DashboardTab;
  onTabChange: (tab: DashboardTab) => void;
  isConnected: boolean;
  children: React.ReactNode;
}

const tabs: { id: DashboardTab; label: string; icon: React.ReactNode; group: string }[] = [
  { id: 'executive', label: 'Executive Summary', icon: <LayoutDashboard size={16} />, group: 'Overview' },
  { id: 'revenue', label: 'Revenue Analysis', icon: <TrendingUp size={16} />, group: 'Analysis' },
  { id: 'expenses', label: 'Expense Analysis', icon: <Receipt size={16} />, group: 'Analysis' },
  { id: 'cost-of-sales', label: 'Cost of Sales', icon: <ShoppingCart size={16} />, group: 'Analysis' },
  { id: 'pl', label: 'P&L Statement', icon: <FileText size={16} />, group: 'Statements' },
  { id: 'balance-sheet', label: 'Balance Sheet', icon: <Scale size={16} />, group: 'Statements' },
  { id: 'cash-flow', label: '13-Week Cash Flow', icon: <Banknote size={16} />, group: 'Statements' },
  { id: 'scenario', label: 'Scenario Modeler', icon: <SlidersHorizontal size={16} />, group: 'Tools' },
  { id: 'risks', label: 'Risks & Flags', icon: <AlertTriangle size={16} />, group: 'Insights' },
  { id: 'recommendations', label: 'Recommendations', icon: <Lightbulb size={16} />, group: 'Insights' },
];

export function DashboardLayout({ activeTab, onTabChange, isConnected, children }: DashboardLayoutProps) {
  const [showConfig, setShowConfig] = useState(false);

  return (
    <div className="min-h-screen bg-[#0a0e1a]">
      {/* Header */}
      <header className="border-b border-[#2a3654] bg-[#111827]/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-[1920px] mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <span className="text-white font-bold text-lg">N</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">Neovation FP&A Dashboard</h1>
                <p className="text-xs text-gray-400">Financial Planning & Analysis Suite</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium ${
                isConnected
                  ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                  : 'bg-amber-500/15 text-amber-400 border border-amber-500/30'
              }`}>
                <Database size={12} />
                {isConnected ? 'Google Sheets Connected' : 'Demo Data'}
              </div>
              <button
                onClick={() => setShowConfig(true)}
                className="p-2 rounded-lg bg-[#1a2235] border border-[#2a3654] text-gray-400 hover:text-white hover:border-blue-500/50 transition-colors"
              >
                <Settings size={16} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Tab Navigation */}
      <nav className="border-b border-[#2a3654] bg-[#111827]/50 backdrop-blur-sm sticky top-[73px] z-40">
        <div className="max-w-[1920px] mx-auto px-6">
          <div className="flex gap-1 overflow-x-auto py-2 scrollbar-hide">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                  activeTab === tab.id
                    ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                    : 'text-gray-400 hover:text-gray-200 hover:bg-[#1a2235]'
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-[1920px] mx-auto px-6 py-6">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-[#2a3654] bg-[#111827]/50 py-4">
        <div className="max-w-[1920px] mx-auto px-6 flex items-center justify-between text-xs text-gray-500">
          <span>Neovation FP&A Dashboard v1.0 &mdash; JOY Module Compatible</span>
          <span>Data refreshed: {new Date().toLocaleString()}</span>
        </div>
      </footer>

      {showConfig && <SheetsConfigModal onClose={() => setShowConfig(false)} />}
    </div>
  );
}
