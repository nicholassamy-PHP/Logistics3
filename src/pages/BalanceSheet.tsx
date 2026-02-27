import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  PieChart, Pie, Cell, ResponsiveContainer, Legend,
} from 'recharts';
import { Card } from '../components/shared/Card';
import { VarianceBadge } from '../components/shared/VarianceBadge';
import { balanceSheetItems } from '../data/neovationData';
import { formatCurrency } from '../utils/formatters';

const totalAssets = balanceSheetItems.find(i => i.label === 'TOTAL ASSETS');
const totalLiabilities = balanceSheetItems.find(i => i.label === 'TOTAL LIABILITIES');
const totalEquity = balanceSheetItems.find(i => i.label === 'TOTAL EQUITY');
const currentAssets = balanceSheetItems.find(i => i.label === 'Total Current Assets');
const currentLiabilities = balanceSheetItems.find(i => i.label === 'Total Current Liabilities');

const currentRatio = currentAssets && currentLiabilities
  ? (currentAssets.currentPeriod / currentLiabilities.currentPeriod)
  : 0;
const debtToEquity = totalLiabilities && totalEquity
  ? (totalLiabilities.currentPeriod / totalEquity.currentPeriod)
  : 0;
const workingCapital = (currentAssets?.currentPeriod || 0) - (currentLiabilities?.currentPeriod || 0);

const assetComposition = [
  { name: 'Cash', value: 892000, color: '#3b82f6' },
  { name: 'Receivables', value: 485000, color: '#10b981' },
  { name: 'PP&E', value: 345000, color: '#f59e0b' },
  { name: 'Intangibles', value: 520000, color: '#8b5cf6' },
  { name: 'Goodwill', value: 280000, color: '#06b6d4' },
  { name: 'Other', value: 135000, color: '#64748b' },
];

const liabilityEquity = [
  { name: 'Current Liabilities', value: currentLiabilities?.currentPeriod || 0, color: '#ef4444' },
  { name: 'Long-Term Debt', value: 635000, color: '#f59e0b' },
  { name: 'Equity', value: totalEquity?.currentPeriod || 0, color: '#10b981' },
];

const periodComparison = [
  { name: 'Current Assets', current: currentAssets?.currentPeriod || 0, prior: currentAssets?.priorPeriod || 0 },
  { name: 'Non-Current', current: 1190000, prior: 1169000 },
  { name: 'Current Liab.', current: currentLiabilities?.currentPeriod || 0, prior: currentLiabilities?.priorPeriod || 0 },
  { name: 'LT Liab.', current: 635000, prior: 718000 },
  { name: 'Equity', current: totalEquity?.currentPeriod || 0, prior: totalEquity?.priorPeriod || 0 },
];

