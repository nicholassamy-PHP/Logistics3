import { Card } from '../../components/shared/Card';
import { bowTieOpportunities, serviceTypes } from '../../data/crmData';
import type { BowTieStage } from '../../types/crm';
import { Layers, DollarSign, TrendingUp, Heart, ChevronRight } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const bowTieStages: { id: BowTieStage; label: string; side: 'pre' | 'post' }[] = [
  { id: 'awareness', label: 'Awareness', side: 'pre' },
  { id: 'consideration', label: 'Consideration', side: 'pre' },
  { id: 'decision', label: 'Decision', side: 'pre' },
  { id: 'purchase', label: 'Purchase', side: 'pre' },
  { id: 'onboarding', label: 'Onboarding', side: 'post' },
  { id: 'adoption', label: 'Adoption', side: 'post' },
  { id: 'expansion', label: 'Expansion', side: 'post' },
  { id: 'advocacy', label: 'Advocacy', side: 'post' },
];

const stageColors: Record<BowTieStage, string> = {
  'awareness': '#94a3b8',
  'consideration': '#3b82f6',
  'decision': '#8b5cf6',
  'purchase': '#f59e0b',
  'onboarding': '#06b6d4',
  'adoption': '#10b981',
  'expansion': '#ec4899',
  'advocacy': '#f97316',
};

