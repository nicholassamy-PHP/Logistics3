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
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react';

interface DashboardLayoutProps {
  activeTab: DashboardTab;
  onTabChange: (tab: DashboardTab) => void;
  isConnected: boolean;
  children: React.ReactNode;
}

const groups: { label: string; tabs: { id: DashboardTab; label: string; shortLabel: string; icon: React.ReactNode }[] }[] = [
  {
    label: 'Overview',
    tabs: [
      { id: 'executive', label: 'Executive Summary', shortLabel: 'Executive', icon: <LayoutDashboard size={18} /> },
    ],
  },
  {
    label: 'Analysis',
    tabs: [
      { id: 'revenue', label: 'Revenue Analysis', shortLabel: 'Revenue', icon: <TrendingUp size={18} /> },
      { id: 'expenses', label: 'Expense Analysis', shortLabel: 'Expenses', icon: <Receipt size={18} /> },
      { id: 'cost-of-sales', label: 'Cost of Sales', shortLabel: 'COGS', icon: <ShoppingCart size={18} /> },
    ],
  },
  {
    label: 'Statements',
    tabs: [
      { id: 'pl', label: 'P&L Statement', shortLabel: 'P&L', icon: <FileText size={18} /> },
      { id: 'balance-sheet', label: 'Balance Sheet', shortLabel: 'Balance', icon: <Scale size={18} /> },
      { id: 'cash-flow', label: '13-Week Cash Flow', shortLabel: 'Cash Flow', icon: <Banknote size={18} /> },
    ],
  },
  {
    label: 'Tools',
    tabs: [
      { id: 'scenario', label: 'Scenario Modeler', shortLabel: 'Scenarios', icon: <SlidersHorizontal size={18} /> },
    ],
  },
  {
    label: 'Insights',
    tabs: [
      { id: 'risks', label: 'Risks & Flags', shortLabel: 'Risks', icon: <AlertTriangle size={18} /> },
      { id: 'recommendations', label: 'Recommendations', shortLabel: 'Actions', icon: <Lightbulb size={18} /> },
    ],
  },
];

export function DashboardLayout({ activeTab, onTabChange, isConnected, children }: DashboardLayoutProps) {
  const [showConfig, setShowConfig] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-[#0a0e1a] flex">
      {/* Skip to content */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:bg-blue-600 focus:text-white focus:rounded-lg focus:text-sm focus:font-medium"
      >
        Skip to main content
      </a>

      {/* Sidebar */}
      <aside
        aria-label="Main navigation"
        className={`fixed top-0 left-0 h-screen z-50 flex flex-col border-r border-[#2a3654] bg-[#111827] transition-all duration-200 ${
          collapsed ? 'w-[60px]' : 'w-[220px]'
        }`}
      >
        {/* Logo area */}
        <div className="flex items-center gap-3 px-3 py-4 border-b border-[#2a3654] shrink-0">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shrink-0">
            <span className="text-white font-bold text-base" aria-hidden="true">N</span>
          </div>
          {!collapsed && (
            <div className="overflow-hidden">
              <h1 className="text-sm font-bold text-white leading-tight truncate">Neovation FP&A</h1>
              <p className="text-[10px] text-gray-500 leading-tight">Financial Planning</p>
            </div>
          )}
        </div>

        {/* Nav groups */}
        <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-4" aria-label="Dashboard sections">
          {groups.map((group) => (
            <div key={group.label} role="group" aria-label={group.label}>
              {!collapsed && (
                <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-600 px-2 mb-1.5" aria-hidden="true">
                  {group.label}
                </p>
              )}
              <div className="space-y-0.5">
                {group.tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => onTabChange(tab.id)}
                    title={collapsed ? tab.label : undefined}
                    aria-current={activeTab === tab.id ? 'page' : undefined}
                    aria-label={collapsed ? tab.label : undefined}
                    className={`w-full flex items-center gap-2.5 rounded-lg transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111827] ${
                      collapsed ? 'justify-center px-0 py-2.5' : 'px-2.5 py-2'
                    } ${
                      activeTab === tab.id
                        ? 'bg-blue-500/15 text-blue-400'
                        : 'text-gray-400 hover:text-gray-200 hover:bg-[#1a2235]'
                    }`}
                  >
                    <span className="shrink-0" aria-hidden="true">{tab.icon}</span>
                    {!collapsed && (
                      <span className="text-[13px] font-medium truncate">{tab.shortLabel}</span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </nav>

        {/* Sidebar footer */}
        <div className="border-t border-[#2a3654] p-2 space-y-1 shrink-0">
          <div
            role="status"
            className={`flex items-center gap-2 px-2 py-1.5 rounded-lg text-[11px] font-medium ${
              isConnected
                ? 'text-emerald-400'
                : 'text-amber-400'
            } ${collapsed ? 'justify-center' : ''}`}
            title={isConnected ? 'Google Sheets Connected' : 'Using Demo Data'}
          >
            <Database size={14} className="shrink-0" aria-hidden="true" />
            {!collapsed && <span>{isConnected ? 'Sheets Connected' : 'Demo Data'}</span>}
          </div>
          <button
            onClick={() => setShowConfig(true)}
            aria-label="Open settings"
            className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-gray-500 hover:text-gray-300 hover:bg-[#1a2235] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111827] ${
              collapsed ? 'justify-center' : ''
            }`}
          >
            <Settings size={14} className="shrink-0" aria-hidden="true" />
            {!collapsed && <span className="text-[11px]">Settings</span>}
          </button>
          <button
            onClick={() => setCollapsed(!collapsed)}
            aria-expanded={!collapsed}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-gray-500 hover:text-gray-300 hover:bg-[#1a2235] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111827] ${
              collapsed ? 'justify-center' : ''
            }`}
          >
            {collapsed ? <PanelLeftOpen size={14} aria-hidden="true" /> : <PanelLeftClose size={14} aria-hidden="true" />}
            {!collapsed && <span className="text-[11px]">Collapse</span>}
          </button>
        </div>
      </aside>

      {/* Main area */}
      <div
        className={`flex-1 flex flex-col min-h-screen transition-all duration-200 ${
          collapsed ? 'ml-[60px]' : 'ml-[220px]'
        }`}
      >
        {/* Main Content */}
        <main id="main-content" className="flex-1 max-w-[1920px] w-full mx-auto px-6 py-6">
          {children}
        </main>

        {/* Footer */}
        <footer className="border-t border-[#2a3654] bg-[#111827]/50 py-3">
          <div className="max-w-[1920px] mx-auto px-6 flex items-center justify-between text-xs text-gray-500">
            <span>Neovation FP&A v1.0 &mdash; JOY Module</span>
            <span>Refreshed: {new Date().toLocaleString()}</span>
          </div>
        </footer>
      </div>

      {showConfig && <SheetsConfigModal onClose={() => setShowConfig(false)} />}
    </div>
  );
}
