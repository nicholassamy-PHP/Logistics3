import { useState } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  Line, ResponsiveContainer, ComposedChart, Area,
  ReferenceLine,
} from 'recharts';
import { Card } from '../components/shared/Card';
import { cashFlowWeeks } from '../data/neovationData';
import { formatCurrency } from '../utils/formatters';
import { AlertTriangle, TrendingUp, Banknote, Shield } from 'lucide-react';

const minBalance = Math.min(...cashFlowWeeks.map(w => w.closingBalance));
const totalInflows = cashFlowWeeks.reduce((s, w) => s + w.cashInflows, 0);
const totalOutflows = cashFlowWeeks.reduce((s, w) => s + w.cashOutflows, 0);
const pitfallWeeks = cashFlowWeeks.filter(w => w.isPitfall);
const financingWeeks = cashFlowWeeks.filter(w => w.financingOpportunity);
const MINIMUM_THRESHOLD = 820000;

export function CashFlowTracker() {
  const [selectedWeek, setSelectedWeek] = useState<number | null>(null);
  const selected = selectedWeek !== null ? cashFlowWeeks.find(w => w.week === selectedWeek) : null;

  const balanceData = cashFlowWeeks.map(w => ({
    week: w.weekLabel,
    closingBalance: w.closingBalance,
    threshold: MINIMUM_THRESHOLD,
    isPitfall: w.isPitfall,
    isFinancing: w.financingOpportunity,
  }));

  const flowData = cashFlowWeeks.map(w => ({
    week: w.weekLabel,
    inflows: w.cashInflows,
    outflows: -w.cashOutflows,
    netFlow: w.netCashFlow,
  }));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-white">13-Week Cash Flow Forecast</h2>
          <p className="text-sm text-gray-500">Rolling weekly projection with risk & financing indicators</p>
        </div>
        <div className="flex gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-red-500/10 text-red-400 text-xs rounded-full border border-red-500/20">
            <AlertTriangle size={12} />
            {pitfallWeeks.length} Pitfall{pitfallWeeks.length !== 1 ? 's' : ''}
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 text-emerald-400 text-xs rounded-full border border-emerald-500/20">
            <TrendingUp size={12} />
            {financingWeeks.length} Financing Opportunities
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-5">
          <div className="flex items-center gap-2 mb-2">
            <Banknote size={16} className="text-blue-400" />
            <p className="text-xs text-gray-500">Opening Balance</p>
          </div>
          <p className="text-2xl font-bold text-white">{formatCurrency(cashFlowWeeks[0].openingBalance, true)}</p>
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-5">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp size={16} className="text-emerald-400" />
            <p className="text-xs text-gray-500">Projected Ending</p>
          </div>
          <p className="text-2xl font-bold text-white">{formatCurrency(cashFlowWeeks[12].closingBalance, true)}</p>
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-5">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle size={16} className="text-amber-400" />
            <p className="text-xs text-gray-500">Minimum Balance</p>
          </div>
          <p className={`text-2xl font-bold ${minBalance < MINIMUM_THRESHOLD ? 'text-red-400' : 'text-amber-400'}`}>
            {formatCurrency(minBalance, true)}
          </p>
          <p className="text-xs text-gray-500 mt-1">Threshold: {formatCurrency(MINIMUM_THRESHOLD, true)}</p>
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-5">
          <div className="flex items-center gap-2 mb-2">
            <Shield size={16} className="text-purple-400" />
            <p className="text-xs text-gray-500">Net Cash Flow (13wk)</p>
          </div>
          <p className={`text-2xl font-bold ${totalInflows - totalOutflows >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
            {formatCurrency(totalInflows - totalOutflows, true)}
          </p>
        </div>
      </div>

      {/* Cash Balance Trend */}
      <Card title="Cash Balance Trajectory" subtitle="Weekly closing balance with minimum threshold line">
        <ResponsiveContainer width="100%" height={320}>
          <ComposedChart data={balanceData}>
            <defs>
              <linearGradient id="balanceGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#2a3654" />
            <XAxis dataKey="week" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={{ stroke: '#2a3654' }} />
            <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={{ stroke: '#2a3654' }} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}K`} domain={['dataMin - 20000', 'dataMax + 20000']} />
            <Tooltip
              contentStyle={{ background: '#1a2235', border: '1px solid #2a3654', borderRadius: 8 }}
              formatter={(value: any, name: any) => [formatCurrency(value), name === 'threshold' ? 'Min. Threshold' : 'Closing Balance']}
            />
            <ReferenceLine y={MINIMUM_THRESHOLD} stroke="#ef4444" strokeDasharray="8 4" label={{ value: 'Min. Threshold', fill: '#ef4444', fontSize: 11, position: 'right' }} />
            <Area type="monotone" dataKey="closingBalance" stroke="#3b82f6" fill="url(#balanceGrad)" strokeWidth={2} name="Closing Balance" />
            {/* Mark pitfall weeks */}
            <Line type="monotone" dataKey="closingBalance" stroke="none" dot={(props: any) => {
              const week = cashFlowWeeks[props.index];
              if (!week) return <circle key={props.index} cx={0} cy={0} r={0} fill="none" />;
              const color = week.isPitfall ? '#ef4444' : week.financingOpportunity ? '#10b981' : '#3b82f6';
              return (
                <circle
                  key={props.index}
                  cx={props.cx}
                  cy={props.cy}
                  r={week.isPitfall || week.financingOpportunity ? 6 : 4}
                  fill={color}
                  stroke={week.isPitfall || week.financingOpportunity ? '#0a0e1a' : 'none'}
                  strokeWidth={2}
                  className="cursor-pointer"
                  onClick={() => setSelectedWeek(week.week)}
                />
              );
            }} />
          </ComposedChart>
        </ResponsiveContainer>
        <div className="flex gap-6 mt-3 text-xs text-gray-500">
          <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-red-500" /> Pitfall Week</span>
          <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-emerald-500" /> Financing Opportunity</span>
          <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-blue-500" /> Normal</span>
        </div>
      </Card>

      {/* Inflows vs Outflows */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Weekly Cash Inflows vs Outflows" subtitle="Net cash flow visualization">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={flowData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2a3654" />
              <XAxis dataKey="week" tick={{ fill: '#94a3b8', fontSize: 12 }} />
              <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} tickFormatter={(v) => `$${(Math.abs(v) / 1000).toFixed(0)}K`} />
              <Tooltip
                contentStyle={{ background: '#1a2235', border: '1px solid #2a3654', borderRadius: 8 }}
                formatter={(value: any) => formatCurrency(Math.abs(value))}
              />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Bar dataKey="inflows" fill="#10b981" name="Inflows" radius={[4, 4, 0, 0]} />
              <Bar dataKey="outflows" fill="#ef4444" name="Outflows" radius={[0, 0, 4, 4]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card
          title={selected ? `Week ${selected.week} Detail` : 'Select a Week'}
          subtitle={selected ? `${selected.startDate} — ${selected.endDate}` : 'Click a dot on the chart above'}
        >
          {selected ? (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-[#0a0e1a] rounded-lg p-3">
                  <p className="text-xs text-gray-500">Opening</p>
                  <p className="text-lg font-bold text-white">{formatCurrency(selected.openingBalance, true)}</p>
                </div>
                <div className="bg-[#0a0e1a] rounded-lg p-3">
                  <p className="text-xs text-gray-500">Closing</p>
                  <p className="text-lg font-bold text-white">{formatCurrency(selected.closingBalance, true)}</p>
                </div>
              </div>

              {/* Inflow breakdown */}
              <div>
                <p className="text-xs text-emerald-400 font-semibold mb-2">Inflows: {formatCurrency(selected.cashInflows, true)}</p>
                {Object.entries(selected.inflowBreakdown).map(([key, val]) => (
                  <div key={key} className="flex justify-between text-xs py-1">
                    <span className="text-gray-400 capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                    <span className="text-gray-300">{formatCurrency(val, true)}</span>
                  </div>
                ))}
              </div>

              {/* Outflow breakdown */}
              <div>
                <p className="text-xs text-red-400 font-semibold mb-2">Outflows: {formatCurrency(selected.cashOutflows, true)}</p>
                {Object.entries(selected.outflowBreakdown).map(([key, val]) => (
                  <div key={key} className="flex justify-between text-xs py-1">
                    <span className="text-gray-400 capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                    <span className="text-gray-300">{formatCurrency(val, true)}</span>
                  </div>
                ))}
              </div>

              {/* Status */}
              <div className="flex gap-2">
                {selected.isPitfall && (
                  <span className="px-3 py-1 bg-red-500/15 text-red-400 text-xs rounded-full border border-red-500/30 flex items-center gap-1">
                    <AlertTriangle size={10} /> Cash Pitfall
                  </span>
                )}
                {selected.financingOpportunity && (
                  <span className="px-3 py-1 bg-emerald-500/15 text-emerald-400 text-xs rounded-full border border-emerald-500/30 flex items-center gap-1">
                    <TrendingUp size={10} /> Financing Opportunity
                  </span>
                )}
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center h-[280px] text-gray-500 text-sm">
              Click a week on the chart to view breakdown
            </div>
          )}
        </Card>
      </div>

      {/* 13-Week Table */}
      <Card title="13-Week Cash Flow Schedule" subtitle="Complete weekly projection" noPadding>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="text-gray-500 border-b border-[#2a3654] bg-[#111827]/50">
                <th scope="col" className="text-left py-3 px-4 font-medium sticky left-0 bg-[#111827]">Week</th>
                <th scope="col" className="text-right py-3 px-4 font-medium">Opening</th>
                <th scope="col" className="text-right py-3 px-4 font-medium">Inflows</th>
                <th scope="col" className="text-right py-3 px-4 font-medium">Outflows</th>
                <th scope="col" className="text-right py-3 px-4 font-medium">Net Flow</th>
                <th scope="col" className="text-right py-3 px-4 font-medium">Closing</th>
                <th scope="col" className="text-center py-3 px-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {cashFlowWeeks.map((week) => (
                <tr
                  key={week.week}
                  className={`border-b border-[#2a3654]/30 hover:bg-[#1f2a42] cursor-pointer ${
                    week.isPitfall ? 'bg-red-500/5' : week.financingOpportunity ? 'bg-emerald-500/5' : ''
                  } ${selectedWeek === week.week ? 'ring-1 ring-blue-500/50' : ''}`}
                  onClick={() => setSelectedWeek(week.week)}
                >
                  <td className="py-2.5 px-4 text-gray-200 font-medium sticky left-0 bg-[#1a2235]">
                    {week.weekLabel}
                    <span className="text-gray-500 ml-2">{week.startDate}</span>
                  </td>
                  <td className="text-right py-2.5 px-4 text-gray-400">{formatCurrency(week.openingBalance, true)}</td>
                  <td className="text-right py-2.5 px-4 text-emerald-400">{formatCurrency(week.cashInflows, true)}</td>
                  <td className="text-right py-2.5 px-4 text-red-400">{formatCurrency(week.cashOutflows, true)}</td>
                  <td className={`text-right py-2.5 px-4 font-medium ${week.netCashFlow >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                    {week.netCashFlow >= 0 ? '+' : ''}{formatCurrency(week.netCashFlow, true)}
                  </td>
                  <td className={`text-right py-2.5 px-4 font-medium ${week.closingBalance < MINIMUM_THRESHOLD ? 'text-red-400' : 'text-gray-200'}`}>
                    {formatCurrency(week.closingBalance, true)}
                  </td>
                  <td className="text-center py-2.5 px-4">
                    {week.isPitfall && (
                      <span className="px-2 py-0.5 bg-red-500/15 text-red-400 rounded-full text-[10px] border border-red-500/20">PITFALL</span>
                    )}
                    {week.financingOpportunity && (
                      <span className="px-2 py-0.5 bg-emerald-500/15 text-emerald-400 rounded-full text-[10px] border border-emerald-500/20">OPPORTUNITY</span>
                    )}
                    {!week.isPitfall && !week.financingOpportunity && (
                      <span className="px-2 py-0.5 bg-gray-500/15 text-gray-400 rounded-full text-[10px]">STABLE</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
