import { useState } from 'react';
import type { LogisticsTab } from '../../types/logistics';
import {
  LayoutDashboard, Truck, Route, Users, Fuel, Package, Shield, Wrench,
  DollarSign, UserCircle, GitBranch, Layers, Bot, TrendingUp, Receipt,
  ShoppingCart, FileText, Scale, Banknote, SlidersHorizontal, AlertTriangle,
  Lightbulb, ChevronDown, ChevronRight, MapPin, Settings, Database, Bell,
  ClipboardList, Wallet, LogOut,
} from 'lucide-react';

interface SidebarProps {
  activeTab: LogisticsTab;
  onTabChange: (tab: LogisticsTab) => void;
  isConnected: boolean;
  onOpenSettings: () => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
  currentUser?: { id: number; username: string } | null;
  onLogout?: () => void;
}

interface NavSection {
  id: string;
  label: string;
  icon: React.ReactNode;
  items: { id: LogisticsTab; label: string; icon: React.ReactNode }[];
}

const navSections: NavSection[] = [
  {
    id: 'logistics', label: 'Logistics', icon: <Truck size={16} />,
    items: [
      { id: 'logistics-dashboard', label: 'Dashboard', icon: <LayoutDashboard size={15} /> },
      { id: 'fleet', label: 'Fleet Tracking', icon: <MapPin size={15} /> },
      { id: 'trips', label: 'Trip Management', icon: <Route size={15} /> },
      { id: 'drivers', label: 'Drivers & HOS', icon: <Users size={15} /> },
      { id: 'fuel', label: 'Fuel Management', icon: <Fuel size={15} /> },
      { id: 'dispatch', label: 'Dispatch Board', icon: <Package size={15} /> },
      { id: 'compliance', label: 'Compliance', icon: <Shield size={15} /> },
      { id: 'maintenance', label: 'Maintenance', icon: <Wrench size={15} /> },
      { id: 'rates', label: 'Rate Management', icon: <DollarSign size={15} /> },
      { id: 'payroll', label: 'Payroll', icon: <Wallet size={15} /> },
    ],
  },
  {
    id: 'crm', label: 'CRM', icon: <UserCircle size={16} />,
    items: [
      { id: 'crm-clients', label: 'Client Directory', icon: <Users size={15} /> },
      { id: 'crm-pipeline', label: 'Sales Pipeline', icon: <GitBranch size={15} /> },
      { id: 'crm-bowtie', label: 'Bow-Tie / Upsell', icon: <Layers size={15} /> },
    ],
  },
  {
    id: 'services', label: 'Services', icon: <Truck size={16} />,
    items: [
      { id: 'services', label: 'Service Lines', icon: <Layers size={15} /> },
    ],
  },
  {
    id: 'finance', label: 'Finance', icon: <DollarSign size={16} />,
    items: [
      { id: 'finance-sales', label: 'Sales Register', icon: <TrendingUp size={15} /> },
      { id: 'finance-expenses', label: 'Expense Tracker', icon: <Receipt size={15} /> },
      { id: 'finance-fixed-costs', label: 'Fixed Costs', icon: <ShoppingCart size={15} /> },
      { id: 'finance-pl', label: 'P&L Overview', icon: <FileText size={15} /> },
      { id: 'finance-invoicing', label: 'Invoicing', icon: <Receipt size={15} /> },
    ],
  },
  {
    id: 'analytics', label: 'Analytics', icon: <SlidersHorizontal size={16} />,
    items: [
      { id: 'executive', label: 'Executive Summary', icon: <LayoutDashboard size={15} /> },
      { id: 'revenue', label: 'Revenue Analysis', icon: <TrendingUp size={15} /> },
      { id: 'expenses', label: 'Expense Analysis', icon: <Receipt size={15} /> },
      { id: 'balance-sheet', label: 'Balance Sheet', icon: <Scale size={15} /> },
      { id: 'cash-flow', label: 'Cash Flow', icon: <Banknote size={15} /> },
      { id: 'scenario', label: 'Scenarios', icon: <SlidersHorizontal size={15} /> },
      { id: 'risks', label: 'Risks & Flags', icon: <AlertTriangle size={15} /> },
      { id: 'recommendations', label: 'Actions', icon: <Lightbulb size={15} /> },
      { id: 'reporting', label: 'Reporting Hub', icon: <ClipboardList size={15} /> },
    ],
  },
  {
    id: 'ai', label: 'AI Assistant', icon: <Bot size={16} />,
    items: [
      { id: 'ai-assistant', label: 'Chat Assistant', icon: <Bot size={15} /> },
      { id: 'notifications', label: 'Notifications', icon: <Bell size={15} /> },
    ],
  },
];

