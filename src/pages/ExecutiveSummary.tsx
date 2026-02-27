import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  PieChart, Pie, Cell, ResponsiveContainer, Line, Area, AreaChart,
} from 'recharts';
import {
  TrendingUp, Receipt, ShoppingCart, FileText, Scale,
  Banknote, SlidersHorizontal, AlertTriangle, Lightbulb, ArrowRight,
} from 'lucide-react';
import { Card } from '../components/shared/Card';
import { KPICard } from '../components/shared/KPICard';
import { VarianceBadge } from '../components/shared/VarianceBadge';
import { kpiMetrics, revenueStreams, expenseCategories, costOfSalesItems, riskFlags } from '../data/neovationData';
import { formatCurrency } from '../utils/formatters';
import type { DashboardTab } from '../types/financial';

const totalRevenue = revenueStreams.reduce((s, r) => s + r.actual, 0);
const totalBudget = revenueStreams.reduce((s, r) => s + r.budget, 0);
const totalCOGS = costOfSalesItems.reduce((s, c) => s + c.amount, 0);
const totalExpenses = expenseCategories.reduce((s, e) => s + e.actual, 0);
const grossProfit = totalRevenue - totalCOGS;
const netIncome = grossProfit - totalExpenses;

const monthlyTrend = revenueStreams[0].monthly.map((_, i) => ({
  month: revenueStreams[0].monthly[i].month,
  revenue: revenueStreams.reduce((s, r) => s + r.monthly[i].actual, 0),
  budget: revenueStreams.reduce((s, r) => s + r.monthly[i].budget, 0),
  expenses: Math.round(expenseCategories.reduce((s, e) => s + e.actual, 0) / 12 * (0.85 + Math.random() * 0.3)),
}));

const revenueComposition = revenueStreams.map(r => ({
  name: r.name,
  value: r.actual,
  color: r.color,
}));

const waterfallData = [
  { name: 'Revenue', value: totalRevenue, fill: '#3b82f6' },
  { name: 'COGS', value: -totalCOGS, fill: '#f59e0b' },
  { name: 'Gross Profit', value: grossProfit, fill: '#10b981' },
  { name: 'OpEx', value: -totalExpenses, fill: '#ef4444' },
  { name: 'Net Income', value: netIncome, fill: netIncome > 0 ? '#10b981' : '#ef4444' },
];

interface ExecutiveSummaryProps {
  onNavigate?: (tab: DashboardTab) => void;
}

const specLinks: { tab: DashboardTab; label: string; description: string; icon: React.ReactNode; accent: string }[] = [
  { tab: 'revenue', label: 'Revenue Analysis', description: 'Stream breakdown, variance & trends', icon: <TrendingUp size={16} />, accent: '#3b82f6' },
  { tab: 'expenses', label: 'Expense Analysis', description: 'OpEx categories & budget tracking', icon: <Receipt size={16} />, accent: '#ef4444' },
  { tab: 'cost-of-sales', label: 'Cost of Sales', description: 'COGS composition & margins', icon: <ShoppingCart size={16} />, accent: '#f59e0b' },
  { tab: 'pl', label: 'P&L Statement', description: 'Full income statement detail', icon: <FileText size={16} />, accent: '#10b981' },
  { tab: 'balance-sheet', label: 'Balance Sheet', description: 'Assets, liabilities & equity', icon: <Scale size={16} />, accent: '#8b5cf6' },
  { tab: 'cash-flow', label: 'Cash Flow', description: '13-week rolling projection', icon: <Banknote size={16} />, accent: '#06b6d4' },
  { tab: 'scenario', label: 'Scenario Modeler', description: 'What-if analysis & forecasting', icon: <SlidersHorizontal size={16} />, accent: '#ec4899' },
  { tab: 'risks', label: 'Risks & Flags', description: 'Risk alerts & mitigation', icon: <AlertTriangle size={16} />, accent: '#f97316' },
  { tab: 'recommendations', label: 'Action Items', description: 'Strategic recommendations', icon: <Lightbulb size={16} />, accent: '#eab308' },
];

