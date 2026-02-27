import { useState } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line, ComposedChart,
} from 'recharts';
import { Card } from '../components/shared/Card';
import { VarianceBadge } from '../components/shared/VarianceBadge';
import { revenueStreams } from '../data/neovationData';
import { formatCurrency, formatPercent } from '../utils/formatters';

const totalRevenue = revenueStreams.reduce((s, r) => s + r.actual, 0);
const totalBudget = revenueStreams.reduce((s, r) => s + r.budget, 0);

const monthlyComparison = revenueStreams[0].monthly.map((_, i) => {
  const result: Record<string, number | string> = { month: revenueStreams[0].monthly[i].month };
  let totalActual = 0;
  let totalBdgt = 0;
  revenueStreams.forEach(stream => {
    result[stream.name] = stream.monthly[i].actual;
    totalActual += stream.monthly[i].actual;
    totalBdgt += stream.monthly[i].budget;
  });
  result.totalActual = totalActual;
  result.totalBudget = totalBdgt;
  result.variance = ((totalActual - totalBdgt) / totalBdgt) * 100;
  return result;
});

const pieData = revenueStreams.map(r => ({
  name: r.name,
  value: r.actual,
  color: r.color,
  percent: ((r.actual / totalRevenue) * 100).toFixed(1),
}));

const growthData = revenueStreams[0].monthly.map((_, i) => {
  if (i === 0) return { month: revenueStreams[0].monthly[0].month, growth: 0 };
  const curr = revenueStreams.reduce((s, r) => s + r.monthly[i].actual, 0);
  const prev = revenueStreams.reduce((s, r) => s + r.monthly[i - 1].actual, 0);
  return { month: revenueStreams[0].monthly[i].month, growth: ((curr - prev) / prev) * 100 };
});

