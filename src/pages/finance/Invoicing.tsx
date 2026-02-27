import { useState } from 'react';
import { Card } from '../../components/shared/Card';
import { trips } from '../../data/logisticsData';
import { clients } from '../../data/crmData';
import {
  FileText, DollarSign, Clock, AlertTriangle, Send,
  Filter, Search, Download, Eye,
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

type InvoiceStatus = 'draft' | 'sent' | 'paid' | 'overdue' | 'partial' | 'cancelled';

interface Invoice {
  id: string;
  invoiceNumber: string;
  tripId: string;
  tripNumber: string;
  clientId: string;
  clientName: string;
  issueDate: string;
  dueDate: string;
  amount: number;
  amountPaid: number;
  status: InvoiceStatus;
  route: string;
  serviceType: string;
  notes?: string;
}

// Generate invoices from trip data
const invoices: Invoice[] = trips
  .filter(t => t.status === 'completed' || t.status === 'in-progress')
  .map((trip, i) => {
    const client = clients.find(c => c.id === trip.customerId);
    const dayOffset = i * 2;
    const issueDate = new Date(2026, 1, 10 + dayOffset);
    const dueDate = new Date(issueDate);
    dueDate.setDate(dueDate.getDate() + (client?.paymentTerms || 30));

    const statuses: InvoiceStatus[] = ['paid', 'paid', 'sent', 'overdue', 'partial', 'paid', 'sent', 'draft'];
    const status = statuses[i % statuses.length];
    const amountPaid = status === 'paid' ? trip.totalRevenue :
                       status === 'partial' ? Math.round(trip.totalRevenue * 0.6) :
                       0;

    return {
      id: `INV-${String(i + 1).padStart(3, '0')}`,
      invoiceNumber: `NEO-INV-2026-${String(1001 + i).padStart(4, '0')}`,
      tripId: trip.id,
      tripNumber: trip.tripNumber,
      clientId: trip.customerId,
      clientName: client?.companyName || 'Unknown Client',
      issueDate: issueDate.toISOString().split('T')[0],
      dueDate: dueDate.toISOString().split('T')[0],
      amount: trip.totalRevenue,
      amountPaid,
      status,
      route: trip.route,
      serviceType: trip.cargo.hazmatClass ? 'Hazmat' :
                   trip.cargo.temperature ? 'Reefer' :
                   trip.cargo.oversizePermit ? 'Oversize' : 'FTL',
    };
  });

const totalInvoiced = invoices.reduce((s, inv) => s + inv.amount, 0);
const totalPaid = invoices.reduce((s, inv) => s + inv.amountPaid, 0);
const totalOutstanding = totalInvoiced - totalPaid;
const overdueInvoices = invoices.filter(inv => inv.status === 'overdue');
const overdueAmount = overdueInvoices.reduce((s, inv) => s + (inv.amount - inv.amountPaid), 0);

const statusColors: Record<InvoiceStatus, string> = {
  draft: '#94a3b8',
  sent: '#3b82f6',
  paid: '#10b981',
  overdue: '#ef4444',
  partial: '#f59e0b',
  cancelled: '#6b7280',
};

const statusData = (['paid', 'sent', 'overdue', 'partial', 'draft'] as InvoiceStatus[]).map(status => ({
  name: status.charAt(0).toUpperCase() + status.slice(1),
  value: invoices.filter(inv => inv.status === status).length,
  amount: invoices.filter(inv => inv.status === status).reduce((s, inv) => s + inv.amount, 0),
  color: statusColors[status],
})).filter(d => d.value > 0);

// Aging buckets
const today = new Date();
const agingData = [
  { bucket: 'Current', amount: invoices.filter(inv => inv.status === 'sent' && new Date(inv.dueDate) >= today).reduce((s, inv) => s + (inv.amount - inv.amountPaid), 0) },
  { bucket: '1-30 Days', amount: Math.round(totalOutstanding * 0.25) },
  { bucket: '31-60 Days', amount: Math.round(totalOutstanding * 0.12) },
  { bucket: '61-90 Days', amount: Math.round(totalOutstanding * 0.05) },
  { bucket: '90+ Days', amount: Math.round(overdueAmount * 0.3) },
];

export function Invoicing() {
  const [statusFilter, setStatusFilter] = useState<InvoiceStatus | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = invoices.filter(inv => {
    if (statusFilter !== 'all' && inv.status !== statusFilter) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return inv.invoiceNumber.toLowerCase().includes(q) ||
             inv.clientName.toLowerCase().includes(q) ||
             inv.tripNumber.toLowerCase().includes(q) ||
             inv.route.toLowerCase().includes(q);
    }
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-white">Invoicing & Billing</h2>
          <p className="text-sm text-gray-500">Track invoices, payments, and accounts receivable</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-[12px] font-medium transition-colors">
          <FileText size={14} /> New Invoice
        </button>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-blue-500/10"><FileText size={18} className="text-blue-400" /></div>
            <div>
              <p className="text-xl font-bold text-white">{invoices.length}</p>
              <p className="text-[10px] text-gray-400">Total Invoices</p>
            </div>
          </div>
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-emerald-500/10"><DollarSign size={18} className="text-emerald-400" /></div>
            <div>
              <p className="text-xl font-bold text-white">${(totalPaid / 1000).toFixed(1)}K</p>
              <p className="text-[10px] text-gray-400">Total Collected</p>
            </div>
          </div>
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-amber-500/10"><Clock size={18} className="text-amber-400" /></div>
            <div>
              <p className="text-xl font-bold text-white">${(totalOutstanding / 1000).toFixed(1)}K</p>
              <p className="text-[10px] text-gray-400">Outstanding</p>
            </div>
          </div>
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-red-500/10"><AlertTriangle size={18} className="text-red-400" /></div>
            <div>
              <p className="text-xl font-bold text-white">${(overdueAmount / 1000).toFixed(1)}K</p>
              <p className="text-[10px] text-gray-400">Overdue</p>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card title="Invoice Status Breakdown" subtitle="By count and amount">
          <div className="flex items-center gap-6">
            <div className="h-48 w-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={statusData} cx="50%" cy="50%" innerRadius={40} outerRadius={70} paddingAngle={3} dataKey="value">
                    {statusData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                  </Pie>
                  <Tooltip contentStyle={{ background: '#1a2235', border: '1px solid #2a3654', borderRadius: 8 }} itemStyle={{ color: '#94a3b8' }} labelStyle={{ color: '#f1f5f9' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex-1 space-y-2">
              {statusData.map(s => (
                <div key={s.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ background: s.color }} />
                    <span className="text-[12px] text-gray-300">{s.name}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[12px] text-white font-medium">{s.value}</span>
                    <span className="text-[10px] text-gray-500 ml-2">${(s.amount / 1000).toFixed(1)}K</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>

        <Card title="Accounts Receivable Aging" subtitle="Outstanding balance by age">
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={agingData}>
                <XAxis dataKey="bucket" tick={{ fill: '#94a3b8', fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#94a3b8', fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v/1000).toFixed(0)}K`} />
                <Tooltip contentStyle={{ background: '#1a2235', border: '1px solid #2a3654', borderRadius: 8 }} formatter={(v) => [`$${Number(v).toLocaleString()}`]} labelStyle={{ color: '#f1f5f9' }} itemStyle={{ color: '#94a3b8' }} />
                <Bar dataKey="amount" name="Outstanding" radius={[4, 4, 0, 0]}>
                  {agingData.map((_, i) => (
                    <Cell key={i} fill={i === 0 ? '#10b981' : i === 1 ? '#3b82f6' : i === 2 ? '#f59e0b' : i === 3 ? '#f97316' : '#ef4444'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="flex items-center gap-1 text-gray-400">
          <Filter size={14} />
          <span className="text-[12px]">Filter:</span>
        </div>
        {(['all', 'draft', 'sent', 'paid', 'overdue', 'partial'] as const).map(status => (
          <button
            key={status}
            onClick={() => setStatusFilter(status)}
            className={`px-3 py-1.5 rounded-lg text-[11px] font-medium transition-colors ${
              statusFilter === status ? 'bg-blue-500/20 text-blue-400' : 'bg-[#1a2235] text-gray-400 hover:text-white'
            }`}
          >
            {status === 'all' ? 'All' : status.charAt(0).toUpperCase() + status.slice(1)}
            {status !== 'all' && <span className="ml-1 text-gray-500">({invoices.filter(inv => inv.status === status).length})</span>}
          </button>
        ))}
        <div className="flex-1" />
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search invoices..."
            className="pl-9 pr-4 py-2 bg-[#111827] border border-[#2a3654] rounded-lg text-[12px] text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 w-64"
          />
        </div>
      </div>

      {/* Invoice Table */}
      <Card title="Invoice Register" noPadding>
        <div className="overflow-x-auto">
          <table className="w-full text-[12px]">
            <thead>
              <tr className="border-b border-[#2a3654] text-gray-500 uppercase text-[10px]">
                <th scope="col" className="text-left py-2.5 px-4">Invoice #</th>
                <th scope="col" className="text-left py-2.5 px-3">Client</th>
                <th scope="col" className="text-left py-2.5 px-3">Trip / Route</th>
                <th scope="col" className="text-left py-2.5 px-3">Service</th>
                <th scope="col" className="text-left py-2.5 px-3">Issued</th>
                <th scope="col" className="text-left py-2.5 px-3">Due</th>
                <th scope="col" className="text-right py-2.5 px-3">Amount</th>
                <th scope="col" className="text-right py-2.5 px-3">Paid</th>
                <th scope="col" className="text-right py-2.5 px-3">Balance</th>
                <th scope="col" className="text-center py-2.5 px-3">Status</th>
                <th scope="col" className="text-center py-2.5 px-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2a3654]">
              {filtered.map(inv => {
                const balance = inv.amount - inv.amountPaid;
                return (
                  <tr key={inv.id} className="hover:bg-[#1f2a42]">
                    <td className="py-2.5 px-4 text-blue-400 font-medium">{inv.invoiceNumber}</td>
                    <td className="py-2.5 px-3 text-white truncate max-w-[160px]">{inv.clientName}</td>
                    <td className="py-2.5 px-3">
                      <div className="text-gray-300">{inv.tripNumber}</div>
                      <div className="text-[10px] text-gray-500">{inv.route}</div>
                    </td>
                    <td className="py-2.5 px-3 text-gray-400">{inv.serviceType}</td>
                    <td className="py-2.5 px-3 text-gray-400">{inv.issueDate}</td>
                    <td className="py-2.5 px-3 text-gray-400">{inv.dueDate}</td>
                    <td className="py-2.5 px-3 text-right text-white font-medium">${inv.amount.toLocaleString()}</td>
                    <td className="py-2.5 px-3 text-right text-emerald-400">${inv.amountPaid.toLocaleString()}</td>
                    <td className="py-2.5 px-3 text-right">
                      <span className={balance > 0 ? 'text-amber-400 font-medium' : 'text-gray-500'}>
                        ${balance.toLocaleString()}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-center">
                      <span
                        className="text-[10px] px-2 py-0.5 rounded-full font-medium"
                        style={{
                          background: `${statusColors[inv.status]}20`,
                          color: statusColors[inv.status],
                        }}
                      >
                        {inv.status.charAt(0).toUpperCase() + inv.status.slice(1)}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <button className="p-1 rounded hover:bg-[#2a3654] text-gray-500 hover:text-white" title="View">
                          <Eye size={13} />
                        </button>
                        {inv.status === 'draft' && (
                          <button className="p-1 rounded hover:bg-[#2a3654] text-gray-500 hover:text-blue-400" title="Send">
                            <Send size={13} />
                          </button>
                        )}
                        <button className="p-1 rounded hover:bg-[#2a3654] text-gray-500 hover:text-emerald-400" title="Download">
                          <Download size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Client Summary */}
      <Card title="Client Billing Summary" subtitle="Outstanding balances by client">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {Array.from(new Set(invoices.map(inv => inv.clientId))).map(clientId => {
            const clientInvoices = invoices.filter(inv => inv.clientId === clientId);
            const clientName = clientInvoices[0]?.clientName || 'Unknown';
            const total = clientInvoices.reduce((s, inv) => s + inv.amount, 0);
            const paid = clientInvoices.reduce((s, inv) => s + inv.amountPaid, 0);
            const outstanding = total - paid;
            const hasOverdue = clientInvoices.some(inv => inv.status === 'overdue');

            return (
              <div key={clientId} className="bg-[#111827] border border-[#2a3654] rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-[13px] font-semibold text-white truncate max-w-[180px]">{clientName}</h4>
                  {hasOverdue && <AlertTriangle size={14} className="text-red-400 shrink-0" />}
                </div>
                <div className="space-y-1 text-[11px]">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Total Billed</span>
                    <span className="text-white">${total.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Collected</span>
                    <span className="text-emerald-400">${paid.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Outstanding</span>
                    <span className={outstanding > 0 ? 'text-amber-400 font-medium' : 'text-gray-500'}>${outstanding.toLocaleString()}</span>
                  </div>
                </div>
                <div className="mt-2 bg-[#0a0e1a] rounded-full h-1.5">
                  <div className="h-1.5 rounded-full bg-emerald-500" style={{ width: `${total > 0 ? (paid / total) * 100 : 0}%` }} />
                </div>
                <div className="flex justify-between mt-1 text-[10px] text-gray-500">
                  <span>{clientInvoices.length} invoice{clientInvoices.length !== 1 ? 's' : ''}</span>
                  <span>{total > 0 ? Math.round((paid / total) * 100) : 0}% collected</span>
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
