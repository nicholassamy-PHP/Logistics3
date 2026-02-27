import { useState } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  PieChart, Pie, Cell, ResponsiveContainer, Treemap,
} from 'recharts';
import { Card } from '../components/shared/Card';
import { VarianceBadge } from '../components/shared/VarianceBadge';
import { expenseCategories } from '../data/neovationData';
import { formatCurrency } from '../utils/formatters';

const totalExpenses = expenseCategories.reduce((s, e) => s + e.actual, 0);
const totalBudget = expenseCategories.reduce((s, e) => s + e.budget, 0);
const totalVariance = totalExpenses - totalBudget;

const comparisonData = expenseCategories.map(e => ({
  name: e.name.length > 15 ? e.name.slice(0, 15) + '…' : e.name,
  fullName: e.name,
  actual: e.actual,
  budget: e.budget,
  variance: e.variancePercent,
}));

const pieData = expenseCategories.map(e => ({
  name: e.name,
  value: e.actual,
  color: e.color,
}));

const treemapData = expenseCategories.flatMap(cat =>
  cat.subcategories
    ? cat.subcategories.map(sub => ({
        name: sub.name,
        size: sub.actual,
        color: cat.color,
        parent: cat.name,
      }))
    : [{ name: cat.name, size: cat.actual, color: cat.color, parent: '' }]
);

interface TreemapContentProps {
  x: number;
  y: number;
  width: number;
  height: number;
  name: string;
  color: string;
}

const CustomTreemapContent = ({ x, y, width, height, name, color }: TreemapContentProps) => {
  if (width < 60 || height < 30) return null;
  return (
    <g>
      <rect x={x} y={y} width={width} height={height} fill={color} fillOpacity={0.3} stroke={color} strokeWidth={1} rx={4} />
      <text x={x + width / 2} y={y + height / 2} textAnchor="middle" dominantBaseline="central" fill="#e2e8f0" fontSize={width < 100 ? 9 : 11}>
        {name.length > (width / 7) ? name.slice(0, Math.floor(width / 7)) + '…' : name}
      </text>
    </g>
  );
};

