import { Card } from '../../components/shared/Card';
import { serviceTypes, clients } from '../../data/crmData';
import { Truck, Package, AlertTriangle, Snowflake, Zap, MapPin, Repeat, FileCheck, Box, Train, Maximize } from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  'truck': <Truck size={20} />, 'package': <Package size={20} />, 'alert-triangle': <AlertTriangle size={20} />,
  'thermometer': <Snowflake size={20} />, 'box': <Box size={20} />, 'repeat': <Repeat size={20} />,
  'file-check': <FileCheck size={20} />, 'warehouse': <Box size={20} />, 'map-pin': <MapPin size={20} />,
  'zap': <Zap size={20} />, 'train': <Train size={20} />, 'maximize': <Maximize size={20} />,
};

export function ServiceLines() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-white">Service Lines</h1>
        <p className="text-sm text-gray-400 mt-1">Full service offering for the Mexico - USA - Canada logistics corridor</p>
      </div>

      {/* Service Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {serviceTypes.map(svc => {
          const clientCount = clients.filter(c => c.serviceTypes.includes(svc.id)).length;
          return (
            <div key={svc.id} className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-5 hover:border-blue-500/30 transition-all group">
              <div className="flex items-start justify-between mb-3">
                <div className="p-2.5 rounded-xl" style={{ background: `${svc.color}15` }}>
                  <div style={{ color: svc.color }}>{iconMap[svc.icon] || <Package size={20} />}</div>
                </div>
                <div className="text-right">
                  <span className="text-[10px] px-2 py-0.5 rounded-full font-medium" style={{ background: `${svc.color}20`, color: svc.color }}>
                    {svc.avgMargin}% margin
                  </span>
                </div>
              </div>

              <h3 className="text-[14px] font-semibold text-white mb-1">{svc.name}</h3>
              <p className="text-[11px] text-gray-400 mb-3">{svc.description}</p>

              <div className="space-y-2 mb-3">
                <div>
                  <p className="text-[10px] text-gray-500 font-semibold uppercase mb-1">Corridors</p>
                  <div className="flex flex-wrap gap-1">
                    {svc.corridors.map(c => (
                      <span key={c} className="text-[9px] px-2 py-0.5 rounded-full bg-[#111827] text-gray-400 border border-[#2a3654]">{c}</span>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-[10px] text-gray-500 font-semibold uppercase mb-1">Requirements</p>
                  <div className="flex flex-wrap gap-1">
                    {svc.requirements.map(r => (
                      <span key={r} className="text-[9px] px-2 py-0.5 rounded-full bg-[#0a0e1a] text-gray-500">{r}</span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-[#2a3654] flex items-center justify-between text-[11px]">
                <span className="text-gray-400">{clientCount} active client{clientCount !== 1 ? 's' : ''}</span>
                <span style={{ color: svc.color }} className="font-medium">View Details →</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Additional Opportunities */}
      <Card title="Additional Logistics Opportunities" subtitle="Potential service expansions for the Americas corridor">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { title: 'Nearshoring Support', desc: 'As manufacturers move operations to Mexico, offer end-to-end supply chain solutions from factory to destination across North America.', margin: '25-35%', status: 'High Demand' },
            { title: 'Bonded Warehouse / FTZ', desc: 'Operate foreign trade zone warehouses at key border crossings (Laredo, El Paso) for duty deferral and customs efficiency.', margin: '30-40%', status: 'Strategic' },
            { title: 'Reverse Logistics', desc: 'Returns management and product recall logistics across borders, critical for e-commerce and manufacturing recalls.', margin: '20-28%', status: 'Growing' },
            { title: 'White Glove / High-Value', desc: 'Specialized handling for high-value electronics, art, medical equipment with GPS tracking and dedicated security.', margin: '35-45%', status: 'Premium' },
            { title: 'Cross-Border E-Commerce', desc: 'Small parcel clearance and delivery for MX-US e-commerce, leveraging Section 321 de minimis entries.', margin: '15-25%', status: 'Emerging' },
            { title: 'Agricultural Inspection Prep', desc: 'Pre-inspection, fumigation, and phytosanitary compliance for fresh produce crossing from Mexico to US/Canada.', margin: '28-38%', status: 'Seasonal' },
          ].map(opp => (
            <div key={opp.title} className="bg-[#111827] border border-[#2a3654] rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-[13px] font-semibold text-white">{opp.title}</h4>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-medium">{opp.status}</span>
              </div>
              <p className="text-[11px] text-gray-400 mb-2">{opp.desc}</p>
              <span className="text-[11px] text-emerald-400 font-medium">Est. Margin: {opp.margin}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
