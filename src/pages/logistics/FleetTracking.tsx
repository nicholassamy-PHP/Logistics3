import { useState } from 'react';
import { Card } from '../../components/shared/Card';
import { trucks } from '../../data/logisticsData';
import type { TruckStatus } from '../../types/logistics';
import { Truck, Fuel, Thermometer } from 'lucide-react';

const statusConfig: Record<TruckStatus, { label: string; color: string; bg: string }> = {
  'in-transit': { label: 'In Transit', color: 'text-blue-400', bg: 'bg-blue-500/20' },
  'at-rest': { label: 'At Rest', color: 'text-gray-400', bg: 'bg-gray-500/20' },
  'loading': { label: 'Loading', color: 'text-purple-400', bg: 'bg-purple-500/20' },
  'unloading': { label: 'Unloading', color: 'text-purple-400', bg: 'bg-purple-500/20' },
  'at-border': { label: 'At Border', color: 'text-amber-400', bg: 'bg-amber-500/20' },
  'maintenance': { label: 'Maintenance', color: 'text-red-400', bg: 'bg-red-500/20' },
  'available': { label: 'Available', color: 'text-emerald-400', bg: 'bg-emerald-500/20' },
  'fuel-stop': { label: 'Fuel Stop', color: 'text-cyan-400', bg: 'bg-cyan-500/20' },
};

const countryFlags: Record<string, string> = { MX: '🇲🇽', US: '🇺🇸', CA: '🇨🇦' };

