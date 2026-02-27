import { Card } from '../../components/shared/Card';
import { trips } from '../../data/logisticsData';
import { clients } from '../../data/crmData';
import { DollarSign, TrendingUp, FileText, CheckCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const completedTrips = trips.filter(t => t.status === 'completed' || t.status === 'in-progress');
const totalRevenue = completedTrips.reduce((s, t) => s + t.totalRevenue, 0);
const totalCost = completedTrips.reduce((s, t) => s + t.totalCost, 0);
const avgMargin = totalRevenue > 0 ? ((totalRevenue - totalCost) / totalRevenue * 100) : 0;

const dailySales = [
  { date: 'Feb 21', revenue: 8450, invoices: 3 },
  { date: 'Feb 22', revenue: 12300, invoices: 4 },
  { date: 'Feb 23', revenue: 6780, invoices: 2 },
  { date: 'Feb 24', revenue: 15200, invoices: 5 },
  { date: 'Feb 25', revenue: 9800, invoices: 3 },
  { date: 'Feb 26', revenue: 18400, invoices: 6 },
  { date: 'Feb 27', revenue: 14500, invoices: 5 },
];

const salesByClient = clients.filter(c => c.status === 'active').sort((a, b) => b.monthlyRevenue - a.monthlyRevenue).slice(0, 7);

export function SalesRegister() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-white">Sales Register</h2>
        <p className="text-sm text-gray-500">Revenue tracking, invoicing, and sales performance</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-emerald-500/10"><DollarSign size={18} className="text-emerald-400" /></div>
            <div><p className="text-xl font-bold text-white">$285.4K</p><p className="text-[10px] text-gray-400">Revenue MTD</p></div>
          </div>
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-blue-500/10"><FileText size={18} className="text-blue-400" /></div>
            <div><p className="text-xl font-bold text-white">87</p><p className="text-[10px] text-gray-400">Invoices MTD</p></div>
          </div>
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-purple-500/10"><TrendingUp size={18} className="text-purple-400" /></div>
            <div><p className="text-xl font-bold text-white">{avgMargin.toFixed(1)}%</p><p className="text-[10px] text-gray-400">Avg Margin</p></div>
          </div>
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-amber-500/10"><CheckCircle size={18} className="text-amber-400" /></div>
            <div><p className="text-xl font-bold text-white">94%</p><p className="text-[10px] text-gray-400">Collection Rate</p></div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card title="Daily Revenue" subtitle="Last 7 days">
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dailySales}>
                <XAxis dataKey="date" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v/1000).toFixed(0)}K`} />
                <Tooltip contentStyle={{ background: '#1a2235', border: '1px solid #2a3654', borderRadius: 8 }} formatter={(v) => [`$${v}`]} labelStyle={{ color: '#f1f5f9' }} itemStyle={{ color: '#94a3b8' }} />
                <Bar dataKey="revenue" fill="#10b981" radius={[4, 4, 0, 0]} name="Revenue" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card title="Revenue by Client" subtitle="Top active clients">
          <div className="space-y-2">
            {salesByClient.map(client => {
              const maxRev = salesByClient[0].monthlyRevenue;
              const pct = (client.monthlyRevenue / maxRev) * 100;
              return (
                <div key={client.id}>
                  <div className="flex items-center justify-between text-[12px] mb-1">
                    <span className="text-gray-300 truncate max-w-[200px]">{client.companyName}</span>
                    <span className="text-emerald-400 font-medium">${(client.monthlyRevenue / 1000).toFixed(1)}K</span>
                  </div>
                  <div className="bg-[#0a0e1a] rounded-full h-2">
                    <div className="h-2 rounded-full bg-emerald-500" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* Recent Invoices */}
      <Card title="Recent Trip Invoices" noPadding>
        <div className="overflow-x-auto">
          <table className="w-full text-[12px]">
            <thead>
              <tr className="border-b border-[#2a3654] text-gray-500 uppercase text-[10px]">
                <th scope="col" className="text-left py-2.5 px-4">Trip #</th>
                <th scope="col" className="text-left py-2.5 px-3">Client</th>
                <th scope="col" className="text-left py-2.5 px-3">Route</th>
                <th scope="col" className="text-right py-2.5 px-3">Revenue</th>
                <th scope="col" className="text-right py-2.5 px-3">Cost</th>
                <th scope="col" className="text-right py-2.5 px-3">Profit</th>
                <th scope="col" className="text-right py-2.5 px-3">Margin</th>
                <th scope="col" className="text-center py-2.5 px-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2a3654]">
              {completedTrips.map(trip => {
                const client = clients.find(c => c.id === trip.customerId);
                const profit = trip.totalRevenue - trip.totalCost;
                const margin = trip.totalRevenue > 0 ? (profit / trip.totalRevenue * 100) : 0;
                return (
                  <tr key={trip.id} className="hover:bg-[#1f2a42]">
                    <td className="py-2.5 px-4 text-blue-400 font-medium">{trip.tripNumber}</td>
                    <td className="py-2.5 px-3 text-white">{client?.companyName || '—'}</td>
                    <td className="py-2.5 px-3 text-gray-400">{trip.route}</td>
                    <td className="py-2.5 px-3 text-right text-emerald-400 font-medium">${trip.totalRevenue.toLocaleString()}</td>
                    <td className="py-2.5 px-3 text-right text-red-400">${trip.totalCost.toLocaleString()}</td>
                    <td className="py-2.5 px-3 text-right text-white font-medium">${profit.toLocaleString()}</td>
                    <td className="py-2.5 px-3 text-right">
                      <span className={`font-medium ${margin > 30 ? 'text-emerald-400' : margin > 15 ? 'text-amber-400' : 'text-red-400'}`}>{margin.toFixed(1)}%</span>
                    </td>
                    <td className="py-2.5 px-3 text-center">
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${trip.status === 'completed' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-blue-500/20 text-blue-400'}`}>
                        {trip.status === 'completed' ? 'Invoiced' : 'In Progress'}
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
