import { useState } from 'react';
import type { DashboardTab } from '../../types/financial';
import { SheetsConfigModal } from '../shared/SheetsConfigModal';
import { useTheme } from '../../hooks/useTheme';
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
  Sun,
  Moon,
} from 'lucide-react';

interface DashboardLayoutProps {
  activeTab: DashboardTab;
  onTabChange: (tab: DashboardTab) => void;
  isConnected: boolean;
  children: React.ReactNode;
}

const navItems: { id: DashboardTab; label: string; icon: React.ReactNode }[] = [
  { id: 'executive', label: 'Executive', icon: <LayoutDashboard size={16} /> },
  { id: 'revenue', label: 'Revenue', icon: <TrendingUp size={16} /> },
  { id: 'expenses', label: 'Expenses', icon: <Receipt size={16} /> },
  { id: 'cost-of-sales', label: 'COGS', icon: <ShoppingCart size={16} /> },
  { id: 'pl', label: 'P&L', icon: <FileText size={16} /> },
  { id: 'balance-sheet', label: 'Balance', icon: <Scale size={16} /> },
  { id: 'cash-flow', label: 'Cash Flow', icon: <Banknote size={16} /> },
  { id: 'scenario', label: 'Scenarios', icon: <SlidersHorizontal size={16} /> },
  { id: 'risks', label: 'Risks', icon: <AlertTriangle size={16} /> },
  { id: 'recommendations', label: 'Actions', icon: <Lightbulb size={16} /> },
];

export function DashboardLayout({ activeTab, onTabChange, isConnected, children }: DashboardLayoutProps) {
  const [showConfig, setShowConfig] = useState(false);
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-[#0a0e1a]">
      {/* Top Navigation Bar — fixed at top */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#111827] border-b border-[#2a3654]" style={{ height: '48px' }}>
        <div className="flex items-center h-full px-4 gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2.5 shrink-0 pr-4 border-r border-[#2a3654]">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <span className="text-white font-bold text-xs">N</span>
            </div>
            <span className="text-sm font-bold text-white whitespace-nowrap">Neovation FP&A</span>
          </div>

          {/* Nav Items */}
          <nav className="flex items-center gap-1 overflow-x-auto flex-1 min-w-0">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                title={item.label}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[12px] font-medium whitespace-nowrap transition-all shrink-0 ${
                  activeTab === item.id
                    ? 'bg-blue-500/15 text-blue-400'
                    : 'text-gray-400 hover:text-gray-200 hover:bg-[#1a2235]'
                }`}
              >
                <span className="shrink-0">{item.icon}</span>
                <span className="hidden sm:inline">{item.label}</span>
              </button>
            ))}
          </nav>

          {/* Right side: Status + Settings */}
          <div className="flex items-center gap-2 shrink-0 pl-4 border-l border-[#2a3654]">
            <div
              className={`flex items-center gap-1.5 text-[11px] font-medium ${
                isConnected ? 'text-emerald-400' : 'text-amber-400'
              }`}
              title={isConnected ? 'Google Sheets Connected' : 'Demo Data'}
            >
              <Database size={13} className="shrink-0" />
              <span className="hidden md:inline">{isConnected ? 'Connected' : 'Demo'}</span>
            </div>
            <button
              onClick={toggleTheme}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="p-1.5 rounded-lg text-gray-500 hover:text-gray-300 hover:bg-[#1a2235] transition-colors"
            >
              {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
            </button>
            <button
              onClick={() => setShowConfig(true)}
              title="Settings"
              className="p-1.5 rounded-lg text-gray-500 hover:text-gray-300 hover:bg-[#1a2235] transition-colors"
            >
              <Settings size={15} />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content — full width, pushed below the fixed header */}
      <main className="max-w-[1920px] w-full mx-auto px-6 py-6" style={{ paddingTop: 'calc(48px + 1.5rem)' }}>
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-[#2a3654] bg-[#111827]/50 py-3">
        <div className="max-w-[1920px] mx-auto px-6 flex items-center justify-between text-xs text-gray-500">
          <span>Neovation FP&A v1.0 &mdash; JOY Module</span>
          <span>Refreshed: {new Date().toLocaleString()}</span>
        </div>
      </footer>

      {showConfig && <SheetsConfigModal onClose={() => setShowConfig(false)} />}
    </div>
  );
}
