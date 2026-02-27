import { Card } from '../../components/shared/Card';
import { DollarSign, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const monthlyPL = [
  { month: 'Sep', revenue: 245000, expenses: 168000, profit: 77000 },
  { month: 'Oct', revenue: 262000, expenses: 172000, profit: 90000 },
  { month: 'Nov', revenue: 258000, expenses: 175000, profit: 83000 },
  { month: 'Dec', revenue: 271000, expenses: 178000, profit: 93000 },
  { month: 'Jan', revenue: 278000, expenses: 165000, profit: 113000 },
  { month: 'Feb', revenue: 285400, expenses: 168200, profit: 117200 },
];

interface PLRow {
  label: string;
  amount: number;
  budget?: number;
  isHeader?: boolean;
  isTotal?: boolean;
  indent?: number;
}

const plRows: PLRow[] = [
  { label: 'Revenue', amount: 0, isHeader: true },
  { label: 'Transportation Revenue', amount: 248200, budget: 240000, indent: 1 },
  { label: 'Customs Brokerage Revenue', amount: 18500, budget: 20000, indent: 1 },
  { label: 'Warehousing Revenue', amount: 12400, budget: 15000, indent: 1 },
  { label: 'Other Services', amount: 6300, budget: 5000, indent: 1 },
  { label: 'Total Revenue', amount: 285400, budget: 280000, isTotal: true },
  { label: '', amount: 0 },
  { label: 'Cost of Services', amount: 0, isHeader: true },
  { label: 'Fuel Costs', amount: 42850, budget: 45000, indent: 1 },
  { label: 'Driver Wages', amount: 52000, budget: 52000, indent: 1 },
  { label: 'Tolls & Border Fees', amount: 8200, budget: 9000, indent: 1 },
  { label: 'Equipment Lease', amount: 28800, budget: 28800, indent: 1 },
  { label: 'Insurance', amount: 14500, budget: 14500, indent: 1 },
  { label: 'Maintenance', amount: 6400, budget: 7000, indent: 1 },
  { label: 'Total Cost of Services', amount: 152750, budget: 156300, isTotal: true },
  { label: '', amount: 0 },
  { label: 'Gross Profit', amount: 285400 - 152750, budget: 280000 - 156300, isTotal: true },
  { label: '', amount: 0 },
  { label: 'Operating Expenses', amount: 0, isHeader: true },
  { label: 'Office Rent', amount: 6000, budget: 6000, indent: 1 },
  { label: 'Admin Staff', amount: 0, budget: 0, indent: 1 }, // included in driver wages
  { label: 'Software & Technology', amount: 2720, budget: 3000, indent: 1 },
  { label: 'Utilities & Communications', amount: 1200, budget: 1200, indent: 1 },
  { label: 'Permits & Licenses', amount: 1600, budget: 1800, indent: 1 },
  { label: 'Marketing & Sales', amount: 2200, budget: 2500, indent: 1 },
  { label: 'Professional Services', amount: 1500, budget: 2000, indent: 1 },
  { label: 'Total Operating Expenses', amount: 15220, budget: 16500, isTotal: true },
  { label: '', amount: 0 },
  { label: 'EBITDA', amount: 285400 - 152750 - 15220, budget: 280000 - 156300 - 16500, isTotal: true },
  { label: 'Depreciation', amount: 4800, budget: 4800, indent: 1 },
  { label: 'Interest Expense', amount: 2100, budget: 2200, indent: 1 },
  { label: 'Taxes (Est.)', amount: (285400 - 152750 - 15220 - 4800 - 2100) * 0.25, budget: (280000 - 156300 - 16500 - 4800 - 2200) * 0.25, indent: 1 },
  { label: '', amount: 0 },
  { label: 'Net Income', amount: (285400 - 152750 - 15220 - 4800 - 2100) * 0.75, budget: (280000 - 156300 - 16500 - 4800 - 2200) * 0.75, isTotal: true },
];

export function FinancePL() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-white">P&L Overview</h2>
        <p className="text-sm text-gray-500">Monthly profit and loss statement for logistics operations</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-emerald-500/10"><TrendingUp size={18} className="text-emerald-400" /></div>
            <div><p className="text-xl font-bold text-white">${(285400 / 1000).toFixed(1)}K</p><p className="text-[10px] text-gray-400">Revenue</p></div>
          </div>
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-blue-500/10"><DollarSign size={18} className="text-blue-400" /></div>
            <div><p className="text-xl font-bold text-white">${((285400 - 152750) / 1000).toFixed(1)}K</p><p className="text-[10px] text-gray-400">Gross Profit</p></div>
          </div>
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-purple-500/10"><TrendingUp size={18} className="text-purple-400" /></div>
            <div><p className="text-xl font-bold text-white">{((285400 - 152750) / 285400 * 100).toFixed(1)}%</p><p className="text-[10px] text-gray-400">Gross Margin</p></div>
          </div>
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-emerald-500/10"><DollarSign size={18} className="text-emerald-400" /></div>
            <div><p className="text-xl font-bold text-white">${((285400 - 152750 - 15220) / 1000).toFixed(1)}K</p><p className="text-[10px] text-gray-400">EBITDA</p></div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <Card title="Profit & Loss Statement" subtitle="February 2026" noPadding>
            <div className="overflow-x-auto">
              <table className="w-full text-[12px]">
                <thead>
                  <tr className="border-b border-[#2a3654] text-gray-500 uppercase text-[10px]">
                    <th scope="col" className="text-left py-2.5 px-4">Line Item</th>
                    <th scope="col" className="text-right py-2.5 px-4">Actual</th>
                    <th scope="col" className="text-right py-2.5 px-4">Budget</th>
                    <th scope="col" className="text-right py-2.5 px-4">Variance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2a3654]">
                  {plRows.map((row, i) => {
                    if (!row.label) return <tr key={i}><td colSpan={4} className="py-1" /></tr>;
                    const variance = row.budget !== undefined ? row.amount - row.budget : 0;
                    const isPositiveVariance = row.label.includes('Cost') || row.label.includes('Expense') || row.label.includes('Depreciation') || row.label.includes('Interest') || row.label.includes('Tax') ? variance <= 0 : variance >= 0;
                    return (
                      <tr key={i} className={`${row.isTotal ? 'bg-[#111827]' : ''} ${row.isHeader ? 'bg-[#0a0e1a]' : ''}`}>
                        <td className={`py-2 px-4 ${row.isHeader ? 'text-blue-400 font-semibold uppercase text-[11px]' : row.isTotal ? 'text-white font-bold' : 'text-gray-300'}`} style={{ paddingLeft: row.indent ? `${row.indent * 24 + 16}px` : undefined }}>
                          {row.label}
                        </td>
                        <td className={`py-2 px-4 text-right ${row.isTotal ? 'text-white font-bold' : row.isHeader ? '' : 'text-gray-300'}`}>
                          {row.isHeader ? '' : `$${Math.abs(row.amount).toLocaleString(undefined, { maximumFractionDigits: 0 })}`}
                        </td>
                        <td className="py-2 px-4 text-right text-gray-500">
                          {row.budget !== undefined && !row.isHeader ? `$${Math.abs(row.budget).toLocaleString(undefined, { maximumFractionDigits: 0 })}` : ''}
                        </td>
                        <td className={`py-2 px-4 text-right font-medium ${row.isHeader || row.budget === undefined ? '' : isPositiveVariance ? 'text-emerald-400' : 'text-red-400'}`}>
                          {row.budget !== undefined && !row.isHeader ? `${variance >= 0 ? '+' : ''}$${variance.toLocaleString(undefined, { maximumFractionDigits: 0 })}` : ''}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        <div>
          <Card title="Monthly Trend" subtitle="Revenue vs Expenses">
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyPL}>
                  <XAxis dataKey="month" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v/1000).toFixed(0)}K`} />
                  <Tooltip contentStyle={{ background: '#1a2235', border: '1px solid #2a3654', borderRadius: 8 }} formatter={(v) => [`$${v}`]} labelStyle={{ color: '#f1f5f9' }} itemStyle={{ color: '#94a3b8' }} />
                  <Bar dataKey="revenue" fill="#10b981" radius={[4, 4, 0, 0]} name="Revenue" />
                  <Bar dataKey="expenses" fill="#ef4444" radius={[4, 4, 0, 0]} name="Expenses" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
