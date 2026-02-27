import { useState } from 'react';
import { Card } from '../../components/shared/Card';
import { drivers, trucks } from '../../data/logisticsData';
import type { DriverStatus } from '../../types/logistics';
import { Users, AlertTriangle, Award } from 'lucide-react';

const statusConfig: Record<DriverStatus, { label: string; color: string; bg: string }> = {
  'driving': { label: 'Driving', color: 'text-blue-400', bg: 'bg-blue-500/20' },
  'on-duty': { label: 'On Duty', color: 'text-purple-400', bg: 'bg-purple-500/20' },
  'sleeper': { label: 'Sleeper', color: 'text-gray-400', bg: 'bg-gray-500/20' },
  'off-duty': { label: 'Off Duty', color: 'text-gray-500', bg: 'bg-gray-600/20' },
  'available': { label: 'Available', color: 'text-emerald-400', bg: 'bg-emerald-500/20' },
  'on-leave': { label: 'On Leave', color: 'text-amber-400', bg: 'bg-amber-500/20' },
};

const countryFlags: Record<string, string> = { MX: '🇲🇽', US: '🇺🇸', CA: '🇨🇦' };

function HoSBar({ label, remaining, total, color }: { label: string; remaining: number; total: number; color: string }) {
  const pct = (remaining / total) * 100;
  return (
    <div>
      <div className="flex items-center justify-between text-[11px] mb-1">
        <span className="text-gray-400">{label}</span>
        <span className={`font-medium ${pct < 20 ? 'text-red-400' : pct < 40 ? 'text-amber-400' : 'text-gray-300'}`}>{remaining.toFixed(1)}h / {total}h</span>
      </div>
      <div className="w-full bg-[#0a0e1a] rounded-full h-2">
        <div className={`h-2 rounded-full ${pct < 20 ? 'bg-red-500' : pct < 40 ? 'bg-amber-500' : color}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

export function DriverManagement() {
  const [selectedDriver, setSelectedDriver] = useState<string | null>(null);
  const selected = selectedDriver ? drivers.find(d => d.id === selectedDriver) : null;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-white">Driver Management & HOS</h2>
        <p className="text-sm text-gray-500">Hours of Service compliance, certifications, and driver profiles</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
        {(Object.keys(statusConfig) as DriverStatus[]).map(status => {
          const count = drivers.filter(d => d.status === status || d.hoursOfService.currentStatus === status).length;
          const cfg = statusConfig[status];
          return (
            <div key={status} className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-3">
              <div className="flex items-center gap-2">
                <div className={`p-1.5 rounded-lg ${cfg.bg}`}><Users size={14} className={cfg.color} /></div>
                <div>
                  <p className="text-lg font-bold text-white">{count}</p>
                  <p className="text-[10px] text-gray-400">{cfg.label}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Driver List */}
        <div className="lg:col-span-2">
          <Card title="Driver Roster" noPadding>
            <div className="overflow-x-auto">
              <table className="w-full text-[12px]">
                <thead>
                  <tr className="border-b border-[#2a3654] text-gray-500 uppercase text-[10px]">
                    <th scope="col" className="text-left py-2.5 px-4">Driver</th>
                    <th scope="col" className="text-left py-2.5 px-3">Status</th>
                    <th scope="col" className="text-left py-2.5 px-3">Truck</th>
                    <th scope="col" className="text-center py-2.5 px-3">HOS Drive</th>
                    <th scope="col" className="text-center py-2.5 px-3">HOS Duty</th>
                    <th scope="col" className="text-center py-2.5 px-3">Safety</th>
                    <th scope="col" className="text-center py-2.5 px-3">Certs</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2a3654]">
                  {drivers.map(driver => {
                    const truck = trucks.find(t => t.id === driver.currentTruckId);
                    const hos = driver.hoursOfService;
                    const drivePct = (hos.drivingHoursRemaining / 11) * 100;
                    const dutyPct = (hos.dutyHoursRemaining / 14) * 100;
                    return (
                      <tr key={driver.id} onClick={() => setSelectedDriver(driver.id)} className="hover:bg-[#1f2a42] cursor-pointer transition-colors">
                        <td className="py-2.5 px-4">
                          <div>
                            <span className="text-white font-medium">{driver.firstName} {driver.lastName}</span>
                            <p className="text-[10px] text-gray-500">{countryFlags[driver.country]} {driver.homeBase}</p>
                          </div>
                        </td>
                        <td className="py-2.5 px-3">
                          <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${statusConfig[driver.status].bg} ${statusConfig[driver.status].color}`}>
                            {statusConfig[driver.status].label}
                          </span>
                        </td>
                        <td className="py-2.5 px-3 text-gray-300">{truck?.unitNumber || '—'}</td>
                        <td className="py-2.5 px-3 text-center">
                          <div className="w-12 mx-auto bg-[#0a0e1a] rounded-full h-1.5">
                            <div className={`h-1.5 rounded-full ${drivePct < 20 ? 'bg-red-500' : drivePct < 40 ? 'bg-amber-500' : 'bg-emerald-500'}`} style={{ width: `${drivePct}%` }} />
                          </div>
                          <span className="text-[10px] text-gray-500">{hos.drivingHoursRemaining.toFixed(1)}h</span>
                        </td>
                        <td className="py-2.5 px-3 text-center">
                          <div className="w-12 mx-auto bg-[#0a0e1a] rounded-full h-1.5">
                            <div className={`h-1.5 rounded-full ${dutyPct < 20 ? 'bg-red-500' : dutyPct < 40 ? 'bg-amber-500' : 'bg-blue-500'}`} style={{ width: `${dutyPct}%` }} />
                          </div>
                          <span className="text-[10px] text-gray-500">{hos.dutyHoursRemaining.toFixed(1)}h</span>
                        </td>
                        <td className="py-2.5 px-3 text-center">
                          <span className={`text-[12px] font-semibold ${driver.safetyScore >= 90 ? 'text-emerald-400' : driver.safetyScore >= 80 ? 'text-amber-400' : 'text-red-400'}`}>
                            {driver.safetyScore}
                          </span>
                        </td>
                        <td className="py-2.5 px-3 text-center text-gray-400">{driver.certifications.length}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        {/* Driver Detail */}
        <div>
          {selected ? (
            <Card title={`${selected.firstName} ${selected.lastName}`} subtitle={`${countryFlags[selected.country]} ${selected.homeBase}`}
              badge={<button onClick={() => setSelectedDriver(null)} className="text-[10px] text-gray-400 hover:text-white">✕</button>}>
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <span className={`text-[11px] px-2 py-0.5 rounded-full font-medium ${statusConfig[selected.status].bg} ${statusConfig[selected.status].color}`}>
                    {statusConfig[selected.status].label}
                  </span>
                  <span className="flex items-center gap-1 text-[11px]">
                    <Award size={12} className={selected.safetyScore >= 90 ? 'text-emerald-400' : 'text-amber-400'} />
                    <span className="text-gray-300">Safety: {selected.safetyScore}</span>
                  </span>
                </div>

                <div>
                  <h4 className="text-[11px] font-semibold text-gray-500 uppercase mb-2">Hours of Service</h4>
                  <div className="space-y-2">
                    <HoSBar label="Driving Time" remaining={selected.hoursOfService.drivingHoursRemaining} total={11} color="bg-blue-500" />
                    <HoSBar label="Duty Time" remaining={selected.hoursOfService.dutyHoursRemaining} total={14} color="bg-purple-500" />
                    <HoSBar label="70h Cycle" remaining={selected.hoursOfService.cycleHoursRemaining} total={70} color="bg-cyan-500" />
                  </div>
                  {selected.hoursOfService.breakRequired && (
                    <div className="flex items-center gap-1.5 mt-2 text-[11px] text-amber-400">
                      <AlertTriangle size={12} /> 30-min break required
                    </div>
                  )}
                  {selected.hoursOfService.violationCount > 0 && (
                    <div className="flex items-center gap-1.5 mt-1 text-[11px] text-red-400">
                      <AlertTriangle size={12} /> {selected.hoursOfService.violationCount} violation(s)
                    </div>
                  )}
                </div>

                <div className="space-y-2 text-[12px]">
                  <div className="flex justify-between"><span className="text-gray-400">CDL Number</span><span className="text-white">{selected.cdlNumber}</span></div>
                  <div className="flex justify-between"><span className="text-gray-400">CDL Expiry</span><span className="text-white">{new Date(selected.cdlExpiry).toLocaleDateString()}</span></div>
                  <div className="flex justify-between"><span className="text-gray-400">Total Miles</span><span className="text-white">{selected.totalMiles.toLocaleString()}</span></div>
                  <div className="flex justify-between"><span className="text-gray-400">Hire Date</span><span className="text-white">{new Date(selected.hireDate).toLocaleDateString()}</span></div>
                  <div className="flex justify-between"><span className="text-gray-400">FAST Card</span><span className={selected.fastCard ? 'text-emerald-400' : 'text-gray-500'}>{selected.fastCard ? '✓ Yes' : 'No'}</span></div>
                  <div className="flex justify-between"><span className="text-gray-400">TWIC Card</span><span className={selected.twicCard ? 'text-emerald-400' : 'text-gray-500'}>{selected.twicCard ? '✓ Yes' : 'No'}</span></div>
                  <div className="flex justify-between"><span className="text-gray-400">Hazmat</span><span className={selected.hazmatEndorsement ? 'text-emerald-400' : 'text-gray-500'}>{selected.hazmatEndorsement ? '✓ Yes' : 'No'}</span></div>
                </div>

                <div>
                  <h4 className="text-[11px] font-semibold text-gray-500 uppercase mb-2">Certifications</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selected.certifications.map((cert, i) => (
                      <span key={i} className="text-[10px] px-2 py-1 rounded-lg bg-[#111827] border border-[#2a3654] text-gray-300">{cert}</span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-[11px] font-semibold text-gray-500 uppercase mb-2">Endorsements</h4>
                  <div className="flex gap-2">
                    {selected.endorsements.map((e, i) => (
                      <span key={i} className="text-[11px] w-7 h-7 rounded-lg bg-blue-500/10 text-blue-400 font-bold flex items-center justify-center">{e}</span>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          ) : (
            <Card title="HOS Summary">
              <div className="space-y-3">
                {drivers.filter(d => d.hoursOfService.drivingHoursRemaining < 4 || d.hoursOfService.breakRequired).map(d => (
                  <div key={d.id} className="bg-[#111827] rounded-lg p-3">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[12px] font-medium text-white">{d.firstName} {d.lastName}</span>
                      <AlertTriangle size={14} className={d.hoursOfService.drivingHoursRemaining < 2 ? 'text-red-400' : 'text-amber-400'} />
                    </div>
                    <div className="text-[11px] text-gray-400">
                      {d.hoursOfService.drivingHoursRemaining < 2 && <p className="text-red-400">Low drive time: {d.hoursOfService.drivingHoursRemaining}h remaining</p>}
                      {d.hoursOfService.breakRequired && <p className="text-amber-400">30-minute break required</p>}
                    </div>
                  </div>
                ))}
                {drivers.filter(d => d.hoursOfService.drivingHoursRemaining < 4 || d.hoursOfService.breakRequired).length === 0 && (
                  <p className="text-[12px] text-gray-500 text-center py-4">All drivers have adequate HOS remaining</p>
                )}
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
