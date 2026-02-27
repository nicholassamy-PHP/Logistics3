import { Card } from '../../components/shared/Card';
import { complianceItems } from '../../data/logisticsData';
import { Shield, AlertTriangle, Clock, CheckCircle, FileText } from 'lucide-react';

const countryFlags: Record<string, string> = { MX: '🇲🇽', US: '🇺🇸', CA: '🇨🇦' };

const statusColors: Record<string, { color: string; bg: string }> = {
  'valid': { color: 'text-emerald-400', bg: 'bg-emerald-500/20' },
  'expiring-soon': { color: 'text-amber-400', bg: 'bg-amber-500/20' },
  'expired': { color: 'text-red-400', bg: 'bg-red-500/20' },
  'pending-renewal': { color: 'text-blue-400', bg: 'bg-blue-500/20' },
};

export function Compliance() {
  const valid = complianceItems.filter(c => c.status === 'valid').length;
  const expiring = complianceItems.filter(c => c.status === 'expiring-soon').length;
  const expired = complianceItems.filter(c => c.status === 'expired').length;
  const pending = complianceItems.filter(c => c.status === 'pending-renewal').length;
  const totalRenewalCost = complianceItems.reduce((s, c) => s + (c.renewalCost || 0), 0);

  const regulatoryFrameworks = [
    { name: 'FMCSA (US)', items: ['MC Authority', 'DOT Number', 'USDOT Registration', 'UCR Filing', 'Biennial Update'], status: 'compliant', color: 'text-emerald-400' },
    { name: 'SCT (Mexico)', items: ['Permiso de Autotransporte', 'NOM Compliance', 'SAT Registration', 'Pedimento Filing'], status: 'compliant', color: 'text-emerald-400' },
    { name: 'Transport Canada', items: ['NSC Registration', 'FAST Enrollment', 'Provincial Permits', 'IRP/IFTA Canada'], status: 'compliant', color: 'text-emerald-400' },
    { name: 'CTPAT', items: ['Supply Chain Security', 'Risk Assessment', 'Annual Review', 'Tier 2 Benefits'], status: 'compliant', color: 'text-emerald-400' },
    { name: 'USMCA/CUSMA', items: ['Rules of Origin', 'Certificate of Origin', 'Duty Determination', 'Record Keeping'], status: 'active', color: 'text-blue-400' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-white">Cross-Border Compliance</h2>
        <p className="text-sm text-gray-500">Permits, licenses, certifications, and regulatory compliance for MX-US-CA corridor</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-emerald-500/10"><CheckCircle size={18} className="text-emerald-400" /></div>
            <div><p className="text-xl font-bold text-white">{valid}</p><p className="text-[10px] text-gray-400">Valid</p></div>
          </div>
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-amber-500/10"><AlertTriangle size={18} className="text-amber-400" /></div>
            <div><p className="text-xl font-bold text-white">{expiring}</p><p className="text-[10px] text-gray-400">Expiring Soon</p></div>
          </div>
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-red-500/10"><Shield size={18} className="text-red-400" /></div>
            <div><p className="text-xl font-bold text-white">{expired}</p><p className="text-[10px] text-gray-400">Expired</p></div>
          </div>
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-blue-500/10"><Clock size={18} className="text-blue-400" /></div>
            <div><p className="text-xl font-bold text-white">{pending}</p><p className="text-[10px] text-gray-400">Pending Renewal</p></div>
          </div>
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-purple-500/10"><FileText size={18} className="text-purple-400" /></div>
            <div><p className="text-xl font-bold text-white">${(totalRenewalCost / 1000).toFixed(1)}K</p><p className="text-[10px] text-gray-400">Renewal Costs</p></div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Compliance Items */}
        <div className="lg:col-span-2">
          <Card title="Compliance Items" subtitle={`${complianceItems.length} tracked items`} noPadding>
            <div className="overflow-x-auto">
              <table className="w-full text-[12px]">
                <thead>
                  <tr className="border-b border-[#2a3654] text-gray-500 uppercase text-[10px]">
                    <th scope="col" className="text-left py-2.5 px-4">Item</th>
                    <th scope="col" className="text-left py-2.5 px-3">Entity</th>
                    <th scope="col" className="text-center py-2.5 px-3">Country</th>
                    <th scope="col" className="text-left py-2.5 px-3">Expiry</th>
                    <th scope="col" className="text-center py-2.5 px-3">Days Left</th>
                    <th scope="col" className="text-center py-2.5 px-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2a3654]">
                  {complianceItems.sort((a, b) => a.daysUntilExpiry - b.daysUntilExpiry).map(item => {
                    const stCfg = statusColors[item.status];
                    return (
                      <tr key={item.id} className="hover:bg-[#1f2a42]">
                        <td className="py-2.5 px-4">
                          <span className="text-white font-medium">{item.name}</span>
                          <p className="text-[10px] text-gray-500">{item.number}</p>
                        </td>
                        <td className="py-2.5 px-3 text-gray-400 capitalize">{item.entity} {item.entityId !== 'NEO' ? `(${item.entityId})` : ''}</td>
                        <td className="py-2.5 px-3 text-center">{countryFlags[item.country]}</td>
                        <td className="py-2.5 px-3 text-gray-300">{new Date(item.expiryDate).toLocaleDateString()}</td>
                        <td className="py-2.5 px-3 text-center">
                          <span className={`font-medium ${item.daysUntilExpiry < 60 ? 'text-red-400' : item.daysUntilExpiry < 120 ? 'text-amber-400' : 'text-gray-300'}`}>
                            {item.daysUntilExpiry}
                          </span>
                        </td>
                        <td className="py-2.5 px-3 text-center">
                          <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${stCfg.bg} ${stCfg.color}`}>{item.status}</span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        {/* Regulatory Frameworks */}
        <div>
          <Card title="Regulatory Frameworks" subtitle="MX-US-CA Corridor">
            <div className="space-y-3">
              {regulatoryFrameworks.map(fw => (
                <div key={fw.name} className="bg-[#111827] rounded-lg p-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[12px] font-semibold text-white">{fw.name}</span>
                    <span className={`text-[10px] ${fw.color} font-medium capitalize`}>{fw.status}</span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {fw.items.map(item => (
                      <span key={item} className="text-[9px] px-2 py-0.5 rounded bg-[#0a0e1a] text-gray-400 border border-[#2a3654]">{item}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
