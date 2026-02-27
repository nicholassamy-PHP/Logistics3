import { useState } from 'react';
import { Card } from '../../components/shared/Card';
import { clients } from '../../data/crmData';
import type { ClientStatus } from '../../types/crm';
import { Users, DollarSign, Heart, Building2, Search } from 'lucide-react';

const statusConfig: Record<ClientStatus, { label: string; color: string; bg: string }> = {
  'active': { label: 'Active', color: 'text-emerald-400', bg: 'bg-emerald-500/20' },
  'prospect': { label: 'Prospect', color: 'text-blue-400', bg: 'bg-blue-500/20' },
  'lead': { label: 'Lead', color: 'text-purple-400', bg: 'bg-purple-500/20' },
  'churned': { label: 'Churned', color: 'text-red-400', bg: 'bg-red-500/20' },
  'inactive': { label: 'Inactive', color: 'text-gray-400', bg: 'bg-gray-500/20' },
};

const countryFlags: Record<string, string> = { MX: '🇲🇽', US: '🇺🇸', CA: '🇨🇦' };

export function ClientDirectory() {
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState<ClientStatus | 'all'>('all');
  const [selectedClient, setSelectedClient] = useState<string | null>(null);

  const filteredClients = clients
    .filter(c => filterStatus === 'all' || c.status === filterStatus)
    .filter(c => !search || c.companyName.toLowerCase().includes(search.toLowerCase()) || c.industry.toLowerCase().includes(search.toLowerCase()));

  const selected = selectedClient ? clients.find(c => c.id === selectedClient) : null;
  const activeClients = clients.filter(c => c.status === 'active');
  const totalMonthlyRevenue = activeClients.reduce((s, c) => s + c.monthlyRevenue, 0);
  const avgHealthScore = activeClients.length > 0 ? Math.round(activeClients.reduce((s, c) => s + c.healthScore, 0) / activeClients.length) : 0;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-white">Client Directory</h2>
        <p className="text-sm text-gray-500">Manage client relationships, revenue, and engagement</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-blue-500/10"><Building2 size={18} className="text-blue-400" /></div>
            <div><p className="text-xl font-bold text-white">{clients.length}</p><p className="text-[10px] text-gray-400">Total Clients</p></div>
          </div>
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-emerald-500/10"><Users size={18} className="text-emerald-400" /></div>
            <div><p className="text-xl font-bold text-white">{activeClients.length}</p><p className="text-[10px] text-gray-400">Active Clients</p></div>
          </div>
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-emerald-500/10"><DollarSign size={18} className="text-emerald-400" /></div>
            <div><p className="text-xl font-bold text-white">${(totalMonthlyRevenue / 1000).toFixed(0)}K</p><p className="text-[10px] text-gray-400">Monthly Revenue</p></div>
          </div>
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-pink-500/10"><Heart size={18} className="text-pink-400" /></div>
            <div><p className="text-xl font-bold text-white">{avgHealthScore}</p><p className="text-[10px] text-gray-400">Avg Health Score</p></div>
          </div>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="flex gap-3 flex-wrap">
        <div className="relative flex-1 min-w-[200px]">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search clients..."
            className="w-full bg-[#1a2235] border border-[#2a3654] rounded-lg pl-9 pr-4 py-2 text-[12px] text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50" />
        </div>
        {['all', ...Object.keys(statusConfig)].map(s => {
          const status = s as ClientStatus | 'all';
          const count = status === 'all' ? clients.length : clients.filter(c => c.status === status).length;
          return (
            <button key={s} onClick={() => setFilterStatus(status)}
              className={`px-3 py-2 rounded-lg text-[12px] font-medium transition-colors ${filterStatus === status ? 'bg-blue-500/20 text-blue-400' : 'bg-[#1a2235] text-gray-400 hover:text-gray-200'}`}>
              {status === 'all' ? 'All' : statusConfig[status as ClientStatus].label} ({count})
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Client List */}
        <div className={selected ? 'lg:col-span-2' : 'lg:col-span-3'}>
          <Card noPadding>
            <div className="overflow-x-auto">
              <table className="w-full text-[12px]">
                <thead>
                  <tr className="border-b border-[#2a3654] text-gray-500 uppercase text-[10px]">
                    <th scope="col" className="text-left py-2.5 px-4">Company</th>
                    <th scope="col" className="text-left py-2.5 px-3">Contact</th>
                    <th scope="col" className="text-center py-2.5 px-3">Status</th>
                    <th scope="col" className="text-right py-2.5 px-3">Monthly Rev</th>
                    <th scope="col" className="text-center py-2.5 px-3">Ships/Mo</th>
                    <th scope="col" className="text-center py-2.5 px-3">Health</th>
                    <th scope="col" className="text-left py-2.5 px-3">Services</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2a3654]">
                  {filteredClients.map(client => {
                    const stCfg = statusConfig[client.status];
                    return (
                      <tr key={client.id} onClick={() => setSelectedClient(client.id)} className="hover:bg-[#1f2a42] cursor-pointer transition-colors">
                        <td className="py-2.5 px-4">
                          <span className="text-white font-medium">{client.companyName}</span>
                          <p className="text-[10px] text-gray-500">{countryFlags[client.country]} {client.city}, {client.state}</p>
                        </td>
                        <td className="py-2.5 px-3">
                          <span className="text-gray-300">{client.contactName}</span>
                          <p className="text-[10px] text-gray-500">{client.contactTitle}</p>
                        </td>
                        <td className="py-2.5 px-3 text-center">
                          <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${stCfg.bg} ${stCfg.color}`}>{stCfg.label}</span>
                        </td>
                        <td className="py-2.5 px-3 text-right">
                          <span className={`font-medium ${client.monthlyRevenue > 0 ? 'text-emerald-400' : 'text-gray-500'}`}>
                            {client.monthlyRevenue > 0 ? `$${(client.monthlyRevenue / 1000).toFixed(1)}K` : '—'}
                          </span>
                        </td>
                        <td className="py-2.5 px-3 text-center text-gray-300">{client.shipmentsPerMonth || '—'}</td>
                        <td className="py-2.5 px-3 text-center">
                          {client.healthScore > 0 ? (
                            <span className={`font-medium ${client.healthScore >= 90 ? 'text-emerald-400' : client.healthScore >= 70 ? 'text-amber-400' : 'text-red-400'}`}>
                              {client.healthScore}
                            </span>
                          ) : '—'}
                        </td>
                        <td className="py-2.5 px-3">
                          <div className="flex gap-1 flex-wrap">
                            {client.serviceTypes.slice(0, 2).map(s => (
                              <span key={s} className="text-[9px] px-1.5 py-0.5 rounded bg-[#111827] text-gray-400 border border-[#2a3654]">{s.replace('inland-', '').replace('specialized-', '')}</span>
                            ))}
                            {client.serviceTypes.length > 2 && <span className="text-[9px] text-gray-500">+{client.serviceTypes.length - 2}</span>}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        {/* Client Detail */}
        {selected && (
          <div>
            <Card title={selected.companyName} subtitle={selected.industry}
              badge={<button onClick={() => setSelectedClient(null)} className="text-[10px] text-gray-400 hover:text-white">✕</button>}>
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <span className={`text-[11px] px-2 py-0.5 rounded-full font-medium ${statusConfig[selected.status].bg} ${statusConfig[selected.status].color}`}>
                    {statusConfig[selected.status].label}
                  </span>
                  <span className="text-[11px] text-gray-500">{countryFlags[selected.country]} {selected.city}, {selected.state}</span>
                </div>

                <div className="space-y-2 text-[12px]">
                  <div className="flex justify-between"><span className="text-gray-400">Contact</span><span className="text-white">{selected.contactName}</span></div>
                  <div className="flex justify-between"><span className="text-gray-400">Title</span><span className="text-white">{selected.contactTitle}</span></div>
                  <div className="flex justify-between"><span className="text-gray-400">Email</span><span className="text-blue-400">{selected.email}</span></div>
                  <div className="flex justify-between"><span className="text-gray-400">Phone</span><span className="text-white">{selected.phone}</span></div>
                  <div className="flex justify-between"><span className="text-gray-400">Account Mgr</span><span className="text-white">{selected.accountManager}</span></div>
                </div>

                <div className="bg-[#111827] rounded-lg p-3 space-y-2 text-[12px]">
                  <div className="flex justify-between"><span className="text-gray-400">Monthly Revenue</span><span className="text-emerald-400 font-semibold">${selected.monthlyRevenue.toLocaleString()}</span></div>
                  <div className="flex justify-between"><span className="text-gray-400">Total Revenue</span><span className="text-white">${selected.totalRevenue.toLocaleString()}</span></div>
                  <div className="flex justify-between"><span className="text-gray-400">Shipments/Month</span><span className="text-white">{selected.shipmentsPerMonth}</span></div>
                  <div className="flex justify-between"><span className="text-gray-400">Credit Limit</span><span className="text-white">${selected.creditLimit.toLocaleString()}</span></div>
                  <div className="flex justify-between"><span className="text-gray-400">Payment Terms</span><span className="text-white">{selected.paymentTerms} days</span></div>
                </div>

                <div>
                  <p className="text-[11px] text-gray-500 font-semibold uppercase mb-2">Primary Lanes</p>
                  <div className="space-y-1">
                    {selected.primaryLanes.map((lane, i) => (
                      <div key={i} className="text-[11px] text-gray-300 bg-[#111827] rounded px-2 py-1">{lane}</div>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-[11px] text-gray-500 font-semibold uppercase mb-2">Tags</p>
                  <div className="flex flex-wrap gap-1.5">
                    {selected.tags.map(tag => (
                      <span key={tag} className="text-[10px] px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">{tag}</span>
                    ))}
                  </div>
                </div>

                {selected.notes && (
                  <div className="text-[11px] text-gray-400 bg-[#111827] rounded-lg p-3 border-l-2 border-blue-500">
                    {selected.notes}
                  </div>
                )}
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