export function ExecutiveSummary({ onNavigate }: ExecutiveSummaryProps) {
  const criticalRisks = riskFlags.filter(r => r.severity === 'critical' || r.severity === 'high').length;
  const revenueVsBudgetPct = ((totalRevenue - totalBudget) / totalBudget * 100).toFixed(1);
  const grossMarginPct = ((grossProfit / totalRevenue) * 100).toFixed(1);

  return (
    <div className="space-y-6">
      {/* Executive Summary Banner */}
      <div className="relative overflow-hidden rounded-xl border border-[#2a3654] bg-gradient-to-br from-[#111827] via-[#1a2235] to-[#111827]">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-transparent to-purple-500/5" />
        <div className="relative p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h1 className="text-xl font-bold text-white mb-1">Executive Summary</h1>
              <p className="text-sm text-gray-400">Neovation FP&A — Year-to-Date Financial Overview</p>
            </div>
            <div className="text-right text-xs text-gray-500">
              <div>Reporting Period: YTD 2026</div>
              <div className="mt-0.5">Last Updated: {new Date().toLocaleDateString()}</div>
            </div>
          </div>

          {/* Key Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
            <div className="bg-[#0a0e1a]/60 rounded-lg p-3 border border-[#2a3654]/50">
              <div className="text-xs text-gray-500 mb-1">Revenue vs Budget</div>
              <div className="text-lg font-bold text-emerald-400">+{revenueVsBudgetPct}%</div>
              <div className="text-xs text-gray-400 mt-0.5">{formatCurrency(totalRevenue)} actual vs {formatCurrency(totalBudget)} budget</div>
            </div>
            <div className="bg-[#0a0e1a]/60 rounded-lg p-3 border border-[#2a3654]/50">
              <div className="text-xs text-gray-500 mb-1">Gross Margin</div>
              <div className="text-lg font-bold text-blue-400">{grossMarginPct}%</div>
              <div className="text-xs text-gray-400 mt-0.5">{formatCurrency(grossProfit)} gross profit on {formatCurrency(totalRevenue)} revenue</div>
            </div>
            <div className="bg-[#0a0e1a]/60 rounded-lg p-3 border border-[#2a3654]/50">
              <div className="text-xs text-gray-500 mb-1">Active Risk Flags</div>
              <div className={`text-lg font-bold ${criticalRisks > 0 ? 'text-red-400' : 'text-emerald-400'}`}>{criticalRisks} Critical/High</div>
              <div className="text-xs text-gray-400 mt-0.5">{riskFlags.length} total risks identified</div>
            </div>
          </div>

          {/* Specification Links */}
          <div>
            <div className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-3">Detailed Specifications</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {specLinks.map((link) => (
                <button
                  key={link.tab}
                  onClick={() => onNavigate?.(link.tab)}
                  className="group flex items-center gap-3 px-3 py-2.5 rounded-lg bg-[#0a0e1a]/40 border border-[#2a3654]/40 hover:border-[#3a4a6a] hover:bg-[#0a0e1a]/70 transition-all text-left"
                >
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors"
                    style={{ background: `${link.accent}15`, color: link.accent }}
                  >
                    {link.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-gray-200 group-hover:text-white transition-colors">{link.label}</div>
                    <div className="text-xs text-gray-500 truncate">{link.description}</div>
                  </div>
                  <ArrowRight size={14} className="text-gray-600 group-hover:text-gray-400 shrink-0 transition-colors" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {kpiMetrics.map((metric) => (
          <KPICard key={metric.label} metric={metric} />
        ))}
      </div>

      {/* Row 2: Monthly Trend + Revenue Composition */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card title="Monthly Revenue vs Budget" subtitle="12-month trend with variance" className="lg:col-span-2">
          <ResponsiveContainer width="100%" height={320}>
            <AreaChart data={monthlyTrend}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#2a3654" />
              <XAxis dataKey="month" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={{ stroke: '#2a3654' }} />
              <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={{ stroke: '#2a3654' }} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}K`} />
              <Tooltip
                contentStyle={{ background: '#1a2235', border: '1px solid #2a3654', borderRadius: 8 }}
                labelStyle={{ color: '#f1f5f9' }}
                formatter={(value: any) => formatCurrency(value)}
              />
              <Legend wrapperStyle={{ color: '#94a3b8', fontSize: 12 }} />
              <Area type="monotone" dataKey="revenue" stroke="#3b82f6" fill="url(#revGrad)" strokeWidth={2} name="Actual Revenue" />
              <Line type="monotone" dataKey="budget" stroke="#64748b" strokeDasharray="5 5" strokeWidth={2} dot={false} name="Budget" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        <Card title="Revenue Composition" subtitle="YTD by stream">
          <ResponsiveContainer width="100%" height={320}>
            <PieChart>
              <Pie
                data={revenueComposition}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={3}
                dataKey="value"
              >
                {revenueComposition.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ background: '#1a2235', border: '1px solid #2a3654', borderRadius: 8 }}
                formatter={(value: any) => formatCurrency(value)}
              />
              <Legend
                wrapperStyle={{ fontSize: 11, color: '#94a3b8' }}
                formatter={(value) => <span className="text-gray-300 text-xs">{value}</span>}
              />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Row 3: Profitability Waterfall + Budget Variance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Profitability Waterfall" subtitle="Revenue to Net Income breakdown">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={waterfallData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2a3654" />
              <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={{ stroke: '#2a3654' }} />
              <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={{ stroke: '#2a3654' }} tickFormatter={(v) => `$${(Math.abs(v) / 1000).toFixed(0)}K`} />
              <Tooltip
                contentStyle={{ background: '#1a2235', border: '1px solid #2a3654', borderRadius: 8 }}
                formatter={(value: any) => formatCurrency(Math.abs(value))}
              />
              <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                {waterfallData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card title="Budget Variance Summary" subtitle="Actual vs Budget by category">
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs text-gray-500 pb-2 border-b border-[#2a3654]">
              <span>Category</span>
              <div className="flex gap-16">
                <span>Actual</span>
                <span>Budget</span>
                <span>Variance</span>
              </div>
            </div>
            {[
              { label: 'Total Revenue', actual: totalRevenue, budget: totalBudget, variance: ((totalRevenue - totalBudget) / totalBudget) * 100 },
              { label: 'Cost of Sales', actual: totalCOGS, budget: costOfSalesItems.reduce((s, c) => s + c.budget, 0), variance: -((totalCOGS - costOfSalesItems.reduce((s, c) => s + c.budget, 0)) / costOfSalesItems.reduce((s, c) => s + c.budget, 0)) * 100, inverted: true },
              { label: 'Gross Profit', actual: grossProfit, budget: totalBudget - costOfSalesItems.reduce((s, c) => s + c.budget, 0), variance: ((grossProfit - (totalBudget - costOfSalesItems.reduce((s, c) => s + c.budget, 0))) / (totalBudget - costOfSalesItems.reduce((s, c) => s + c.budget, 0))) * 100 },
              { label: 'Operating Expenses', actual: totalExpenses, budget: expenseCategories.reduce((s, e) => s + e.budget, 0), variance: -((totalExpenses - expenseCategories.reduce((s, e) => s + e.budget, 0)) / expenseCategories.reduce((s, e) => s + e.budget, 0)) * 100, inverted: true },
              { label: 'Net Income', actual: netIncome, budget: totalBudget - costOfSalesItems.reduce((s, c) => s + c.budget, 0) - expenseCategories.reduce((s, e) => s + e.budget, 0), variance: 15.2 },
            ].map((row) => (
              <div key={row.label} className="flex items-center justify-between py-2 hover:bg-[#1f2a42] rounded px-2 -mx-2">
                <span className="text-sm text-gray-200 font-medium">{row.label}</span>
                <div className="flex items-center gap-8">
                  <span className="text-sm text-gray-300 w-24 text-right">{formatCurrency(row.actual, true)}</span>
                  <span className="text-sm text-gray-500 w-24 text-right">{formatCurrency(row.budget, true)}</span>
                  <div className="w-24 text-right">
                    <VarianceBadge value={row.variance} size="sm" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Row 4: Quick Insights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card title="Margin Profile" subtitle="Key profitability metrics">
          <div className="space-y-4">
            {[
              { label: 'Gross Margin', value: ((grossProfit / totalRevenue) * 100).toFixed(1), target: '62.0', color: '#10b981' },
              { label: 'EBITDA Margin', value: '13.2', target: '15.0', color: '#3b82f6' },
              { label: 'Net Margin', value: ((netIncome / totalRevenue) * 100).toFixed(1), target: '12.0', color: '#8b5cf6' },
              { label: 'COGS %', value: ((totalCOGS / totalRevenue) * 100).toFixed(1), target: '38.0', color: '#f59e0b' },
            ].map((item) => (
              <div key={item.label}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-gray-400">{item.label}</span>
                  <span className="text-gray-300">{item.value}% <span className="text-gray-500">(target: {item.target}%)</span></span>
                </div>
                <div className="w-full bg-[#0a0e1a] rounded-full h-2">
                  <div className="h-2 rounded-full" style={{ width: `${Math.min(parseFloat(item.value) * 1.5, 100)}%`, background: item.color }} />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Top Revenue Streams" subtitle="YTD performance ranking">
          <div className="space-y-3">
            {revenueStreams
              .sort((a, b) => b.actual - a.actual)
              .map((stream, i) => (
                <div key={stream.name} className="flex items-center gap-3">
                  <span className="text-xs text-gray-500 w-5">{i + 1}.</span>
                  <div className="w-3 h-3 rounded-full" style={{ background: stream.color }} />
                  <div className="flex-1">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-200">{stream.name}</span>
                      <span className="text-sm text-gray-300">{formatCurrency(stream.actual, true)}</span>
                    </div>
                    <div className="w-full bg-[#0a0e1a] rounded-full h-1.5 mt-1">
                      <div
                        className="h-1.5 rounded-full"
                        style={{ width: `${(stream.actual / revenueStreams[0].actual) * 100}%`, background: stream.color }}
                      />
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </Card>

        <Card title="Expense Alerts" subtitle="Categories exceeding budget">
          <div className="space-y-3">
            {expenseCategories
              .filter(e => e.variancePercent < 0)
              .sort((a, b) => a.variancePercent - b.variancePercent)
              .map((exp) => (
                <div key={exp.name} className="bg-red-500/5 border border-red-500/10 rounded-lg p-3">
                  <div className="flex justify-between items-start">
                    <span className="text-sm text-gray-200">{exp.name}</span>
                    <VarianceBadge value={exp.variancePercent} inverted size="sm" />
                  </div>
                  <div className="flex justify-between mt-1">
                    <span className="text-xs text-gray-500">Actual: {formatCurrency(exp.actual, true)}</span>
                    <span className="text-xs text-gray-500">Budget: {formatCurrency(exp.budget, true)}</span>
                  </div>
                </div>
              ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