export function BalanceSheet() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-white">Balance Sheet</h2>
          <p className="text-sm text-gray-500">Assets, liabilities & equity</p>
        </div>
      </div>

      {/* Key Ratios */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-5">
          <p className="text-xs text-gray-500">Total Assets</p>
          <p className="text-2xl font-bold text-white mt-1">{formatCurrency(totalAssets?.currentPeriod || 0, true)}</p>
          <VarianceBadge value={totalAssets?.changePercent || 0} size="sm" />
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-5">
          <p className="text-xs text-gray-500">Current Ratio</p>
          <p className="text-2xl font-bold text-emerald-400 mt-1">{currentRatio.toFixed(2)}x</p>
          <span className="text-xs text-emerald-400/70">Healthy (&gt;1.5x)</span>
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-5">
          <p className="text-xs text-gray-500">Debt-to-Equity</p>
          <p className="text-2xl font-bold text-amber-400 mt-1">{debtToEquity.toFixed(2)}x</p>
          <span className="text-xs text-amber-400/70">Moderate leverage</span>
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-5">
          <p className="text-xs text-gray-500">Working Capital</p>
          <p className="text-2xl font-bold text-blue-400 mt-1">{formatCurrency(workingCapital, true)}</p>
          <span className="text-xs text-blue-400/70">Positive buffer</span>
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-5">
          <p className="text-xs text-gray-500">Equity Growth</p>
          <p className="text-2xl font-bold text-purple-400 mt-1">+{totalEquity?.changePercent || 0}%</p>
          <span className="text-xs text-purple-400/70">vs Prior Period</span>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card title="Asset Composition" subtitle="Current period breakdown">
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={assetComposition} cx="50%" cy="50%" innerRadius={55} outerRadius={95} paddingAngle={2} dataKey="value">
                {assetComposition.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ background: '#1a2235', border: '1px solid #2a3654', borderRadius: 8 }} formatter={(v: any) => formatCurrency(v)} />
              <Legend wrapperStyle={{ fontSize: 11 }} formatter={(v) => <span className="text-gray-400 text-xs">{v}</span>} />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        <Card title="Capital Structure" subtitle="Liabilities & Equity mix">
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={liabilityEquity} cx="50%" cy="50%" innerRadius={55} outerRadius={95} paddingAngle={2} dataKey="value">
                {liabilityEquity.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ background: '#1a2235', border: '1px solid #2a3654', borderRadius: 8 }} formatter={(v: any) => formatCurrency(v)} />
              <Legend wrapperStyle={{ fontSize: 11 }} formatter={(v) => <span className="text-gray-400 text-xs">{v}</span>} />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        <Card title="Period Comparison" subtitle="Current vs Prior Period">
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={periodComparison} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#2a3654" />
              <XAxis type="number" tick={{ fill: '#94a3b8', fontSize: 11 }} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}K`} />
              <YAxis type="category" dataKey="name" tick={{ fill: '#94a3b8', fontSize: 10 }} width={90} />
              <Tooltip contentStyle={{ background: '#1a2235', border: '1px solid #2a3654', borderRadius: 8 }} formatter={(v: any) => formatCurrency(v)} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Bar dataKey="current" fill="#3b82f6" name="Current" radius={[0, 4, 4, 0]} barSize={12} />
              <Bar dataKey="prior" fill="#374151" name="Prior" radius={[0, 4, 4, 0]} barSize={12} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Balance Sheet Table */}
      <Card title="Balance Sheet" subtitle="As at December 31, 2025" noPadding>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs text-gray-500 border-b border-[#2a3654] bg-[#111827]/50">
                <th scope="col" className="text-left py-3 px-5 font-medium w-[40%]">Line Item</th>
                <th scope="col" className="text-right py-3 px-5 font-medium">Current Period</th>
                <th scope="col" className="text-right py-3 px-5 font-medium">Prior Period</th>
                <th scope="col" className="text-right py-3 px-5 font-medium">$ Change</th>
                <th scope="col" className="text-right py-3 px-5 font-medium">% Change</th>
              </tr>
            </thead>
            <tbody>
              {balanceSheetItems.map((row, idx) => {
                if (!row.label) return <tr key={idx}><td colSpan={5} className="py-1.5" /></tr>;

                return (
                  <tr
                    key={idx}
                    className={`border-b border-[#2a3654]/30 ${row.isTotal ? 'bg-[#111827]/30' : ''} ${row.isHeader ? 'bg-[#0a0e1a]/50' : 'hover:bg-[#1f2a42]'}`}
                  >
                    <td
                      className={`py-2.5 px-5 ${row.isHeader ? 'text-blue-400 font-semibold text-xs uppercase tracking-wider' : ''} ${row.isTotal ? 'font-bold text-white' : 'text-gray-300'}`}
                      style={row.indent ? { paddingLeft: `${20 + row.indent * 24}px` } : undefined}
                    >
                      {row.label}
                    </td>
                    {row.isHeader ? (
                      <td colSpan={4} />
                    ) : (
                      <>
                        <td className={`text-right py-2.5 px-5 ${row.isTotal ? 'font-bold text-white' : 'text-gray-300'}`}>
                          {row.currentPeriod !== 0 ? formatCurrency(row.currentPeriod) : '—'}
                        </td>
                        <td className="text-right py-2.5 px-5 text-gray-500">
                          {row.priorPeriod !== 0 ? formatCurrency(row.priorPeriod) : '—'}
                        </td>
                        <td className={`text-right py-2.5 px-5 text-xs font-medium ${row.change >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                          {row.currentPeriod !== 0 ? `${row.change >= 0 ? '+' : ''}${formatCurrency(row.change)}` : '—'}
                        </td>
                        <td className="text-right py-2.5 px-5">
                          {row.currentPeriod !== 0 && row.changePercent !== 0 ? (
                            <VarianceBadge value={row.changePercent} size="sm" />
                          ) : row.currentPeriod !== 0 ? '—' : ''}
                        </td>
                      </>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