export function FleetTracking() {
  const [filterStatus, setFilterStatus] = useState<TruckStatus | 'all'>('all');
  const [selectedTruck, setSelectedTruck] = useState<string | null>(null);

  const filteredTrucks = filterStatus === 'all' ? trucks : trucks.filter(t => t.status === filterStatus);
  const selected = selectedTruck ? trucks.find(t => t.id === selectedTruck) : null;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-white">Fleet Tracking</h1>
        <p className="text-sm text-gray-400 mt-1">Real-time GPS tracking of all fleet vehicles</p>
      </div>

      {/* Status Filters */}
      <div className="flex flex-wrap gap-2">
        <button onClick={() => setFilterStatus('all')} className={`px-3 py-1.5 rounded-lg text-[12px] font-medium transition-colors ${filterStatus === 'all' ? 'bg-blue-500/20 text-blue-400' : 'bg-[#1a2235] text-gray-400 hover:text-gray-200'}`}>
          All ({trucks.length})
        </button>
        {(Object.keys(statusConfig) as TruckStatus[]).map(status => {
          const count = trucks.filter(t => t.status === status).length;
          if (count === 0) return null;
          const cfg = statusConfig[status];
          return (
            <button key={status} onClick={() => setFilterStatus(status)} className={`px-3 py-1.5 rounded-lg text-[12px] font-medium transition-colors ${filterStatus === status ? `${cfg.bg} ${cfg.color}` : 'bg-[#1a2235] text-gray-400 hover:text-gray-200'}`}>
              {cfg.label} ({count})
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Fleet Map Placeholder */}
        <div className="lg:col-span-2">
          <Card title="Fleet Map" subtitle="Mexico - USA - Canada Corridor">
            <div className="relative bg-[#0a0e1a] rounded-lg h-[420px] flex items-center justify-center overflow-hidden">
              {/* Stylized map representation */}
              <div className="absolute inset-0 opacity-20">
                <svg viewBox="0 0 800 400" className="w-full h-full">
                  {/* Simplified corridor lines */}
                  <path d="M200,350 L300,250 L400,200 L500,150 L600,100 L650,60" stroke="#3b82f6" strokeWidth="2" fill="none" strokeDasharray="5,5" />
                  <path d="M300,250 L350,200 L450,180 L550,120" stroke="#8b5cf6" strokeWidth="2" fill="none" strokeDasharray="5,5" />
                  <path d="M400,200 L500,220 L600,200" stroke="#10b981" strokeWidth="2" fill="none" strokeDasharray="5,5" />
                  <text x="200" y="370" fill="#94a3b8" fontSize="12">Mexico</text>
                  <text x="400" y="220" fill="#94a3b8" fontSize="12">Texas</text>
                  <text x="600" y="80" fill="#94a3b8" fontSize="12">Canada</text>
                </svg>
              </div>
              {/* Truck dots */}
              {filteredTrucks.map(truck => {
                const cfg = statusConfig[truck.status];
                const x = ((truck.currentPosition.lng + 130) / 80) * 100;
                const y = 100 - ((truck.currentPosition.lat - 15) / 45) * 100;
                return (
                  <div
                    key={truck.id}
                    className={`absolute w-4 h-4 rounded-full ${cfg.bg} border-2 cursor-pointer hover:scale-150 transition-transform z-10`}
                    style={{ left: `${Math.max(5, Math.min(95, x))}%`, top: `${Math.max(5, Math.min(95, y))}%`, borderColor: cfg.color.replace('text-', '').includes('blue') ? '#3b82f6' : cfg.color.replace('text-', '').includes('amber') ? '#f59e0b' : cfg.color.replace('text-', '').includes('emerald') ? '#10b981' : '#64748b' }}
                    onClick={() => setSelectedTruck(truck.id)}
                    title={`${truck.unitNumber} - ${truck.currentCity}`}
                  >
                    {truck.status === 'in-transit' && (
                      <div className="absolute -top-1 -right-1 w-2 h-2 bg-blue-400 rounded-full animate-ping" />
                    )}
                  </div>
                );
              })}
            </div>
          </Card>
        </div>

        {/* Truck Detail / List */}
        <div>
          {selected ? (
            <Card title={`${selected.unitNumber}`} subtitle={`${selected.make} ${selected.model} ${selected.year}`}
              badge={<button onClick={() => setSelectedTruck(null)} className="text-[10px] text-gray-400 hover:text-white">✕ Close</button>}
            >
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <span className={`text-[11px] px-2 py-0.5 rounded-full font-medium ${statusConfig[selected.status].bg} ${statusConfig[selected.status].color}`}>
                    {statusConfig[selected.status].label}
                  </span>
                  <span className="text-[11px] text-gray-500">{countryFlags[selected.currentCountry]} {selected.currentCity}</span>
                </div>
                <div className="space-y-2.5">
                  <div className="flex justify-between text-[12px]">
                    <span className="text-gray-400">Type</span>
                    <span className="text-white capitalize">{selected.type.replace('-', ' ')}</span>
                  </div>
                  <div className="flex justify-between text-[12px]">
                    <span className="text-gray-400">License Plate</span>
                    <span className="text-white">{selected.licensePlate}</span>
                  </div>
                  <div className="flex justify-between text-[12px]">
                    <span className="text-gray-400">Speed</span>
                    <span className="text-white">{selected.currentPosition.speed} km/h</span>
                  </div>
                  <div className="flex justify-between text-[12px]">
                    <span className="text-gray-400">Fuel Level</span>
                    <div className="flex items-center gap-2">
                      <div className="w-16 bg-[#0a0e1a] rounded-full h-2">
                        <div className={`h-2 rounded-full ${selected.fuelLevel > 30 ? 'bg-emerald-500' : selected.fuelLevel > 15 ? 'bg-amber-500' : 'bg-red-500'}`} style={{ width: `${selected.fuelLevel}%` }} />
                      </div>
                      <span className="text-white text-[11px]">{selected.fuelLevel}%</span>
                    </div>
                  </div>
                  <div className="flex justify-between text-[12px]">
                    <span className="text-gray-400">Mileage</span>
                    <span className="text-white">{selected.mileage.toLocaleString()} mi</span>
                  </div>
                  <div className="flex justify-between text-[12px]">
                    <span className="text-gray-400">ELD Connected</span>
                    <span className={selected.eldConnected ? 'text-emerald-400' : 'text-red-400'}>{selected.eldConnected ? 'Yes' : 'No'}</span>
                  </div>
                  {selected.temperatureZone !== undefined && (
                    <div className="flex justify-between text-[12px]">
                      <span className="text-gray-400">Temperature</span>
                      <span className="text-cyan-400 flex items-center gap-1"><Thermometer size={12} /> {selected.temperatureZone}°C</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[12px]">
                    <span className="text-gray-400">Next Maintenance</span>
                    <span className="text-white">{new Date(selected.nextMaintenanceDate).toLocaleDateString()}</span>
                  </div>
                </div>

                <div>
                  <p className="text-[11px] text-gray-500 font-semibold uppercase mb-2">Permits</p>
                  <div className="space-y-1.5">
                    {selected.permits.map((p, i) => (
                      <div key={i} className="flex items-center justify-between text-[11px]">
                        <span className="text-gray-400">{p.type}</span>
                        <span className={p.status === 'valid' ? 'text-emerald-400' : p.status === 'expiring-soon' ? 'text-amber-400' : 'text-red-400'}>
                          {p.status === 'valid' ? '✓' : p.status === 'expiring-soon' ? '⚠' : '✗'} {countryFlags[p.country]}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          ) : (
            <Card title="Fleet List" subtitle={`${filteredTrucks.length} vehicles`} noPadding>
              <div className="divide-y divide-[#2a3654] max-h-[420px] overflow-y-auto">
                {filteredTrucks.map(truck => (
                  <button key={truck.id} onClick={() => setSelectedTruck(truck.id)} className="w-full flex items-center gap-3 px-4 py-3 hover:bg-[#1f2a42] transition-colors text-left">
                    <div className={`p-1.5 rounded-lg ${statusConfig[truck.status].bg}`}>
                      <Truck size={14} className={statusConfig[truck.status].color} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-[12px] font-semibold text-white">{truck.unitNumber}</span>
                        <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${statusConfig[truck.status].bg} ${statusConfig[truck.status].color}`}>
                          {statusConfig[truck.status].label}
                        </span>
                      </div>
                      <p className="text-[11px] text-gray-400 truncate">{countryFlags[truck.currentCountry]} {truck.currentCity}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="flex items-center gap-1 text-[11px] text-gray-500">
                        <Fuel size={10} />
                        <span>{truck.fuelLevel}%</span>
                      </div>
                      {truck.currentPosition.speed > 0 && (
                        <p className="text-[10px] text-blue-400">{truck.currentPosition.speed} km/h</p>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
