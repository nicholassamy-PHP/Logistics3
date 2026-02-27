import { Card } from '../components/shared/Card';
import { trucks, drivers, trips, complianceItems, fuelStops, maintenanceRecords } from '../data/logisticsData';
import { clients, deals } from '../data/crmData';
import {
  FileText, Download, Clock, TrendingUp, DollarSign, Truck, Users,
  Shield, Fuel, BarChart3, PieChart as PieChartIcon, Calendar,
} from 'lucide-react';

interface ReportTemplate {
  id: string;
  name: string;
  description: string;
  category: 'logistics' | 'finance' | 'crm' | 'compliance' | 'executive';
  icon: React.ReactNode;
  frequency: string;
  lastGenerated: string;
  metrics: { label: string; value: string }[];
}

const reportTemplates: ReportTemplate[] = [
  {
    id: 'fleet-performance',
    name: 'Fleet Performance Report',
    description: 'Comprehensive fleet utilization, mileage, fuel efficiency, and maintenance status',
    category: 'logistics',
    icon: <Truck size={20} />,
    frequency: 'Weekly',
    lastGenerated: '2026-02-24',
    metrics: [
      { label: 'Active Trucks', value: String(trucks.filter(t => t.status !== 'maintenance').length) },
      { label: 'Total Miles MTD', value: `${(trucks.reduce((s, t) => s + t.mileage, 0) / 1000).toFixed(0)}K` },
      { label: 'Avg Fuel Level', value: `${Math.round(trucks.reduce((s, t) => s + t.fuelLevel, 0) / trucks.length)}%` },
      { label: 'Fleet Size', value: String(trucks.length) },
    ],
  },
  {
    id: 'driver-safety',
    name: 'Driver Safety & HOS Report',
    description: 'Driver safety scores, HOS compliance, violations, and certification status',
    category: 'logistics',
    icon: <Users size={20} />,
    frequency: 'Weekly',
    lastGenerated: '2026-02-24',
    metrics: [
      { label: 'Active Drivers', value: String(drivers.filter(d => d.status !== 'on-leave').length) },
      { label: 'Avg Safety Score', value: String(Math.round(drivers.reduce((s, d) => s + d.safetyScore, 0) / drivers.length)) },
      { label: 'HOS Violations', value: String(drivers.reduce((s, d) => s + d.hoursOfService.violationCount, 0)) },
      { label: 'FAST Card Holders', value: String(drivers.filter(d => d.fastCard).length) },
    ],
  },
  {
    id: 'trip-profitability',
    name: 'Trip Profitability Analysis',
    description: 'Revenue, cost, and margin breakdown per trip with corridor analysis',
    category: 'finance',
    icon: <TrendingUp size={20} />,
    frequency: 'Bi-weekly',
    lastGenerated: '2026-02-21',
    metrics: [
      { label: 'Total Trips', value: String(trips.length) },
      { label: 'Revenue', value: `$${(trips.reduce((s, t) => s + t.totalRevenue, 0) / 1000).toFixed(0)}K` },
      { label: 'Avg Margin', value: `${Math.round(trips.reduce((s, t) => s + (t.totalRevenue > 0 ? (t.totalRevenue - t.totalCost) / t.totalRevenue * 100 : 0), 0) / trips.length)}%` },
      { label: 'Completed', value: String(trips.filter(t => t.status === 'completed').length) },
    ],
  },
  {
    id: 'fuel-ifta',
    name: 'Fuel & IFTA Report',
    description: 'Fuel consumption, cost analysis, IFTA tax reporting by jurisdiction',
    category: 'finance',
    icon: <Fuel size={20} />,
    frequency: 'Monthly',
    lastGenerated: '2026-02-01',
    metrics: [
      { label: 'Fuel Stops', value: String(fuelStops.length) },
      { label: 'Total Gallons', value: `${fuelStops.reduce((s, f) => s + f.gallons, 0).toLocaleString()}` },
      { label: 'Total Cost', value: `$${(fuelStops.reduce((s, f) => s + f.totalCostUSD, 0) / 1000).toFixed(1)}K` },
      { label: 'Avg $/Gallon', value: `$${(fuelStops.reduce((s, f) => s + f.pricePerGallon, 0) / fuelStops.length).toFixed(2)}` },
    ],
  },
  {
    id: 'compliance-status',
    name: 'Compliance Status Report',
    description: 'Cross-border permits, licenses, certifications, and regulatory compliance status',
    category: 'compliance',
    icon: <Shield size={20} />,
    frequency: 'Weekly',
    lastGenerated: '2026-02-24',
    metrics: [
      { label: 'Total Items', value: String(complianceItems.length) },
      { label: 'Valid', value: String(complianceItems.filter(c => c.status === 'valid').length) },
      { label: 'Expiring Soon', value: String(complianceItems.filter(c => c.status === 'expiring-soon').length) },
      { label: 'Expired', value: String(complianceItems.filter(c => c.status === 'expired').length) },
    ],
  },
  {
    id: 'client-revenue',
    name: 'Client Revenue Report',
    description: 'Revenue by client, shipment volumes, payment status, and account health',
    category: 'crm',
    icon: <DollarSign size={20} />,
    frequency: 'Monthly',
    lastGenerated: '2026-02-01',
    metrics: [
      { label: 'Active Clients', value: String(clients.filter(c => c.status === 'active').length) },
      { label: 'Monthly Revenue', value: `$${(clients.reduce((s, c) => s + c.monthlyRevenue, 0) / 1000).toFixed(0)}K` },
      { label: 'Total Revenue', value: `$${(clients.reduce((s, c) => s + c.totalRevenue, 0) / 1000000).toFixed(1)}M` },
      { label: 'Avg Health Score', value: String(Math.round(clients.filter(c => c.status === 'active').reduce((s, c) => s + c.healthScore, 0) / clients.filter(c => c.status === 'active').length)) },
    ],
  },
  {
    id: 'sales-pipeline',
    name: 'Sales Pipeline Report',
    description: 'Deal pipeline, stage progression, win rates, and revenue forecasts',
    category: 'crm',
    icon: <BarChart3 size={20} />,
    frequency: 'Weekly',
    lastGenerated: '2026-02-24',
    metrics: [
      { label: 'Open Deals', value: String(deals.filter(d => !['closed-won', 'closed-lost'].includes(d.stage)).length) },
      { label: 'Pipeline Value', value: `$${(deals.reduce((s, d) => s + d.value, 0) / 1000000).toFixed(1)}M` },
      { label: 'Weighted Value', value: `$${(deals.reduce((s, d) => s + d.weightedValue, 0) / 1000000).toFixed(1)}M` },
      { label: 'Won This Quarter', value: String(deals.filter(d => d.stage === 'closed-won').length) },
    ],
  },
  {
    id: 'maintenance-summary',
    name: 'Maintenance Summary Report',
    description: 'Fleet maintenance history, upcoming services, costs, and vendor performance',
    category: 'logistics',
    icon: <Clock size={20} />,
    frequency: 'Monthly',
    lastGenerated: '2026-02-01',
    metrics: [
      { label: 'Records', value: String(maintenanceRecords.length) },
      { label: 'Total Spend', value: `$${(maintenanceRecords.reduce((s, m) => s + m.cost, 0) / 1000).toFixed(0)}K` },
      { label: 'Completed', value: String(maintenanceRecords.filter(m => m.status === 'completed').length) },
      { label: 'Scheduled', value: String(maintenanceRecords.filter(m => m.status === 'scheduled').length) },
    ],
  },
  {
    id: 'executive-dashboard',
    name: 'Executive Dashboard Report',
    description: 'High-level KPIs, P&L summary, operational metrics, and strategic insights',
    category: 'executive',
    icon: <PieChartIcon size={20} />,
    frequency: 'Monthly',
    lastGenerated: '2026-02-01',
    metrics: [
      { label: 'Revenue MTD', value: '$285.4K' },
      { label: 'EBITDA', value: '$117.4K' },
      { label: 'On-Time Rate', value: '94.2%' },
      { label: 'Client Count', value: String(clients.filter(c => c.status === 'active').length) },
    ],
  },
];