export function ExpenseAnalysis() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const selected = expenseCategories.find(e => e.name === selectedCategory);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-white">Expense Analysis</h2>
          <p className="text-sm text-gray-500">OpEx categories & budget tracking</p>
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-5">
          <p className="text-xs text-gray-500">Total OpEx (YTD)</p>
          <p className="text-2xl font-bold text-white mt-1">{formatCurrency(totalExpenses, true)}</p>
          <VarianceBadge value={(totalVariance / totalBudget) * 100} inverted size="sm" />
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-5">
          <p className="text-xs text-gray-500">Budget (YTD)</p>
          <p className="text-2xl font-bold text-white mt-1">{formatCurrency(totalBudget, true)}</p>
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-5">
          <p className="text-xs text-gray-500">Over Budget</p>
          <p className="text-2xl font-bold text-red-400 mt-1">{formatCurrency(Math.abs(totalVariance), true)}</p>
          <span className="text-xs text-red-400/70">{expenseCategories.filter(e => e.actual > e.budget).length} categories</span>
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-5">
          <p className="text-xs text-gray-500">Under Budget</p>
          <p className="text-2xl font-bold text-emerald-400 mt-1">{formatCurrency(expenseCategories.filter(e => e.actual < e.budget).reduce((s, e) => s + (e.budget - e.actual), 0), true)}</p>
          <span className="text-xs text-emerald-400/70">{expenseCategories.filter(e => e.actual <= e.budget).length} categories</span>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card title="Expense Comparison" subtitle="Actual vs Budget by category" className="lg:col-span-2">
          <ResponsiveContainer width="100%" height={380}>
            <BarChart data={comparisonData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#2a3654" />
              <XAxis type="number" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={{ stroke: '#2a3654' }} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}K`} />
              <YAxis type="category" dataKey="name" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={{ stroke: '#2a3654' }} width={130} />
              <Tooltip
                contentStyle={{ background: '#1a2235', border: '1px solid #2a3654', borderRadius: 8 }}
                labelStyle={{ color: '#f1f5f9' }}
                formatter={(value: any) => formatCurrency(value)}
              />
              <Legend wrapperStyle={{ fontSize: 11, color: '#94a3b8' }} />
              <Bar dataKey="actual" fill="#3b82f6" name="Actual" radius={[0, 4, 4, 0]} barSize={14} />
              <Bar dataKey="budget" fill="#374151" name="Budget" radius={[0, 4, 4, 0]} barSize={14} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card title="Expense Distribution" subtitle="% of total OpEx">
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={90}
                paddingAngle={2}
                dataKey="value"
                onClick={(data) => setSelectedCategory(data.name)}
              >
                {pieData.map((entry, index) => (
                  <Cell key={index} fill={entry.color} className="cursor-pointer" />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ background: '#1a2235', border: '1px solid #2a3654', borderRadius: 8 }}
                formatter={(value: any) => formatCurrency(value)}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1.5 mt-2">
            {pieData.map((item) => (
              <div
                key={item.name}
                className={`flex items-center justify-between text-xs px-2 py-1 rounded cursor-pointer ${selectedCategory === item.name ? 'bg-blue-500/10' : 'hover:bg-[#1f2a42]'}`}
                onClick={() => setSelectedCategory(selectedCategory === item.name ? null : item.name)}
              >
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: item.color }} />
                  <span className="text-gray-300">{item.name}</span>
                </div>
                <span className="text-gray-400">{((item.value / totalExpenses) * 100).toFixed(1)}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Treemap + Subcategory Drill-down */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Expense Treemap" subtitle="Visual representation of spend by subcategory">
          <ResponsiveContainer width="100%" height={300}>
            <Treemap
              data={treemapData}
              dataKey="size"
              nameKey="name"
              content={<CustomTreemapContent x={0} y={0} width={0} height={0} name="" color="" />}
            />
          </ResponsiveContainer>
        </Card>

        <Card
          title={selected ? `${selected.name} — Subcategory Breakdown` : 'Category Detail'}
          subtitle={selected ? 'Actual vs Budget by sub-item' : 'Click an expense category to drill down'}
        >
          {selected?.subcategories ? (
            <div className="space-y-3">
              {selected.subcategories.map((sub) => {
                const subVariance = sub.actual - sub.budget;
                const subVariancePct = (subVariance / sub.budget) * 100;
                return (
                  <div key={sub.name} className="bg-[#0a0e1a] rounded-lg p-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-200">{sub.name}</span>
                      <VarianceBadge value={subVariancePct} inverted size="sm" />
                    </div>
                    <div className="flex justify-between mt-2 text-xs text-gray-500">
                      <span>Actual: {formatCurrency(sub.actual, true)}</span>
                      <span>Budget: {formatCurrency(sub.budget, true)}</span>
                      <span className={subVariance > 0 ? 'text-red-400' : 'text-emerald-400'}>
                        {subVariance > 0 ? '+' : ''}{formatCurrency(subVariance, true)}
                      </span>
                    </div>
                    <div className="w-full bg-[#1a2235] rounded-full h-2 mt-2">
                      <div
                        className="h-2 rounded-full"
                        style={{
                          width: `${Math.min((sub.actual / sub.budget) * 100, 100)}%`,
                          background: sub.actual > sub.budget ? '#ef4444' : '#10b981',
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="flex items-center justify-center h-[300px] text-gray-500 text-sm">
              {selected ? 'No subcategory data available' : 'Click an expense category to see subcategories'}
            </div>
          )}
        </Card>
      </div>

      {/* Detailed Table */}
      <Card title="Expense Variance Detail" subtitle="Complete breakdown with budget comparison">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs text-gray-500 border-b border-[#2a3654]">
                <th scope="col" className="text-left pb-3 font-medium">Category</th>
                <th scope="col" className="text-right pb-3 font-medium">YTD Actual</th>
                <th scope="col" className="text-right pb-3 font-medium">YTD Budget</th>
                <th scope="col" className="text-right pb-3 font-medium">$ Variance</th>
                <th scope="col" className="text-right pb-3 font-medium">% Variance</th>
                <th scope="col" className="text-right pb-3 font-medium">% of Total</th>
                <th scope="col" className="text-center pb-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {expenseCategories.map((cat) => (
                <tr key={cat.name} className="border-b border-[#2a3654]/30 hover:bg-[#1f2a42]">
                  <td className="py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ background: cat.color }} />
                      <span className="text-gray-200">{cat.name}</span>
                    </div>
                  </td>
                  <td className="text-right text-gray-200 font-medium">{formatCurrency(cat.actual)}</td>
                  <td className="text-right text-gray-400">{formatCurrency(cat.budget)}</td>
                  <td className={`text-right font-medium ${cat.variance >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                    {formatCurrency(cat.variance)}
                  </td>
                  <td className="text-right">
                    <VarianceBadge value={cat.variancePercent} inverted size="sm" />
                  </td>
                  <td className="text-right text-gray-400">{((cat.actual / totalExpenses) * 100).toFixed(1)}%</td>
                  <td className="text-center">
                    <span className={`inline-block w-2 h-2 rounded-full ${cat.actual <= cat.budget ? 'bg-emerald-400' : 'bg-red-400'}`} />
                  </td>
                </tr>
              ))}
              <tr className="font-bold">
                <td className="py-3 text-white">Total Operating Expenses</td>
                <td className="text-right text-white">{formatCurrency(totalExpenses)}</td>
                <td className="text-right text-gray-300">{formatCurrency(totalBudget)}</td>
                <td className={`text-right ${totalVariance <= 0 ? 'text-emerald-400' : 'text-red-400'}`}>{formatCurrency(totalVariance)}</td>
                <td className="text-right">
                  <VarianceBadge value={(totalVariance / totalBudget) * 100} inverted size="sm" />
                </td>
                <td className="text-right text-gray-300">100%</td>
                <td></td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
