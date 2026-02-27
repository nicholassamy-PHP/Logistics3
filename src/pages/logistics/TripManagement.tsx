import { useState } from 'react';
import { Card } from '../../components/shared/Card';
import { trips, trucks, drivers } from '../../data/logisticsData';
import type { TripStatus } from '../../types/logistics';
import { MapPin, Package, FileText, ChevronDown, ChevronUp } from 'lucide-react';

const statusConfig: Record<TripStatus, { label: string; color: string; bg: string }> = {
  'planned': { label: 'Planned', color: 'text-gray-400', bg: 'bg-gray-500/20' },
  'in-progress': { label: 'In Progress', color: 'text-blue-400', bg: 'bg-blue-500/20' },
  'at-border': { label: 'At Border', color: 'text-amber-400', bg: 'bg-amber-500/20' },
  'delayed': { label: 'Delayed', color: 'text-red-400', bg: 'bg-red-500/20' },
  'completed': { label: 'Completed', color: 'text-emerald-400', bg: 'bg-emerald-500/20' },
  'cancelled': { label: 'Cancelled', color: 'text-gray-500', bg: 'bg-gray-600/20' },
};

export function TripManagement() {
  const [filterStatus, setFilterStatus] = useState<TripStatus | 'all'>('all');
  const [expandedTrip, setExpandedTrip] = useState<string | null>(null);

  const filteredTrips = filterStatus === 'all' ? trips : trips.filter(t => t.status === filterStatus);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-white">Trip Management</h1>
          <p className="text-sm text-gray-400 mt-1">Track shipments from origin to destination</p>
        </div>
        <div className="flex items-center gap-3 text-[12px]">
          <div className="bg-[#1a2235] border border-[#2a3654] rounded-lg px-3 py-2 flex items-center gap-4">
            <span className="text-gray-400">Active: <strong className="text-blue-400">{trips.filter(t => t.status === 'in-progress').length}</strong></span>
            <span className="text-gray-400">At Border: <strong className="text-amber-400">{trips.filter(t => t.status === 'at-border').length}</strong></span>
            <span className="text-gray-400">Completed: <strong className="text-emerald-400">{trips.filter(t => t.status === 'completed').length}</strong></span>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-2 flex-wrap">
        {['all', ...Object.keys(statusConfig)].map(status => {
          const s = status as TripStatus | 'all';
          const count = s === 'all' ? trips.length : trips.filter(t => t.status === s).length;
          if (count === 0 && s !== 'all') return null;
          return (
            <button key={s} onClick={() => setFilterStatus(s)}
              className={`px-3 py-1.5 rounded-lg text-[12px] font-medium transition-colors ${
                filterStatus === s ? 'bg-blue-500/20 text-blue-400' : 'bg-[#1a2235] text-gray-400 hover:text-gray-200'
              }`}>
              {s === 'all' ? 'All' : statusConfig[s as TripStatus].label} ({count})
            </button>
          );
        })}
      </div>

      {/* Trip List */}
      <div className="space-y-3">
        {filteredTrips.map(trip => {
          const driver = drivers.find(d => d.id === trip.driverId);
          const truck = trucks.find(t => t.id === trip.truckId);
          const progress = trip.totalDistance > 0 ? Math.round((trip.completedDistance / trip.totalDistance) * 100) : 0;
          const isExpanded = expandedTrip === trip.id;
          const profit = trip.totalRevenue - trip.totalCost;
          const margin = trip.totalRevenue > 0 ? ((profit / trip.totalRevenue) * 100).toFixed(1) : '0';

          return (
            <Card key={trip.id} className="overflow-hidden">
              <div>
                {/* Header Row */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold text-blue-400">{trip.tripNumber}</span>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${statusConfig[trip.status].bg} ${statusConfig[trip.status].color}`}>
                      {statusConfig[trip.status].label}
                    </span>
                    {trip.cargo.hazmatClass && <span className="text-[10px] px-2 py-0.5 rounded-full bg-red-500/20 text-red-400 font-medium">HAZMAT</span>}
                    {trip.cargo.oversizePermit && <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-400 font-medium">OVERSIZE</span>}
                    {trip.cargo.temperature && <span className="text-[10px] px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-400 font-medium">REEFER</span>}
                  </div>
                  <button onClick={() => setExpandedTrip(isExpanded ? null : trip.id)} className="text-gray-400 hover:text-white transition-colors">
                    {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </button>
                </div>

                {/* Route */}
                <div className="flex items-center gap-2 mb-3">
                  <MapPin size={14} className="text-emerald-400 shrink-0" />
                  <div className="flex items-center gap-2 text-[12px]">
                    <span className="text-white font-medium">{trip.origin.city}, {trip.origin.country}</span>
                    <span className="text-gray-500">→</span>
                    <span className="text-white font-medium">{trip.destination.city}, {trip.destination.country}</span>
                  </div>
                </div>

                {/* Quick Info Row */}
                <div className="flex flex-wrap items-center gap-4 text-[11px] text-gray-400 mb-3">
                  <span>🚛 {truck?.unitNumber || '—'}</span>
                  <span>👤 {driver ? `${driver.firstName} ${driver.lastName}` : '—'}</span>
                  <span><Package size={11} className="inline" /> {trip.cargo.commodity}</span>
                  <span>{trip.cargo.weight.toLocaleString()} kg</span>
                  <span>{trip.totalDistance} km</span>
                </div>

                {/* Progress Bar */}
                <div className="flex items-center gap-3 mb-3">
                  <div className="flex-1 bg-[#0a0e1a] rounded-full h-2.5">
                    <div className={`h-2.5 rounded-full transition-all ${trip.status === 'completed' ? 'bg-emerald-500' : 'bg-blue-500'}`} style={{ width: `${progress}%` }} />
                  </div>
                  <span className="text-[12px] text-gray-400 font-medium shrink-0">{progress}%</span>
                </div>

                {/* Timing & Revenue */}
                <div className="flex flex-wrap items-center justify-between gap-4 text-[11px]">
                  <div className="flex items-center gap-4">
                    <div>
                      <span className="text-gray-500">Departure: </span>
                      <span className="text-gray-300">{trip.actualDeparture ? new Date(trip.actualDeparture).toLocaleString() : new Date(trip.scheduledDeparture).toLocaleString()}</span>
                    </div>
                    <div>
                      <span className="text-gray-500">ETA: </span>
                      <span className="text-gray-300">{trip.estimatedArrival ? new Date(trip.estimatedArrival).toLocaleString() : new Date(trip.scheduledArrival).toLocaleString()}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-emerald-400 font-semibold">${trip.totalRevenue.toLocaleString()}</span>
                    <span className="text-gray-500">Cost: ${trip.totalCost.toLocaleString()}</span>
                    <span className={`font-medium ${Number(margin) > 30 ? 'text-emerald-400' : Number(margin) > 15 ? 'text-amber-400' : 'text-red-400'}`}>{margin}% margin</span>
                  </div>
                </div>

                {/* Expanded Details */}
                {isExpanded && (
                  <div className="mt-4 pt-4 border-t border-[#2a3654] space-y-4">
                    {/* Timeline */}
                    <div>
                      <h4 className="text-[12px] font-semibold text-gray-300 mb-3">Trip Timeline</h4>
                      <div className="space-y-3">
                        {trip.stops.map((stop, i) => (
                          <div key={stop.id} className="flex items-start gap-3">
                            <div className="flex flex-col items-center">
                              <div className={`w-3 h-3 rounded-full border-2 ${
                                stop.status === 'completed' ? 'bg-emerald-500 border-emerald-500' :
                                stop.status === 'in-progress' ? 'bg-blue-500 border-blue-500' :
                                'bg-transparent border-gray-500'
                              }`} />
                              {i < trip.stops.length - 1 && <div className="w-0.5 h-8 bg-[#2a3654] mt-1" />}
                            </div>
                            <div className="flex-1 -mt-0.5">
                              <div className="flex items-center gap-2">
                                <span className={`text-[11px] font-semibold uppercase ${
                                  stop.type === 'border' ? 'text-amber-400' :
                                  stop.type === 'fuel' ? 'text-cyan-400' :
                                  stop.type === 'rest' ? 'text-purple-400' :
                                  'text-gray-300'
                                }`}>{stop.type}</span>
                                <span className="text-[11px] text-gray-400">{stop.location.city}, {stop.location.country}</span>
                                {stop.waitTime && <span className="text-[10px] text-amber-400">⏱ {stop.waitTime} min wait</span>}
                              </div>
                              <div className="text-[10px] text-gray-500 mt-0.5">
                                {stop.actualArrival ? `Arrived: ${new Date(stop.actualArrival).toLocaleString()}` : `ETA: ${new Date(stop.scheduledArrival).toLocaleString()}`}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Border Crossings */}
                    {trip.borderCrossings.length > 0 && (
                      <div>
                        <h4 className="text-[12px] font-semibold text-gray-300 mb-2">Border Crossings</h4>
                        {trip.borderCrossings.map((bc, i) => (
                          <div key={i} className="bg-[#111827] rounded-lg p-3 text-[11px]">
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-amber-400 font-semibold">{bc.crossing}</span>
                              <span className={`px-2 py-0.5 rounded-full font-medium ${
                                bc.status === 'cleared' ? 'bg-emerald-500/20 text-emerald-400' :
                                bc.status === 'in-progress' ? 'bg-blue-500/20 text-blue-400' :
                                bc.status === 'held' ? 'bg-red-500/20 text-red-400' :
                                'bg-gray-500/20 text-gray-400'
                              }`}>{bc.status}</span>
                            </div>
                            <div className="flex gap-4 text-gray-400">
                              <span>Direction: {bc.direction}</span>
                              {bc.waitTime && <span>Wait: {bc.waitTime} min</span>}
                              {bc.customsBroker && <span>Broker: {bc.customsBroker}</span>}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Documents */}
                    <div>
                      <h4 className="text-[12px] font-semibold text-gray-300 mb-2">Documents</h4>
                      <div className="flex flex-wrap gap-2">
                        {trip.documents.map((doc, i) => (
                          <span key={i} className={`text-[10px] px-2 py-1 rounded-lg border ${
                            doc.status === 'approved' ? 'border-emerald-500/30 text-emerald-400 bg-emerald-500/5' :
                            doc.status === 'submitted' ? 'border-blue-500/30 text-blue-400 bg-blue-500/5' :
                            doc.status === 'rejected' ? 'border-red-500/30 text-red-400 bg-red-500/5' :
                            'border-gray-500/30 text-gray-400 bg-gray-500/5'
                          }`}>
                            <FileText size={10} className="inline mr-1" />{doc.type}: {doc.number}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Cargo */}
                    <div className="bg-[#111827] rounded-lg p-3">
                      <h4 className="text-[12px] font-semibold text-gray-300 mb-2">Cargo Details</h4>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-[11px]">
                        <div><span className="text-gray-500">Description:</span> <span className="text-gray-300 block">{trip.cargo.description}</span></div>
                        <div><span className="text-gray-500">Weight:</span> <span className="text-gray-300 block">{trip.cargo.weight.toLocaleString()} kg</span></div>
                        <div><span className="text-gray-500">Pieces:</span> <span className="text-gray-300 block">{trip.cargo.pieces}</span></div>
                        <div><span className="text-gray-500">Value:</span> <span className="text-gray-300 block">${trip.cargo.value.toLocaleString()}</span></div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
