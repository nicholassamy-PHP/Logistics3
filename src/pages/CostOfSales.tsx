import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  PieChart, Pie, Cell, ResponsiveContainer, RadarChart, PolarGrid,
  PolarAngleAxis, PolarRadiusAxis, Radar,
} from 'recharts';
import { Card } from '../components/shared/Card';
import { VarianceBadge } from '../components/shared/VarianceBadge';
import { costOfSalesItems, revenueStreams } from '../data/neovationData';
import { formatCurrency } from '../utils/formatters';

const totalCOGS = costOfSalesItems.reduce((s, c) => s + c.amount, 0);
const totalBudgetCOGS = costOfSalesItems.reduce((s, c) => s + c.budget, 0);
const totalRevenue = revenueStreams.reduce((s, r) => s + r.actual, 0);
const grossProfit = totalRevenue - totalCOGS;
const grossMargin = (grossProfit / totalRevenue) * 100;

const comparisonData = costOfSalesItems.map(item => ({
  name: item.name,
  actual: item.amount,
  budget: item.budget,
  variance: item.amount - item.budget,
}));

const radarData = costOfSalesItems.map(item => ({
  category: item.name.length > 12 ? item.name.slice(0, 12) + '…' : item.name,
  actual: item.percentOfRevenue,
  budget: item.budgetPercent,
}));

