import { Card } from '../../components/shared/Card';
import { dispatchLoads, drivers, trucks } from '../../data/logisticsData';
import { Package, MapPin, Clock } from 'lucide-react';

const serviceColors: Record<string, { color: string; bg: string; label: string }> = {
  'ftl': { color: 'text-blue-400', bg: 'bg-blue-500/20', label: 'FTL' },
  'ltl': { color: 'text-purple-400', bg: 'bg-purple-500/20', label: 'LTL' },
  'oversize': { color: 'text-amber-400', bg: 'bg-amber-500/20', label: 'Oversize' },
  'hazmat': { color: 'text-red-400', bg: 'bg-red-500/20', label: 'Hazmat' },
  'reefer': { color: 'text-cyan-400', bg: 'bg-cyan-500/20', label: 'Reefer' },
  'expedited': { color: 'text-pink-400', bg: 'bg-pink-500/20', label: 'Expedited' },
};

const priorityColors: Record<string, { color: string; bg: string }> = {
  'standard': { color: 'text-gray-400', bg: 'bg-gray-500/20' },
  'expedited': { color: 'text-amber-400', bg: 'bg-amber-500/20' },
  'critical': { color: 'text-red-400', bg: 'bg-red-500/20' },
};

const availableDrivers = drivers.filter(d => d.status === 'available');
const availableTrucks = trucks.filter(t => t.status === 'available');

export function DispatchBoard() {
  const openLoads = dispatchLoads.filter(l => l.status === 'available');
  const assignedLoads = dispatchLoads.filter(l => l.status === 'assigned');

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-white">Dispatch Board</h1>
          <p className="text-sm text-gray-400 mt-1">Load matching, assignment, and dispatch operations</p>
        </div>
        <div className="flex gap-3 text-[12px]">
          <div className="bg-[#1a2235] border border-[#2a3654] rounded-lg px-3 py-2 flex items-center gap-3">
            <span className="text-gray-400">Open: <strong className="text-amber-400">{openLoads.length}</strong></span>
            <span className="text-gray-400">Assigned: <strong className="text-blue-400">{assignedLoads.length}</strong></span>
            <span className="text-gray-400">Drivers Ready: <strong className="text-emerald-400">{availableDrivers.length}</strong></span>
            <span className="text-gray-400">Trucks Ready: <strong className="text-emerald-400">{availableTrucks.length}</strong></span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Open Loads */}
        <div className="lg:col-span-2">
          <Card title="Load Board" subtitle={`${dispatchLoads.length} loads`} noPadding>
            <div className="divide-y divide-[#2a3654]">
              {dispatchLoads.map(load => {
                const svcCfg = serviceColors[load.serviceType] || serviceColors['ftl'];
                const priCfg = priorityColors[load.priority];
                const driver = load.assignedDriverId ? drivers.find(d => d.id === load.assignedDriverId) : null;
                const truck = load.assignedTruckId ? trucks.find(t => t.id === load.assignedTruckId) : null;

                return (
                  <div key={load.id} className="p-4 hover:bg-[#1f2a42] transition-colors">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-[12px] font-bold text-white">{load.loadNumber}</span>
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${svcCfg.bg} ${svcCfg.color}`}>{svcCfg.label}</span>
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${priCfg.bg} ${priCfg.color}`}>{load.priority}</span>
                        {load.status === 'assigned' && <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-400 font-medium">Assigned</span>}
                        {load.status === 'available' && <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-medium">Open</span>}
                      </div>
                      <span className="text-[14px] font-bold text-emerald-400">
                        ${load.rateType === 'flat' ? load.rate.toLocaleString() : `${load.rate.toFixed(2)}/mi`}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 mb-2 text-[12px]">
                      <MapPin size={13} className="text-emerald-400 shrink-0" />
                      <span className="text-white">{load.origin.city}, {load.origin.country}</span>
                      <span className="text-gray-500">→</span>
                      <span className="text-white">{load.destination.city}, {load.destination.country}</span>
                      <span className="text-gray-500 ml-2">{load.distance.toLocaleString()} km</span>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-[11px] text-gray-400">
                      <span><Package size={11} className="inline" /> {load.commodity}</span>
                      <span>{load.weight.toLocaleString()} kg</span>
                      <span><Clock size={11} className="inline" /> {new Date(load.pickupDate).toLocaleDateString()} → {new Date(load.deliveryDate).toLocaleDateString()}</span>
                      {driver && <span className="text-blue-400">👤 {driver.firstName} {driver.lastName}</span>}
                      {truck && <span className="text-blue-400">🚛 {truck.unitNumber}</span>}
                    </div>

                    {load.specialRequirements && load.specialRequirements.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {load.specialRequirements.map((req, i) => (
                          <span key={i} className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">
                            {req}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </Card>
        </div>

        {/* Available Resources */}
        <div className="space-y-4">
          <Card title="Available Drivers">
            {availableDrivers.length > 0 ? (
              <div className="space-y-2">
                {availableDrivers.map(d => (
                  <div key={d.id} className="bg-[#111827] rounded-lg p-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[12px] font-medium text-white">{d.firstName} {d.lastName}</span>
                      <span className="text-[10px] text-emerald-400">Ready</span>
                    </div>
                    <div className="text-[11px] text-gray-400 mt-1">
                      <span>{d.homeBase}</span> • <span>Drive: {d.hoursOfService.drivingHoursRemaining}h</span>
                    </div>
                    <div className="flex gap-1 mt-1">
                      {d.endorsements.map(e => (
                        <span key={e} className="text-[9px] px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-400">{e}</span>
                      ))}
                      {d.hazmatEndorsement && <span className="text-[9px] px-1.5 py-0.5 rounded bg-red-500/10 text-red-400">HAZMAT</span>}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-[12px] text-gray-500 text-center py-4">No available drivers</p>
            )}
          </Card>

          <Card title="Available Trucks">
            {availableTrucks.length > 0 ? (
              <div className="space-y-2">
                {availableTrucks.map(t => (
                  <div key={t.id} className="bg-[#111827] rounded-lg p-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[12px] font-medium text-white">{t.unitNumber}</span>
                      <span className="text-[10px] capitalize text-gray-400">{t.type.replace('-', ' ')}</span>
                    </div>
                    <div className="text-[11px] text-gray-400 mt-1">
                      <span>{t.currentCity}</span> • <span>Fuel: {t.fuelLevel}%</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-[12px] text-gray-500 text-center py-4">No available trucks</p>
            )}
          </Card>

          <Card title="Quick Stats">
            <div className="space-y-2 text-[12px]">
              <div className="flex justify-between"><span className="text-gray-400">Total Load Value</span><span className="text-emerald-400 font-semibold">${dispatchLoads.reduce((s, l) => s + (l.rateType === 'flat' ? l.rate : l.rate * l.distance), 0).toLocaleString()}</span></div>
              <div className="flex justify-between"><span className="text-gray-400">Avg Rate/Mile</span><span className="text-white">${(dispatchLoads.reduce((s, l) => s + (l.rateType === 'flat' ? l.rate / l.distance : l.rate), 0) / dispatchLoads.length).toFixed(2)}</span></div>
              <div className="flex justify-between"><span className="text-gray-400">Critical Loads</span><span className="text-red-400 font-medium">{dispatchLoads.filter(l => l.priority === 'critical').length}</span></div>
              <div className="flex justify-between"><span className="text-gray-400">Cross-Border</span><span className="text-amber-400">{dispatchLoads.filter(l => l.origin.country !== l.destination.country).length}</span></div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