function getSectionForTab(tab: LogisticsTab): string | null {
  for (const section of navSections) {
    if (section.items.some(item => item.id === tab)) {
      return section.id;
    }
  }
  return null;
}

export function Sidebar({ activeTab, onTabChange, isConnected, onOpenSettings, collapsed, onToggleCollapse, currentUser, onLogout }: SidebarProps) {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(() => {
    const initial = new Set<string>();
    const activeSection = getSectionForTab(activeTab);
    if (activeSection) initial.add(activeSection);
    else initial.add('logistics');
    return initial;
  });

  const toggleSection = (sectionId: string) => {
    setExpandedSections(prev => {
      const next = new Set(prev);
      if (next.has(sectionId)) next.delete(sectionId);
      else next.add(sectionId);
      return next;
    });
  };

  const handleTabClick = (tab: LogisticsTab) => {
    onTabChange(tab);
    const section = getSectionForTab(tab);
    if (section && !expandedSections.has(section)) {
      setExpandedSections(prev => new Set(prev).add(section));
    }
  };

  return (
    <aside className={`fixed top-0 left-0 bottom-0 z-50 bg-[#111827] border-r border-[#2a3654] flex flex-col transition-all duration-300 ${collapsed ? 'w-16' : 'w-56'}`}>
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-4 h-14 border-b border-[#2a3654] shrink-0">
        <button className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shrink-0 cursor-pointer focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111827]" onClick={onToggleCollapse} aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}>
          <span className="text-white font-bold text-sm">N</span>
        </button>
        {!collapsed && (
          <div className="min-w-0">
            <span className="text-sm font-bold text-white whitespace-nowrap block">Neovation</span>
            <span className="text-[10px] text-gray-500 block">Logistics & Finance</span>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-2 px-2">
        {navSections.map((section) => (
          <div key={section.id} className="mb-1">
            <button
              onClick={() => collapsed ? handleTabClick(section.items[0].id) : toggleSection(section.id)}
              className={`w-full flex items-center gap-2 px-2 py-2 rounded-lg text-[12px] font-semibold uppercase tracking-wider transition-colors ${
                expandedSections.has(section.id) ? 'text-blue-400' : 'text-gray-500 hover:text-gray-300'
              }`}
              title={section.label}
            >
              <span className="shrink-0">{section.icon}</span>
              {!collapsed && (
                <>
                  <span className="flex-1 text-left">{section.label}</span>
                  <span className="shrink-0">
                    {expandedSections.has(section.id) ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
                  </span>
                </>
              )}
            </button>

            {!collapsed && expandedSections.has(section.id) && (
              <div className="ml-2 space-y-0.5">
                {section.items.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleTabClick(item.id)}
                    className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[12px] font-medium transition-all ${
                      activeTab === item.id
                        ? 'bg-blue-500/15 text-blue-400 border-l-2 border-blue-400'
                        : 'text-gray-400 hover:text-gray-200 hover:bg-[#1a2235]'
                    }`}
                  >
                    <span className="shrink-0">{item.icon}</span>
                    <span className="truncate">{item.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>

      {/* Bottom section */}
      <div className="border-t border-[#2a3654] p-3 space-y-2 shrink-0">
        <div className={`flex items-center gap-1.5 text-[11px] font-medium ${isConnected ? 'text-emerald-400' : 'text-amber-400'}`} aria-label={isConnected ? 'Google Sheets Connected' : 'Demo Data'}>
          <Database size={13} className="shrink-0" />
          {!collapsed && <span>{isConnected ? 'Connected' : 'Demo Mode'}</span>}
        </div>
        <button
          onClick={onOpenSettings}
          className="w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-[12px] text-gray-500 hover:text-gray-300 hover:bg-[#1a2235] transition-colors focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111827]"
          title="Settings"
          aria-label="Settings"
        >
          <Settings size={14} className="shrink-0" />
          {!collapsed && <span>Settings</span>}
        </button>

        {/* User info & Logout */}
        {currentUser && (
          <div className="pt-2 border-t border-[#2a3654]">
            {!collapsed && (
              <div className="flex items-center gap-2 px-2 py-1 mb-1">
                <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center shrink-0">
                  <span className="text-[10px] font-bold text-blue-400 uppercase">{currentUser.username[0]}</span>
                </div>
                <span className="text-[12px] text-gray-300 truncate">{currentUser.username}</span>
              </div>
            )}
            {onLogout && (
              <button
                onClick={onLogout}
                className="w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-[12px] text-gray-500 hover:text-red-400 hover:bg-red-500/10 transition-colors"
                title="Sign Out"
                aria-label="Sign Out"
              >
                <LogOut size={14} className="shrink-0" />
                {!collapsed && <span>Sign Out</span>}
              </button>
            )}
          </div>
        )}
      </div>
    </aside>
  );
}
