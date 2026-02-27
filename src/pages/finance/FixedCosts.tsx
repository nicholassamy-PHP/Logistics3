import { Card } from '../../components/shared/Card';
import { fixedCosts } from '../../data/logisticsData';
import { DollarSign, Calendar, Building2, RefreshCw } from 'lucide-react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';

const categoryColors: Record<string, string> = {
  'lease': '#3b82f6',
  'insurance': '#ef4444',
  'permits': '#10b981',
  'software': '#8b5cf6',
  'office': '#f59e0b',
  'salaries': '#ec4899',
  'utilities': '#06b6d4',
  'maintenance-contract': '#f97316',
  'other': '#64748b',
};

const categoryLabels: Record<string, string> = {
  'lease': 'Leases', 'insurance': 'Insurance', 'permits': 'Permits', 'software': 'Software',
  'office': 'Office', 'salaries': 'Salaries', 'utilities': 'Utilities', 'maintenance-contract': 'Maint. Contract', 'other': 'Other',
};

const totalMonthly = fixedCosts.reduce((s, c) => s + c.monthlyEquivalent, 0);
const totalAnnual = totalMonthly * 12;

const byCategory = Object.entries(categoryColors).map(([cat, color]) => {
  const total = fixedCosts.filter(c => c.category === cat).reduce((s, c) => s + c.monthlyEquivalent, 0);
  return { name: categoryLabels[cat] || cat, value: total, color };
}).filter(c => c.value > 0);

export function FixedCosts() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-white">Fixed Costs Management</h2>
        <p className="text-sm text-gray-500">Recurring operational costs, leases, contracts, and overhead</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-red-500/10"><DollarSign size={18} className="text-red-400" /></div>
            <div><p className="text-xl font-bold text-white">${(totalMonthly / 1000).toFixed(1)}K</p><p className="text-[10px] text-gray-400">Monthly Fixed</p></div>
          </div>
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-blue-500/10"><Calendar size={18} className="text-blue-400" /></div>
            <div><p className="text-xl font-bold text-white">${(totalAnnual / 1000000).toFixed(2)}M</p><p className="text-[10px] text-gray-400">Annual Fixed</p></div>
          </div>
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-emerald-500/10"><Building2 size={18} className="text-emerald-400" /></div>
            <div><p className="text-xl font-bold text-white">{fixedCosts.length}</p><p className="text-[10px] text-gray-400">Cost Items</p></div>
          </div>
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-amber-500/10"><RefreshCw size={18} className="text-amber-400" /></div>
            <div><p className="text-xl font-bold text-white">{fixedCosts.filter(c => c.autoRenew).length}</p><p className="text-[10px] text-gray-400">Auto-Renew</p></div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card title="Fixed Costs by Category">
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={byCategory} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                  {byCategory.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Tooltip contentStyle={{ background: '#1a2235', border: '1px solid #2a3654', borderRadius: 8 }} formatter={(v) => [`$${v}/mo`]} labelStyle={{ color: '#f1f5f9' }} itemStyle={{ color: '#94a3b8' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap gap-3 mt-2 justify-center">
            {byCategory.map(c => (
              <div key={c.name} className="flex items-center gap-1.5 text-[11px]">
                <div className="w-2 h-2 rounded-full" style={{ background: c.color }} />
                <span className="text-gray-400">{c.name}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Category Breakdown">
          <div className="space-y-3">
            {byCategory.sort((a, b) => b.value - a.value).map(cat => {
              const pct = totalMonthly > 0 ? (cat.value / totalMonthly * 100) : 0;
              return (
                <div key={cat.name}>
                  <div className="flex items-center justify-between text-[12px] mb-1">
                    <span className="text-gray-300">{cat.name}</span>
                    <div className="flex items-center gap-3">
                      <span className="text-gray-500">{pct.toFixed(0)}%</span>
                      <span className="text-white font-medium">${cat.value.toLocaleString()}/mo</span>
                    </div>
                  </div>
                  <div className="bg-[#0a0e1a] rounded-full h-2">
                    <div className="h-2 rounded-full" style={{ width: `${pct}%`, background: cat.color }} />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      <Card title="Fixed Cost Register" noPadding>
        <div className="overflow-x-auto">
          <table className="w-full text-[12px]">
            <thead>
              <tr className="border-b border-[#2a3654] text-gray-500 uppercase text-[10px]">
                <th scope="col" className="text-left py-2.5 px-4">Item</th>
                <th scope="col" className="text-left py-2.5 px-3">Category</th>
                <th scope="col" className="text-left py-2.5 px-3">Vendor</th>
                <th scope="col" className="text-right py-2.5 px-3">Amount</th>
                <th scope="col" className="text-center py-2.5 px-3">Frequency</th>
                <th scope="col" className="text-right py-2.5 px-3">Monthly Eq.</th>
                <th scope="col" className="text-center py-2.5 px-3">Auto-Renew</th>
                <th scope="col" className="text-left py-2.5 px-3">Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2a3654]">
              {fixedCosts.map(cost => (
                <tr key={cost.id} className="hover:bg-[#1f2a42]">
                  <td className="py-2.5 px-4 text-white font-medium">{cost.name}</td>
                  <td className="py-2.5 px-3">
                    <span className="capitalize" style={{ color: categoryColors[cost.category] }}>{categoryLabels[cost.category]}</span>
                  </td>
                  <td className="py-2.5 px-3 text-gray-400">{cost.vendor || '—'}</td>
                  <td className="py-2.5 px-3 text-right text-white">${cost.amount.toLocaleString()}</td>
                  <td className="py-2.5 px-3 text-center text-gray-400 capitalize">{cost.frequency}</td>
                  <td className="py-2.5 px-3 text-right text-emerald-400 font-medium">${cost.monthlyEquivalent.toLocaleString()}</td>
                  <td className="py-2.5 px-3 text-center">{cost.autoRenew ? <span className="text-emerald-400">✓</span> : <span className="text-gray-500">—</span>}</td>
                  <td className="py-2.5 px-3 text-gray-500 text-[11px] max-w-[150px] truncate">{cost.notes || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
