import { Card } from '../../components/shared/Card';
import { deals, pipelineSummary, quarterlyForecasts, funnelMetrics } from '../../data/crmData';
import type { DealStage } from '../../types/crm';
import { GitBranch, DollarSign, TrendingUp, Target, Clock } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const stageColors: Record<DealStage, { color: string; bg: string }> = {
  'lead': { color: 'text-gray-400', bg: 'bg-gray-500/20' },
  'qualified': { color: 'text-blue-400', bg: 'bg-blue-500/20' },
  'proposal': { color: 'text-purple-400', bg: 'bg-purple-500/20' },
  'negotiation': { color: 'text-amber-400', bg: 'bg-amber-500/20' },
  'closed-won': { color: 'text-emerald-400', bg: 'bg-emerald-500/20' },
  'closed-lost': { color: 'text-red-400', bg: 'bg-red-500/20' },
};

export function SalesPipeline() {
  const activeDeals = deals.filter(d => d.stage !== 'closed-won' && d.stage !== 'closed-lost');
  const wonDeals = deals.filter(d => d.stage === 'closed-won');
  const lostDeals = deals.filter(d => d.stage === 'closed-lost');

  const funnelData = pipelineSummary.filter(s => s.stage !== 'closed-won' && s.stage !== 'closed-lost');

  const quarterlyData = quarterlyForecasts.map(q => ({
    quarter: q.label,
    expected: q.expectedRevenue / 1000,
    weighted: q.weightedRevenue / 1000,
    confirmed: q.confirmedRevenue / 1000,
  }));

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-white">Sales Pipeline</h2>
        <p className="text-sm text-gray-500">Funnel management, quarterly forecasting, and deal tracking</p>
      </div>

      {/* Funnel KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-blue-500/10"><GitBranch size={18} className="text-blue-400" /></div>
            <div><p className="text-xl font-bold text-white">{activeDeals.length}</p><p className="text-[10px] text-gray-400">Active Deals</p></div>
          </div>
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-emerald-500/10"><DollarSign size={18} className="text-emerald-400" /></div>
            <div><p className="text-xl font-bold text-white">${(funnelMetrics.totalPipelineValue / 1000000).toFixed(1)}M</p><p className="text-[10px] text-gray-400">Total Pipeline</p></div>
          </div>
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-purple-500/10"><Target size={18} className="text-purple-400" /></div>
            <div><p className="text-xl font-bold text-white">${(funnelMetrics.weightedPipelineValue / 1000000).toFixed(1)}M</p><p className="text-[10px] text-gray-400">Weighted Value</p></div>
          </div>
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-emerald-500/10"><TrendingUp size={18} className="text-emerald-400" /></div>
            <div><p className="text-xl font-bold text-white">{funnelMetrics.conversionRate}%</p><p className="text-[10px] text-gray-400">Conversion Rate</p></div>
          </div>
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-amber-500/10"><DollarSign size={18} className="text-amber-400" /></div>
            <div><p className="text-xl font-bold text-white">${(funnelMetrics.avgDealSize / 1000).toFixed(0)}K</p><p className="text-[10px] text-gray-400">Avg Deal Size</p></div>
          </div>
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-cyan-500/10"><Clock size={18} className="text-cyan-400" /></div>
            <div><p className="text-xl font-bold text-white">{funnelMetrics.avgCycleTime}d</p><p className="text-[10px] text-gray-400">Avg Cycle Time</p></div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Funnel Visualization */}
        <Card title="Sales Funnel" subtitle="Pipeline stages">
          <div className="space-y-3">
            {funnelData.map(stage => {
              const maxVal = Math.max(...funnelData.map(s => s.totalValue));
              const pct = maxVal > 0 ? (stage.totalValue / maxVal) * 100 : 0;
              const sc = stageColors[stage.stage];
              return (
                <div key={stage.stage}>
                  <div className="flex items-center justify-between text-[12px] mb-1">
                    <div className="flex items-center gap-2">
                      <span className={`font-medium ${sc.color}`}>{stage.label}</span>
                      <span className="text-[10px] text-gray-500">{stage.count} deal{stage.count !== 1 ? 's' : ''}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-gray-400">${(stage.totalValue / 1000).toFixed(0)}K</span>
                      <span className="text-gray-500 text-[11px]">W: ${(stage.weightedValue / 1000).toFixed(0)}K</span>
                    </div>
                  </div>
                  <div className="bg-[#0a0e1a] rounded-full h-6 overflow-hidden flex items-center" style={{ width: `${Math.max(pct, 15)}%` }}>
                    <div className={`h-full rounded-full flex items-center px-2`} style={{ width: '100%', background: stage.color }} />
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-4 pt-4 border-t border-[#2a3654] flex items-center justify-between text-[12px]">
            <div className="flex items-center gap-2">
              <span className="text-emerald-400 font-medium">Won: {wonDeals.length}</span>
              <span className="text-gray-500">|</span>
              <span className="text-red-400 font-medium">Lost: {lostDeals.length}</span>
            </div>
            <span className="text-gray-400">Win rate: {deals.length > 0 ? ((wonDeals.length / (wonDeals.length + lostDeals.length)) * 100).toFixed(0) : 0}%</span>
          </div>
        </Card>

        {/* Quarterly Forecast */}
        <Card title="Quarterly Revenue Forecast" subtitle="2026">
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={quarterlyData}>
                <XAxis dataKey="quarter" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `$${v}K`} />
                <Tooltip contentStyle={{ background: '#1a2235', border: '1px solid #2a3654', borderRadius: 8 }} formatter={(v) => [`$${v}K`]} labelStyle={{ color: '#f1f5f9' }} itemStyle={{ color: '#94a3b8' }} />
                <Bar dataKey="expected" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Expected" />
                <Bar dataKey="weighted" fill="#8b5cf6" radius={[4, 4, 0, 0]} name="Weighted" />
                <Bar dataKey="confirmed" fill="#10b981" radius={[4, 4, 0, 0]} name="Confirmed" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center gap-4 mt-2 justify-center text-[11px]">
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-blue-500" /> Expected</span>
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-purple-500" /> Weighted</span>
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-500" /> Confirmed</span>
          </div>
        </Card>
      </div>

      {/* Deal List */}
      <Card title="Deal Pipeline" subtitle={`${deals.length} deals tracked`} noPadding>
        <div className="overflow-x-auto">
          <table className="w-full text-[12px]">
            <thead>
              <tr className="border-b border-[#2a3654] text-gray-500 uppercase text-[10px]">
                <th scope="col" className="text-left py-2.5 px-4">Deal</th>
                <th scope="col" className="text-left py-2.5 px-3">Client</th>
                <th scope="col" className="text-center py-2.5 px-3">Stage</th>
                <th scope="col" className="text-right py-2.5 px-3">Value</th>
                <th scope="col" className="text-right py-2.5 px-3">Monthly</th>
                <th scope="col" className="text-center py-2.5 px-3">Prob</th>
                <th scope="col" className="text-right py-2.5 px-3">Weighted</th>
                <th scope="col" className="text-center py-2.5 px-3">Close</th>
                <th scope="col" className="text-left py-2.5 px-3">Next Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2a3654]">
              {deals.map(deal => {
                const sc = stageColors[deal.stage];
                return (
                  <tr key={deal.id} className="hover:bg-[#1f2a42]">
                    <td className="py-2.5 px-4">
                      <span className="text-white font-medium">{deal.title}</span>
                      <div className="flex gap-1 mt-0.5">
                        {deal.serviceTypes.map(s => (
                          <span key={s} className="text-[9px] px-1.5 py-0.5 rounded bg-[#0a0e1a] text-gray-400 border border-[#2a3654]">{s.replace('inland-', '').replace('specialized-', '')}</span>
                        ))}
                      </div>
                    </td>
                    <td className="py-2.5 px-3 text-gray-300">{deal.clientName}</td>
                    <td className="py-2.5 px-3 text-center">
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${sc.bg} ${sc.color}`}>{deal.stage}</span>
                    </td>
                    <td className="py-2.5 px-3 text-right text-white font-medium">${(deal.value / 1000).toFixed(0)}K</td>
                    <td className="py-2.5 px-3 text-right text-gray-300">${(deal.monthlyValue / 1000).toFixed(0)}K/mo</td>
                    <td className="py-2.5 px-3 text-center">
                      <span className={`font-medium ${deal.probability >= 60 ? 'text-emerald-400' : deal.probability >= 30 ? 'text-amber-400' : 'text-gray-400'}`}>{deal.probability}%</span>
                    </td>
                    <td className="py-2.5 px-3 text-right text-emerald-400">${(deal.weightedValue / 1000).toFixed(0)}K</td>
                    <td className="py-2.5 px-3 text-center text-gray-300">{deal.expectedCloseQuarter} '{deal.expectedCloseYear.toString().slice(-2)}</td>
                    <td className="py-2.5 px-3 text-[11px] text-gray-400 max-w-[200px] truncate">{deal.nextAction}</td>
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