export function BowTieOpportunities() {
  const totalCurrent = bowTieOpportunities.reduce((s, o) => s + o.currentMonthlyRevenue, 0);
  const totalPotential = bowTieOpportunities.reduce((s, o) => s + o.potentialMonthlyRevenue, 0);
  const totalExpansion = bowTieOpportunities.reduce((s, o) => s + o.expansionOpportunity, 0);
  const avgHealth = Math.round(bowTieOpportunities.reduce((s, o) => s + o.healthScore, 0) / bowTieOpportunities.length);

  const chartData = bowTieOpportunities.map(o => ({
    client: o.clientName.split(' ').slice(0, 2).join(' '),
    current: o.currentMonthlyRevenue / 1000,
    expansion: o.expansionOpportunity / 1000,
  }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-white">Bow-Tie Opportunities</h1>
        <p className="text-sm text-gray-400 mt-1">Client lifecycle, expansion revenue, and service upsell opportunities</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-blue-500/10"><DollarSign size={18} className="text-blue-400" /></div>
            <div><p className="text-xl font-bold text-white">${(totalCurrent / 1000).toFixed(0)}K</p><p className="text-[10px] text-gray-400">Current Monthly Rev</p></div>
          </div>
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-emerald-500/10"><TrendingUp size={18} className="text-emerald-400" /></div>
            <div><p className="text-xl font-bold text-white">${(totalPotential / 1000).toFixed(0)}K</p><p className="text-[10px] text-gray-400">Potential Monthly Rev</p></div>
          </div>
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-pink-500/10"><Layers size={18} className="text-pink-400" /></div>
            <div><p className="text-xl font-bold text-white">${(totalExpansion / 1000).toFixed(0)}K</p><p className="text-[10px] text-gray-400">Expansion Opportunity</p></div>
          </div>
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-purple-500/10"><Heart size={18} className="text-purple-400" /></div>
            <div><p className="text-xl font-bold text-white">{avgHealth}</p><p className="text-[10px] text-gray-400">Avg Health Score</p></div>
          </div>
        </div>
      </div>

      {/* Bow-Tie Visual */}
      <Card title="Bow-Tie Model" subtitle="Client lifecycle stages">
        <div className="flex items-center justify-center gap-0.5 py-4 overflow-x-auto">
          {bowTieStages.map((stage, i) => {
            const count = bowTieOpportunities.filter(o => o.stage === stage.id).length;
            const isPreSale = stage.side === 'pre';
            const width = isPreSale ? (4 - i) * 15 + 40 : (i - 3) * 15 + 40;

            return (
              <div key={stage.id} className="flex flex-col items-center" style={{ minWidth: 80 }}>
                <div
                  className="rounded-lg flex items-center justify-center transition-all"
                  style={{
                    background: stageColors[stage.id],
                    width: `${width}px`,
                    height: `${width}px`,
                    opacity: count > 0 ? 1 : 0.3,
                  }}
                >
                  <span className="text-white font-bold text-lg">{count}</span>
                </div>
                <p className="text-[10px] text-gray-400 mt-2 text-center">{stage.label}</p>
                {i === 3 && <p className="text-[9px] text-amber-400 font-semibold mt-0.5">← PRE | POST →</p>}
              </div>
            );
          })}
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Revenue Expansion Chart */}
        <Card title="Revenue Expansion Opportunity" subtitle="Current vs potential monthly revenue">
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} layout="vertical">
                <XAxis type="number" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `$${v}K`} />
                <YAxis type="category" dataKey="client" tick={{ fill: '#94a3b8', fontSize: 10 }} axisLine={false} tickLine={false} width={100} />
                <Tooltip contentStyle={{ background: '#1a2235', border: '1px solid #2a3654', borderRadius: 8 }} formatter={(v) => [`$${v}K/mo`]} labelStyle={{ color: '#f1f5f9' }} itemStyle={{ color: '#94a3b8' }} />
                <Bar dataKey="current" stackId="a" fill="#3b82f6" name="Current Revenue" />
                <Bar dataKey="expansion" stackId="a" fill="#ec4899" name="Expansion Opportunity" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Service Type Opportunities */}
        <Card title="Service Expansion Map">
          <div className="space-y-3">
            {serviceTypes.filter(s => bowTieOpportunities.some(o => o.potentialServices.includes(s.id))).map(svc => {
              const matchingOps = bowTieOpportunities.filter(o => o.potentialServices.includes(svc.id));
              return (
                <div key={svc.id} className="bg-[#111827] rounded-lg p-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[12px] font-medium" style={{ color: svc.color }}>{svc.name}</span>
                    <span className="text-[10px] text-gray-500">{svc.avgMargin}% margin</span>
                  </div>
                  <p className="text-[11px] text-gray-400 mb-2">{matchingOps.length} client{matchingOps.length !== 1 ? 's' : ''} could adopt this service</p>
                  <div className="flex gap-1 flex-wrap">
                    {matchingOps.map(o => (
                      <span key={o.id} className="text-[9px] px-1.5 py-0.5 rounded bg-[#0a0e1a] text-gray-400 border border-[#2a3654]">{o.clientName.split(' ')[0]}</span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* Detailed Opportunities */}
      <Card title="Client Expansion Details" noPadding>
        <div className="divide-y divide-[#2a3654]">
          {bowTieOpportunities.map(op => (
            <div key={op.id} className="p-4 hover:bg-[#1f2a42] transition-colors">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <span className="text-[13px] font-semibold text-white">{op.clientName}</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full font-medium capitalize" style={{ background: `${stageColors[op.stage]}20`, color: stageColors[op.stage] }}>{op.stage}</span>
                  <span className={`text-[11px] ${op.healthScore >= 90 ? 'text-emerald-400' : 'text-amber-400'}`}>❤ {op.healthScore}</span>
                </div>
                <span className="text-[14px] font-bold text-pink-400">+${(op.expansionOpportunity / 1000).toFixed(0)}K/mo</span>
              </div>

              <div className="flex items-center gap-3 text-[11px] mb-3">
                <div>
                  <span className="text-gray-500">Current: </span>
                  <span className="text-blue-400 font-medium">${(op.currentMonthlyRevenue / 1000).toFixed(0)}K/mo</span>
                </div>
                <ChevronRight size={12} className="text-gray-500" />
                <div>
                  <span className="text-gray-500">Potential: </span>
                  <span className="text-emerald-400 font-medium">${(op.potentialMonthlyRevenue / 1000).toFixed(0)}K/mo</span>
                </div>
              </div>

              <div className="flex items-start gap-4 text-[11px]">
                <div className="flex-1">
                  <span className="text-gray-500 block mb-1">Current Services</span>
                  <div className="flex gap-1 flex-wrap">
                    {op.currentServices.map(s => {
                      const svc = serviceTypes.find(st => st.id === s);
                      return <span key={s} className="px-2 py-0.5 rounded text-[10px] bg-blue-500/10 text-blue-400 border border-blue-500/20">{svc?.name || s}</span>;
                    })}
                  </div>
                </div>
                <div className="flex-1">
                  <span className="text-gray-500 block mb-1">Potential Services</span>
                  <div className="flex gap-1 flex-wrap">
                    {op.potentialServices.map(s => {
                      const svc = serviceTypes.find(st => st.id === s);
                      return <span key={s} className="px-2 py-0.5 rounded text-[10px] bg-pink-500/10 text-pink-400 border border-pink-500/20">{svc?.name || s}</span>;
                    })}
                  </div>
                </div>
              </div>

              <div className="mt-2 text-[11px] text-gray-400 bg-[#0a0e1a] rounded px-3 py-2 border-l-2 border-pink-500">
                <strong className="text-gray-300">Strategy:</strong> {op.strategy}
                <br /><strong className="text-gray-300">Next:</strong> {op.nextAction}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
