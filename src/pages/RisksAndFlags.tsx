import { riskFlags } from '../data/neovationData';
import { Card } from '../components/shared/Card';
import { getSeverityColor } from '../utils/formatters';
import {
  AlertTriangle, AlertOctagon, AlertCircle, Info,
  TrendingDown, DollarSign, BarChart2, Shield,
} from 'lucide-react';
import {
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip,
} from 'recharts';

const severityIcons: Record<string, React.ReactNode> = {
  critical: <AlertOctagon size={18} />,
  high: <AlertTriangle size={18} />,
  medium: <AlertCircle size={18} />,
  low: <Info size={18} />,
};

const categoryIcons: Record<string, React.ReactNode> = {
  'Cash Flow': <DollarSign size={14} />,
  'Revenue': <TrendingDown size={14} />,
  'Expenses': <BarChart2 size={14} />,
  'Profitability': <BarChart2 size={14} />,
  'Balance Sheet': <Shield size={14} />,
};

const severityCounts = [
  { name: 'Critical', value: riskFlags.filter(r => r.severity === 'critical').length, color: '#ef4444' },
  { name: 'High', value: riskFlags.filter(r => r.severity === 'high').length, color: '#f97316' },
  { name: 'Medium', value: riskFlags.filter(r => r.severity === 'medium').length, color: '#f59e0b' },
  { name: 'Low', value: riskFlags.filter(r => r.severity === 'low').length, color: '#3b82f6' },
];

const categoryCounts = Array.from(new Set(riskFlags.map(r => r.category))).map(cat => ({
  name: cat,
  value: riskFlags.filter(r => r.category === cat).length,
  color: cat === 'Cash Flow' ? '#3b82f6' : cat === 'Revenue' ? '#10b981' : cat === 'Expenses' ? '#ef4444' : cat === 'Profitability' ? '#f59e0b' : '#8b5cf6',
}));

export function RisksAndFlags() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-white">Risks & Flags</h2>
          <p className="text-sm text-gray-500">Risk alerts & mitigation tracking</p>
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {severityCounts.map((item) => (
          <div key={item.name} className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-5">
            <p className="text-xs text-gray-500">{item.name} Risks</p>
            <p className="text-3xl font-bold mt-1" style={{ color: item.color }}>{item.value}</p>
          </div>
        ))}
      </div>

      {/* Distribution Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card title="Risk by Severity" subtitle="Distribution of risk levels">
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie data={severityCounts} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={4} dataKey="value">
                {severityCounts.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip contentStyle={{ background: '#1a2235', border: '1px solid #2a3654', borderRadius: 8 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex justify-center gap-4 mt-2">
            {severityCounts.map(item => (
              <div key={item.name} className="flex items-center gap-1.5 text-xs text-gray-400">
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: item.color }} />
                {item.name} ({item.value})
              </div>
            ))}
          </div>
        </Card>

        <Card title="Risk by Category" subtitle="Distribution across financial areas">
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie data={categoryCounts} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={4} dataKey="value">
                {categoryCounts.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip contentStyle={{ background: '#1a2235', border: '1px solid #2a3654', borderRadius: 8 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex justify-center gap-4 mt-2">
            {categoryCounts.map(item => (
              <div key={item.name} className="flex items-center gap-1.5 text-xs text-gray-400">
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: item.color }} />
                {item.name} ({item.value})
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Risk Cards */}
      <div className="space-y-4">
        {['critical', 'high', 'medium', 'low'].map((severity) => {
          const risks = riskFlags.filter(r => r.severity === severity);
          if (risks.length === 0) return null;

          return (
            <div key={severity}>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-3 flex items-center gap-2">
                {severityIcons[severity]}
                {severity} Severity ({risks.length})
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {risks.map((risk) => (
                  <div
                    key={risk.id}
                    className={`rounded-xl border p-5 ${getSeverityColor(risk.severity)}`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase ${getSeverityColor(risk.severity)}`}>
                          {risk.severity}
                        </span>
                        <span className="flex items-center gap-1 text-xs text-gray-400">
                          {categoryIcons[risk.category]} {risk.category}
                        </span>
                      </div>
                      {risk.metric && (
                        <span className="text-xs text-gray-500">
                          {risk.metric} {risk.threshold ? `/ ${risk.threshold}` : ''}
                        </span>
                      )}
                    </div>
                    <h4 className="text-sm font-semibold text-white mb-2">{risk.title}</h4>
                    <p className="text-xs text-gray-400 mb-3 leading-relaxed">{risk.description}</p>
                    <div className="space-y-2">
                      <div className="bg-black/20 rounded-lg p-2.5">
                        <p className="text-[10px] font-semibold uppercase text-gray-500 mb-1">Impact</p>
                        <p className="text-xs text-gray-300">{risk.impact}</p>
                      </div>
                      <div className="bg-black/20 rounded-lg p-2.5">
                        <p className="text-[10px] font-semibold uppercase text-gray-500 mb-1">Recommendation</p>
                        <p className="text-xs text-gray-300">{risk.recommendation}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