const categoryColors: Record<string, string> = {
  logistics: '#3b82f6',
  finance: '#10b981',
  crm: '#8b5cf6',
  compliance: '#f59e0b',
  executive: '#ec4899',
};

export function ReportingHub() {
  const categories = ['all', 'logistics', 'finance', 'crm', 'compliance', 'executive'];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-white">Reporting Hub</h1>
          <p className="text-sm text-gray-400 mt-1">Pre-built reports, operational analytics, and data exports</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-4 py-2 bg-[#1a2235] border border-[#2a3654] text-gray-300 rounded-lg text-[12px] font-medium hover:bg-[#1f2a42] transition-colors">
            <Calendar size={14} /> Schedule Report
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-[12px] font-medium transition-colors">
            <FileText size={14} /> Custom Report
          </button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-blue-500/10"><FileText size={18} className="text-blue-400" /></div>
            <div>
              <p className="text-xl font-bold text-white">{reportTemplates.length}</p>
              <p className="text-[10px] text-gray-400">Report Templates</p>
            </div>
          </div>
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-emerald-500/10"><Clock size={18} className="text-emerald-400" /></div>
            <div>
              <p className="text-xl font-bold text-white">12</p>
              <p className="text-[10px] text-gray-400">Reports This Month</p>
            </div>
          </div>
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-purple-500/10"><Calendar size={18} className="text-purple-400" /></div>
            <div>
              <p className="text-xl font-bold text-white">5</p>
              <p className="text-[10px] text-gray-400">Scheduled Reports</p>
            </div>
          </div>
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-amber-500/10"><Download size={18} className="text-amber-400" /></div>
            <div>
              <p className="text-xl font-bold text-white">38</p>
              <p className="text-[10px] text-gray-400">Downloads Total</p>
            </div>
          </div>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center gap-2 flex-wrap">
        {categories.map(cat => (
          <span
            key={cat}
            className="px-3 py-1.5 rounded-lg text-[11px] font-medium bg-[#1a2235] text-gray-400"
            style={cat !== 'all' ? { borderLeft: `3px solid ${categoryColors[cat]}` } : {}}
          >
            {cat === 'all' ? 'All Reports' : cat.charAt(0).toUpperCase() + cat.slice(1)}
            <span className="ml-1 text-gray-500">
              ({cat === 'all' ? reportTemplates.length : reportTemplates.filter(r => r.category === cat).length})
            </span>
          </span>
        ))}
      </div>

      {/* Report Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {reportTemplates.map(report => (
          <div key={report.id} className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-5 hover:border-blue-500/30 transition-all group">
            <div className="flex items-start justify-between mb-3">
              <div className="p-2.5 rounded-xl" style={{ background: `${categoryColors[report.category]}15` }}>
                <div style={{ color: categoryColors[report.category] }}>{report.icon}</div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] px-2 py-0.5 rounded-full font-medium capitalize"
                  style={{ background: `${categoryColors[report.category]}20`, color: categoryColors[report.category] }}>
                  {report.category}
                </span>
              </div>
            </div>

            <h3 className="text-[14px] font-semibold text-white mb-1">{report.name}</h3>
            <p className="text-[11px] text-gray-400 mb-3 min-h-[32px]">{report.description}</p>

            {/* Key Metrics */}
            <div className="grid grid-cols-2 gap-2 mb-3">
              {report.metrics.map((metric, i) => (
                <div key={i} className="bg-[#111827] rounded-lg px-2.5 py-2">
                  <p className="text-[10px] text-gray-500">{metric.label}</p>
                  <p className="text-[13px] text-white font-semibold">{metric.value}</p>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="pt-3 border-t border-[#2a3654] flex items-center justify-between">
              <div className="text-[10px] text-gray-500">
                <span className="flex items-center gap-1">
                  <Clock size={10} /> {report.frequency} • Last: {report.lastGenerated}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <button className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-medium bg-[#111827] border border-[#2a3654] text-gray-300 hover:text-white hover:bg-[#2a3654] transition-colors">
                  <Download size={12} /> Export
                </button>
                <button className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-medium text-white transition-colors"
                  style={{ background: categoryColors[report.category] }}>
                  Generate
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <Card title="Recent Report Activity" subtitle="Last 7 days">
        <div className="space-y-3">
          {[
            { report: 'Fleet Performance Report', action: 'Generated', by: 'System (Scheduled)', date: 'Feb 24, 2026 08:00 AM', type: 'logistics' },
            { report: 'Driver Safety & HOS Report', action: 'Generated', by: 'System (Scheduled)', date: 'Feb 24, 2026 08:00 AM', type: 'logistics' },
            { report: 'Compliance Status Report', action: 'Generated', by: 'System (Scheduled)', date: 'Feb 24, 2026 08:00 AM', type: 'compliance' },
            { report: 'Sales Pipeline Report', action: 'Downloaded', by: 'Maria Torres', date: 'Feb 24, 2026 10:30 AM', type: 'crm' },
            { report: 'Trip Profitability Analysis', action: 'Generated', by: 'Carlos Vega', date: 'Feb 21, 2026 02:15 PM', type: 'finance' },
            { report: 'Executive Dashboard Report', action: 'Downloaded', by: 'CEO Office', date: 'Feb 20, 2026 09:00 AM', type: 'executive' },
          ].map((activity, i) => (
            <div key={i} className="flex items-center justify-between py-2 border-b border-[#2a3654] last:border-0">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full" style={{ background: categoryColors[activity.type] }} />
                <div>
                  <p className="text-[12px] text-white">{activity.report}</p>
                  <p className="text-[10px] text-gray-500">{activity.action} by {activity.by}</p>
                </div>
              </div>
              <span className="text-[10px] text-gray-500">{activity.date}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