export function RevenueAnalysis() {
  const [selectedStream, setSelectedStream] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-white">Revenue Analysis</h2>
          <p className="text-sm text-gray-500">Stream breakdown, variance & trends</p>
        </div>
      </div>

      {/* Summary Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-5">
          <p className="text-xs text-gray-500">Total Revenue (YTD)</p>
          <p className="text-2xl font-bold text-white mt-1">{formatCurrency(totalRevenue, true)}</p>
          <VarianceBadge value={((totalRevenue - totalBudget) / totalBudget) * 100} size="sm" />
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-5">
          <p className="text-xs text-gray-500">Budget (YTD)</p>
          <p className="text-2xl font-bold text-white mt-1">{formatCurrency(totalBudget, true)}</p>
          <span className="text-xs text-gray-500">Planned target</span>
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-5">
          <p className="text-xs text-gray-500">Favourable Variance</p>
          <p className="text-2xl font-bold text-emerald-400 mt-1">{formatCurrency(totalRevenue - totalBudget, true)}</p>
          <span className="text-xs text-emerald-400/70">{formatPercent(((totalRevenue - totalBudget) / totalBudget) * 100)} above plan</span>
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-5">
          <p className="text-xs text-gray-500">Revenue Streams</p>
          <p className="text-2xl font-bold text-white mt-1">{revenueStreams.length}</p>
          <span className="text-xs text-gray-500">{revenueStreams.filter(r => r.variancePercent > 0).length} above budget</span>
        </div>
      </div>

      {/* Stacked Bar + Pie */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card title="Monthly Revenue by Stream" subtitle="Stacked breakdown with budget overlay" className="lg:col-span-2">
          <ResponsiveContainer width="100%" height={380}>
            <ComposedChart data={monthlyComparison}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2a3654" />
              <XAxis dataKey="month" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={{ stroke: '#2a3654' }} />
              <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={{ stroke: '#2a3654' }} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}K`} />
              <Tooltip
                contentStyle={{ background: '#1a2235', border: '1px solid #2a3654', borderRadius: 8 }}
                labelStyle={{ color: '#f1f5f9' }}
                formatter={(value: any) => formatCurrency(value)}
              />
              <Legend wrapperStyle={{ fontSize: 11, color: '#94a3b8' }} />
              {revenueStreams.map((stream) => (
                <Bar key={stream.name} dataKey={stream.name} stackId="a" fill={stream.color} radius={[0, 0, 0, 0]} />
              ))}
              <Line type="monotone" dataKey="totalBudget" stroke="#ffffff" strokeWidth={2} strokeDasharray="5 5" dot={false} name="Total Budget" />
            </ComposedChart>
          </ResponsiveContainer>
        </Card>

        <Card title="Revenue Mix" subtitle="% composition by stream">
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={90}
                paddingAngle={3}
                dataKey="value"
                onClick={(data) => setSelectedStream(data.name)}
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} stroke="none" className="cursor-pointer" />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ background: '#1a2235', border: '1px solid #2a3654', borderRadius: 8 }}
                formatter={(value: any) => formatCurrency(value)}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-2">
            {pieData.map((item) => (
              <div
                key={item.name}
                className={`flex items-center justify-between text-xs cursor-pointer px-2 py-1 rounded ${selectedStream === item.name ? 'bg-blue-500/10' : 'hover:bg-[#1f2a42]'}`}
                onClick={() => setSelectedStream(selectedStream === item.name ? null : item.name)}
              >
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: item.color }} />
                  <span className="text-gray-300">{item.name}</span>
                </div>
                <span className="text-gray-400">{item.percent}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Revenue Stream Details Table */}
      <Card title="Revenue Stream Variance Analysis" subtitle="Actual vs Budget with % variance">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs text-gray-500 border-b border-[#2a3654]">
                <th scope="col" className="text-left pb-3 font-medium">Revenue Stream</th>
                <th scope="col" className="text-right pb-3 font-medium">YTD Actual</th>
                <th scope="col" className="text-right pb-3 font-medium">YTD Budget</th>
                <th scope="col" className="text-right pb-3 font-medium">$ Variance</th>
                <th scope="col" className="text-right pb-3 font-medium">% Variance</th>
                <th scope="col" className="text-right pb-3 font-medium">% of Revenue</th>
              </tr>
            </thead>
            <tbody>
              {revenueStreams.map((stream) => (
                <tr
                  key={stream.name}
                  className={`border-b border-[#2a3654]/30 hover:bg-[#1f2a42] cursor-pointer ${selectedStream === stream.name ? 'bg-blue-500/5' : ''}`}
                  onClick={() => setSelectedStream(selectedStream === stream.name ? null : stream.name)}
                >
                  <td className="py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ background: stream.color }} />
                      <span className="text-gray-200">{stream.name}</span>
                    </div>
                  </td>
                  <td className="text-right text-gray-200 font-medium">{formatCurrency(stream.actual)}</td>
                  <td className="text-right text-gray-400">{formatCurrency(stream.budget)}</td>
                  <td className={`text-right font-medium ${stream.variance >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                    {formatCurrency(stream.variance)}
                  </td>
                  <td className="text-right">
                    <VarianceBadge value={stream.variancePercent} size="sm" />
                  </td>
                  <td className="text-right text-gray-400">{((stream.actual / totalRevenue) * 100).toFixed(1)}%</td>
                </tr>
              ))}
              <tr className="font-bold">
                <td className="py-3 text-white">Total Revenue</td>
                <td className="text-right text-white">{formatCurrency(totalRevenue)}</td>
                <td className="text-right text-gray-300">{formatCurrency(totalBudget)}</td>
                <td className="text-right text-emerald-400">{formatCurrency(totalRevenue - totalBudget)}</td>
                <td className="text-right">
                  <VarianceBadge value={((totalRevenue - totalBudget) / totalBudget) * 100} size="sm" />
                </td>
                <td className="text-right text-gray-300">100%</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>

      {/* Monthly Growth Rate + Individual Stream Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Month-over-Month Growth Rate" subtitle="Revenue growth trajectory">
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={growthData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2a3654" />
              <XAxis dataKey="month" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={{ stroke: '#2a3654' }} />
              <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={{ stroke: '#2a3654' }} tickFormatter={(v) => `${v.toFixed(0)}%`} />
              <Tooltip
                contentStyle={{ background: '#1a2235', border: '1px solid #2a3654', borderRadius: 8 }}
                formatter={(value: any) => `${value.toFixed(1)}%`}
              />
              <Bar dataKey="growth" name="MoM Growth" radius={[4, 4, 0, 0]}>
                {growthData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.growth >= 0 ? '#10b981' : '#ef4444'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card
          title={selectedStream ? `${selectedStream} — Monthly Detail` : 'Select a Revenue Stream'}
          subtitle={selectedStream ? 'Actual vs Budget by month' : 'Click on a stream in the table or pie chart'}
        >
          {selectedStream ? (
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={revenueStreams.find(r => r.name === selectedStream)?.monthly || []}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a3654" />
                <XAxis dataKey="month" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={{ stroke: '#2a3654' }} />
                <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={{ stroke: '#2a3654' }} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}K`} />
                <Tooltip
                  contentStyle={{ background: '#1a2235', border: '1px solid #2a3654', borderRadius: 8 }}
                  formatter={(value: any) => formatCurrency(value)}
                />
                <Legend wrapperStyle={{ fontSize: 11, color: '#94a3b8' }} />
                <Line type="monotone" dataKey="actual" stroke={revenueStreams.find(r => r.name === selectedStream)?.color} strokeWidth={2} name="Actual" />
                <Line type="monotone" dataKey="budget" stroke="#64748b" strokeDasharray="5 5" strokeWidth={2} name="Budget" />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-[280px] text-gray-500 text-sm">
              Click a revenue stream to see monthly detail
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
