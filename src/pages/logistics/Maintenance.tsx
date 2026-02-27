import { Card } from '../../components/shared/Card';
import { maintenanceRecords, trucks } from '../../data/logisticsData';
import { Wrench, Clock, DollarSign, AlertTriangle } from 'lucide-react';

const statusColors: Record<string, { color: string; bg: string }> = {
  'scheduled': { color: 'text-blue-400', bg: 'bg-blue-500/20' },
  'in-progress': { color: 'text-amber-400', bg: 'bg-amber-500/20' },
  'completed': { color: 'text-emerald-400', bg: 'bg-emerald-500/20' },
};

const typeColors: Record<string, string> = {
  'preventive': 'text-blue-400',
  'repair': 'text-red-400',
  'inspection': 'text-purple-400',
  'tire': 'text-amber-400',
  'brake': 'text-red-400',
  'engine': 'text-orange-400',
  'electrical': 'text-cyan-400',
  'body': 'text-gray-400',
};

export function Maintenance() {
  const totalCost = maintenanceRecords.reduce((s, m) => s + m.cost, 0);
  const scheduled = maintenanceRecords.filter(m => m.status === 'scheduled');
  // completed filtered inline
  const trucksNeedingService = trucks.filter(t => {
    const diff = new Date(t.nextMaintenanceDate).getTime() - Date.now();
    return diff < 14 * 24 * 60 * 60 * 1000;
  });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-white">Fleet Maintenance</h2>
        <p className="text-sm text-gray-500">Preventive maintenance, repairs, and service scheduling</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-purple-500/10"><Wrench size={18} className="text-purple-400" /></div>
            <div><p className="text-xl font-bold text-white">{maintenanceRecords.length}</p><p className="text-[10px] text-gray-400">Total Records</p></div>
          </div>
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-blue-500/10"><Clock size={18} className="text-blue-400" /></div>
            <div><p className="text-xl font-bold text-white">{scheduled.length}</p><p className="text-[10px] text-gray-400">Scheduled</p></div>
          </div>
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-amber-500/10"><AlertTriangle size={18} className="text-amber-400" /></div>
            <div><p className="text-xl font-bold text-white">{trucksNeedingService.length}</p><p className="text-[10px] text-gray-400">Due Soon</p></div>
          </div>
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-emerald-500/10"><DollarSign size={18} className="text-emerald-400" /></div>
            <div><p className="text-xl font-bold text-white">${(totalCost / 1000).toFixed(1)}K</p><p className="text-[10px] text-gray-400">Total Spend</p></div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <Card title="Maintenance History" noPadding>
            <div className="overflow-x-auto">
              <table className="w-full text-[12px]">
                <thead>
                  <tr className="border-b border-[#2a3654] text-gray-500 uppercase text-[10px]">
                    <th scope="col" className="text-left py-2.5 px-4">Date</th>
                    <th scope="col" className="text-left py-2.5 px-3">Truck</th>
                    <th scope="col" className="text-left py-2.5 px-3">Type</th>
                    <th scope="col" className="text-left py-2.5 px-3">Description</th>
                    <th scope="col" className="text-right py-2.5 px-3">Cost</th>
                    <th scope="col" className="text-center py-2.5 px-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2a3654]">
                  {maintenanceRecords.map(record => {
                    const truck = trucks.find(t => t.id === record.truckId);
                    const stCfg = statusColors[record.status];
                    return (
                      <tr key={record.id} className="hover:bg-[#1f2a42]">
                        <td className="py-2.5 px-4 text-gray-300">{new Date(record.date).toLocaleDateString()}</td>
                        <td className="py-2.5 px-3 text-white font-medium">{truck?.unitNumber}</td>
                        <td className="py-2.5 px-3"><span className={`capitalize font-medium ${typeColors[record.type] || 'text-gray-400'}`}>{record.type}</span></td>
                        <td className="py-2.5 px-3 text-gray-400 max-w-xs truncate">{record.description}</td>
                        <td className="py-2.5 px-3 text-right text-emerald-400 font-medium">${record.cost.toLocaleString()}</td>
                        <td className="py-2.5 px-3 text-center"><span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${stCfg.bg} ${stCfg.color}`}>{record.status}</span></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        <div className="space-y-4">
          <Card title="Upcoming Service" subtitle="Due within 14 days">
            <div className="space-y-2">
              {trucksNeedingService.map(truck => {
                const daysUntil = Math.ceil((new Date(truck.nextMaintenanceDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
                return (
                  <div key={truck.id} className="bg-[#111827] rounded-lg p-3">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[12px] font-medium text-white">{truck.unitNumber}</span>
                      <span className={`text-[11px] font-medium ${daysUntil < 7 ? 'text-red-400' : 'text-amber-400'}`}>{daysUntil}d</span>
                    </div>
                    <div className="text-[11px] text-gray-400">
                      <p>{truck.make} {truck.model} • {truck.mileage.toLocaleString()} mi</p>
                      <p>Due: {new Date(truck.nextMaintenanceDate).toLocaleDateString()}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>

          <Card title="Cost Breakdown">
            <div className="space-y-2 text-[12px]">
              {['preventive', 'tire', 'brake', 'inspection', 'engine'].map(type => {
                const cost = maintenanceRecords.filter(m => m.type === type).reduce((s, m) => s + m.cost, 0);
                const pct = totalCost > 0 ? ((cost / totalCost) * 100).toFixed(0) : '0';
                return (
                  <div key={type}>
                    <div className="flex justify-between mb-1">
                      <span className={`capitalize ${typeColors[type]}`}>{type}</span>
                      <span className="text-gray-300">${cost.toLocaleString()} ({pct}%)</span>
                    </div>
                    <div className="bg-[#0a0e1a] rounded-full h-1.5">
                      <div className="h-1.5 rounded-full bg-purple-500" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