export function CostOfSales() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-white">Cost of Sales</h2>
          <p className="text-sm text-gray-500">COGS composition & margins</p>
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-5">
          <p className="text-xs text-gray-500">Total COGS (YTD)</p>
          <p className="text-2xl font-bold text-white mt-1">{formatCurrency(totalCOGS, true)}</p>
          <VarianceBadge value={((totalCOGS - totalBudgetCOGS) / totalBudgetCOGS) * 100} inverted size="sm" />
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-5">
          <p className="text-xs text-gray-500">COGS Budget</p>
          <p className="text-2xl font-bold text-white mt-1">{formatCurrency(totalBudgetCOGS, true)}</p>
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-5">
          <p className="text-xs text-gray-500">Gross Profit</p>
          <p className="text-2xl font-bold text-emerald-400 mt-1">{formatCurrency(grossProfit, true)}</p>
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-5">
          <p className="text-xs text-gray-500">Gross Margin</p>
          <p className="text-2xl font-bold text-blue-400 mt-1">{grossMargin.toFixed(1)}%</p>
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-5">
          <p className="text-xs text-gray-500">COGS as % of Revenue</p>
          <p className="text-2xl font-bold text-amber-400 mt-1">{((totalCOGS / totalRevenue) * 100).toFixed(1)}%</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card title="COGS: Actual vs Budget" subtitle="Variance by cost category" className="lg:col-span-2">
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={comparisonData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2a3654" />
              <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={{ stroke: '#2a3654' }} angle={-15} />
              <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={{ stroke: '#2a3654' }} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}K`} />
              <Tooltip
                contentStyle={{ background: '#1a2235', border: '1px solid #2a3654', borderRadius: 8 }}
                formatter={(value: any) => formatCurrency(value)}
              />
              <Legend wrapperStyle={{ fontSize: 11, color: '#94a3b8' }} />
              <Bar dataKey="actual" fill="#3b82f6" name="Actual" radius={[4, 4, 0, 0]} />
              <Bar dataKey="budget" fill="#374151" name="Budget" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card title="COGS Composition" subtitle="Breakdown by cost type">
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={costOfSalesItems.map(c => ({ name: c.name, value: c.amount, color: c.color }))}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={90}
                paddingAngle={3}
                dataKey="value"
              >
                {costOfSalesItems.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ background: '#1a2235', border: '1px solid #2a3654', borderRadius: 8 }}
                formatter={(value: any) => formatCurrency(value)}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1.5 mt-2">
            {costOfSalesItems.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-xs px-2 py-1">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: item.color }} />
                  <span className="text-gray-300">{item.name}</span>
                </div>
                <span className="text-gray-400">{item.percentOfRevenue}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Radar + Margin Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Cost Structure Radar" subtitle="Actual vs Budget % of revenue">
          <ResponsiveContainer width="100%" height={320}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#2a3654" />
              <PolarAngleAxis dataKey="category" tick={{ fill: '#94a3b8', fontSize: 10 }} />
              <PolarRadiusAxis tick={{ fill: '#64748b', fontSize: 10 }} />
              <Radar name="Actual %" dataKey="actual" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.2} />
              <Radar name="Budget %" dataKey="budget" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.1} />
              <Legend wrapperStyle={{ fontSize: 11, color: '#94a3b8' }} />
              <Tooltip
                contentStyle={{ background: '#1a2235', border: '1px solid #2a3654', borderRadius: 8 }}
                formatter={(value: any) => `${value}%`}
              />
            </RadarChart>
          </ResponsiveContainer>
        </Card>

        <Card title="Gross Margin Waterfall" subtitle="Revenue to Gross Profit decomposition">
          <div className="space-y-4">
            {/* Revenue bar */}
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-gray-400">Total Revenue</span>
                <span className="text-gray-200">{formatCurrency(totalRevenue, true)}</span>
              </div>
              <div className="w-full bg-[#0a0e1a] rounded-full h-4">
                <div className="h-4 rounded-full bg-blue-500" style={{ width: '100%' }} />
              </div>
            </div>

            {/* COGS items */}
            {costOfSalesItems.map((item) => (
              <div key={item.name}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-gray-400">(-) {item.name}</span>
                  <span className="text-red-400">{formatCurrency(item.amount, true)} ({item.percentOfRevenue}%)</span>
                </div>
                <div className="w-full bg-[#0a0e1a] rounded-full h-3">
                  <div className="h-3 rounded-full" style={{ width: `${item.percentOfRevenue * 2.5}%`, background: item.color, opacity: 0.6 }} />
                </div>
              </div>
            ))}

            {/* Gross Profit */}
            <div className="pt-2 border-t border-[#2a3654]">
              <div className="flex justify-between text-xs mb-1">
                <span className="text-gray-200 font-semibold">= Gross Profit</span>
                <span className="text-emerald-400 font-semibold">{formatCurrency(grossProfit, true)} ({grossMargin.toFixed(1)}%)</span>
              </div>
              <div className="w-full bg-[#0a0e1a] rounded-full h-4">
                <div className="h-4 rounded-full bg-emerald-500" style={{ width: `${grossMargin}%` }} />
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Detail Table */}
      <Card title="Cost of Sales Detail" subtitle="Line item analysis with % of revenue">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs text-gray-500 border-b border-[#2a3654]">
                <th scope="col" className="text-left pb-3 font-medium">Cost Item</th>
                <th scope="col" className="text-right pb-3 font-medium">YTD Actual</th>
                <th scope="col" className="text-right pb-3 font-medium">% of Revenue</th>
                <th scope="col" className="text-right pb-3 font-medium">YTD Budget</th>
                <th scope="col" className="text-right pb-3 font-medium">Budget %</th>
                <th scope="col" className="text-right pb-3 font-medium">$ Variance</th>
                <th scope="col" className="text-right pb-3 font-medium">% Variance</th>
              </tr>
            </thead>
            <tbody>
              {costOfSalesItems.map((item) => {
                const variance = item.amount - item.budget;
                const variancePct = (variance / item.budget) * 100;
                return (
                  <tr key={item.name} className="border-b border-[#2a3654]/30 hover:bg-[#1f2a42]">
                    <td className="py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ background: item.color }} />
                        <span className="text-gray-200">{item.name}</span>
                      </div>
                    </td>
                    <td className="text-right text-gray-200 font-medium">{formatCurrency(item.amount)}</td>
                    <td className="text-right text-gray-400">{item.percentOfRevenue}%</td>
                    <td className="text-right text-gray-400">{formatCurrency(item.budget)}</td>
                    <td className="text-right text-gray-400">{item.budgetPercent}%</td>
                    <td className={`text-right font-medium ${variance <= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                      {formatCurrency(variance)}
                    </td>
                    <td className="text-right">
                      <VarianceBadge value={variancePct} inverted size="sm" />
                    </td>
                  </tr>
                );
              })}
              <tr className="font-bold">
                <td className="py-3 text-white">Total COGS</td>
                <td className="text-right text-white">{formatCurrency(totalCOGS)}</td>
                <td className="text-right text-gray-300">{((totalCOGS / totalRevenue) * 100).toFixed(1)}%</td>
                <td className="text-right text-gray-300">{formatCurrency(totalBudgetCOGS)}</td>
                <td className="text-right text-gray-300">{((totalBudgetCOGS / revenueStreams.reduce((s, r) => s + r.budget, 0)) * 100).toFixed(1)}%</td>
                <td className={`text-right ${totalCOGS - totalBudgetCOGS <= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                  {formatCurrency(totalCOGS - totalBudgetCOGS)}
                </td>
                <td className="text-right">
                  <VarianceBadge value={((totalCOGS - totalBudgetCOGS) / totalBudgetCOGS) * 100} inverted size="sm" />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
