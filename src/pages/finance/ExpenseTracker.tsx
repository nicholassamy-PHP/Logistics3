import { Card } from '../../components/shared/Card';
import { tripExpenses, logisticsKPIs } from '../../data/logisticsData';
import type { ExpenseCategory } from '../../types/logistics';
import { Receipt, DollarSign, CheckCircle, Clock } from 'lucide-react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';

const categoryConfig: Record<ExpenseCategory, { label: string; color: string }> = {
  'fuel': { label: 'Fuel', color: '#06b6d4' },
  'food': { label: 'Food & Meals', color: '#f59e0b' },
  'lodging': { label: 'Lodging', color: '#8b5cf6' },
  'tolls': { label: 'Tolls', color: '#3b82f6' },
  'parking': { label: 'Parking', color: '#64748b' },
  'maintenance': { label: 'Maintenance', color: '#ef4444' },
  'border-fees': { label: 'Border Fees', color: '#ec4899' },
  'permits': { label: 'Permits', color: '#10b981' },
  'insurance': { label: 'Insurance', color: '#a855f7' },
  'other': { label: 'Other', color: '#475569' },
};

const expensesByCategory = Object.entries(categoryConfig).map(([key, cfg]) => {
  const total = tripExpenses.filter(e => e.category === key).reduce((s, e) => s + e.amountUSD, 0);
  return { name: cfg.label, value: total, color: cfg.color, category: key };
}).filter(e => e.value > 0);

const totalExpenses = tripExpenses.reduce((s, e) => s + e.amountUSD, 0);
const approvedCount = tripExpenses.filter(e => e.approved).length;
const pendingCount = tripExpenses.filter(e => !e.approved).length;

export function ExpenseTracker() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-white">Expense Tracker</h2>
        <p className="text-sm text-gray-500">Track and approve trip expenses, driver costs, and operational spending</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-red-500/10"><DollarSign size={18} className="text-red-400" /></div>
            <div><p className="text-xl font-bold text-white">${(logisticsKPIs.totalExpensesMTD / 1000).toFixed(1)}K</p><p className="text-[10px] text-gray-400">Expenses MTD</p></div>
          </div>
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-blue-500/10"><Receipt size={18} className="text-blue-400" /></div>
            <div><p className="text-xl font-bold text-white">{tripExpenses.length}</p><p className="text-[10px] text-gray-400">Recent Receipts</p></div>
          </div>
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-emerald-500/10"><CheckCircle size={18} className="text-emerald-400" /></div>
            <div><p className="text-xl font-bold text-white">{approvedCount}</p><p className="text-[10px] text-gray-400">Approved</p></div>
          </div>
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-amber-500/10"><Clock size={18} className="text-amber-400" /></div>
            <div><p className="text-xl font-bold text-white">{pendingCount}</p><p className="text-[10px] text-gray-400">Pending Approval</p></div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card title="Expenses by Category">
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={expensesByCategory} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                  {expensesByCategory.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Tooltip contentStyle={{ background: '#1a2235', border: '1px solid #2a3654', borderRadius: 8 }} formatter={(v) => [`$${v}`]} labelStyle={{ color: '#f1f5f9' }} itemStyle={{ color: '#94a3b8' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap gap-3 mt-2 justify-center">
            {expensesByCategory.map(e => (
              <div key={e.name} className="flex items-center gap-1.5 text-[11px]">
                <div className="w-2 h-2 rounded-full" style={{ background: e.color }} />
                <span className="text-gray-400">{e.name}: ${e.value.toFixed(2)}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Category Breakdown">
          <div className="space-y-3">
            {expensesByCategory.sort((a, b) => b.value - a.value).map(cat => {
              const pct = totalExpenses > 0 ? (cat.value / totalExpenses * 100) : 0;
              return (
                <div key={cat.name}>
                  <div className="flex items-center justify-between text-[12px] mb-1">
                    <span className="text-gray-300">{cat.name}</span>
                    <div className="flex items-center gap-3">
                      <span className="text-gray-500">{pct.toFixed(0)}%</span>
                      <span className="text-white font-medium">${cat.value.toFixed(2)}</span>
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

      {/* Expense Detail Table */}
      <Card title="Recent Expenses" noPadding>
        <div className="overflow-x-auto">
          <table className="w-full text-[12px]">
            <thead>
              <tr className="border-b border-[#2a3654] text-gray-500 uppercase text-[10px]">
                <th scope="col" className="text-left py-2.5 px-4">Date</th>
                <th scope="col" className="text-left py-2.5 px-3">Category</th>
                <th scope="col" className="text-left py-2.5 px-3">Description</th>
                <th scope="col" className="text-left py-2.5 px-3">Trip</th>
                <th scope="col" className="text-left py-2.5 px-3">Location</th>
                <th scope="col" className="text-right py-2.5 px-3">Amount</th>
                <th scope="col" className="text-right py-2.5 px-3">USD</th>
                <th scope="col" className="text-center py-2.5 px-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2a3654]">
              {tripExpenses.map(exp => {
                const catCfg = categoryConfig[exp.category];
                return (
                  <tr key={exp.id} className="hover:bg-[#1f2a42]">
                    <td className="py-2.5 px-4 text-gray-300">{new Date(exp.date).toLocaleDateString()}</td>
                    <td className="py-2.5 px-3"><span style={{ color: catCfg.color }} className="font-medium">{catCfg.label}</span></td>
                    <td className="py-2.5 px-3 text-gray-400 max-w-[200px] truncate">{exp.description}</td>
                    <td className="py-2.5 px-3 text-blue-400">{exp.tripId}</td>
                    <td className="py-2.5 px-3 text-gray-400">{exp.location}</td>
                    <td className="py-2.5 px-3 text-right text-gray-300">
                      {exp.currency === 'USD' ? '$' : exp.currency === 'MXN' ? 'MX$' : 'C$'}{exp.amount.toFixed(2)}
                    </td>
                    <td className="py-2.5 px-3 text-right text-white font-medium">${exp.amountUSD.toFixed(2)}</td>
                    <td className="py-2.5 px-3 text-center">
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${exp.approved ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'}`}>
                        {exp.approved ? 'Approved' : 'Pending'}
                      </span>
                    </td>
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
