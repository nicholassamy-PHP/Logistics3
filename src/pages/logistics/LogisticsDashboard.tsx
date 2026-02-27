import { Card } from '../../components/shared/Card';
import { logisticsKPIs, trucks, trips } from '../../data/logisticsData';
import {
  Truck, MapPin, Clock, Fuel, DollarSign, AlertTriangle, Shield,
  Package, CheckCircle,
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const kpis = logisticsKPIs;

const truckStatusData = [
  { name: 'In Transit', value: kpis.trucksInTransit, color: '#3b82f6' },
  { name: 'Available', value: kpis.trucksAvailable, color: '#10b981' },
  { name: 'At Border', value: kpis.trucksAtBorder, color: '#f59e0b' },
  { name: 'Loading', value: 1, color: '#8b5cf6' },
  { name: 'At Rest', value: 1, color: '#64748b' },
  { name: 'Fuel Stop', value: 1, color: '#06b6d4' },
];

const revenueByLane = [
  { lane: 'MX→US', revenue: 185400, trips: 42 },
  { lane: 'US→CA', revenue: 64200, trips: 18 },
  { lane: 'US→MX', revenue: 22800, trips: 8 },
  { lane: 'CA→US', revenue: 13000, trips: 5 },
];

const weeklyPerformance = [
  { week: 'W1', revenue: 62400, expenses: 38200, profit: 24200 },
  { week: 'W2', revenue: 71800, expenses: 41500, profit: 30300 },
  { week: 'W3', revenue: 78200, expenses: 44100, profit: 34100 },
  { week: 'W4', revenue: 73000, expenses: 44400, profit: 28600 },
];

function KPITile({ icon, label, value, sub, color }: { icon: React.ReactNode; label: string; value: string; sub?: string; color: string }) {
  return (
    <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-4 hover:border-blue-500/30 transition-colors">
      <div className="flex items-center gap-3">
        <div className={`p-2 rounded-lg ${color}`}>{icon}</div>
        <div>
          <p className="text-xl font-bold text-white">{value}</p>
          <p className="text-[11px] text-gray-400">{label}</p>
          {sub && <p className="text-[10px] text-gray-500 mt-0.5">{sub}</p>}
        </div>
      </div>
    </div>
  );
}

export function LogisticsDashboard() {
  const activeTrips = trips.filter(t => t.status === 'in-progress' || t.status === 'at-border');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-white">Logistics Command Center</h1>
        <p className="text-sm text-gray-400 mt-1">Real-time overview of fleet, operations, and performance</p>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3">
        <KPITile icon={<Truck size={18} />} label="Active Trips" value={String(kpis.activeTrips)} sub={`${kpis.trucksInTransit} in transit`} color="bg-blue-500/10 text-blue-400" />
        <KPITile icon={<CheckCircle size={18} />} label="On-Time Rate" value={`${kpis.onTimeDeliveryRate}%`} sub="Last 30 days" color="bg-emerald-500/10 text-emerald-400" />
        <KPITile icon={<Clock size={18} />} label="Avg Border Wait" value={`${kpis.avgBorderWaitTime} min`} sub="Today" color="bg-amber-500/10 text-amber-400" />
        <KPITile icon={<DollarSign size={18} />} label="Revenue MTD" value={`$${(kpis.totalRevenueMTD / 1000).toFixed(0)}K`} sub={`${kpis.profitMarginMTD}% margin`} color="bg-emerald-500/10 text-emerald-400" />
        <KPITile icon={<Fuel size={18} />} label="Fuel Cost MTD" value={`$${(kpis.fuelCostMTD / 1000).toFixed(1)}K`} sub={`${kpis.avgMilesPerGallon} MPG avg`} color="bg-cyan-500/10 text-cyan-400" />
        <KPITile icon={<Shield size={18} />} label="Safety Score" value={String(kpis.safetyScore)} sub={`${kpis.complianceAlerts} alerts`} color="bg-purple-500/10 text-purple-400" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Active Trips */}
        <Card title="Active Trips" subtitle="Currently in progress">
          <div className="space-y-3">
            {activeTrips.map(trip => {
              // driver: trip.driverId
              const truck = trucks.find(t => t.id === trip.truckId);
              const progress = trip.totalDistance > 0 ? Math.round((trip.completedDistance / trip.totalDistance) * 100) : 0;
              return (
                <div key={trip.id} className="bg-[#111827] rounded-lg p-3 border border-[#2a3654]">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-blue-400">{trip.tripNumber}</span>
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                        trip.status === 'in-progress' ? 'bg-blue-500/20 text-blue-400' :
                        trip.status === 'at-border' ? 'bg-amber-500/20 text-amber-400' : 'bg-gray-500/20 text-gray-400'
                      }`}>{trip.status}</span>
                    </div>
                    <span className="text-xs text-emerald-400 font-semibold">${trip.totalRevenue.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-1 text-[11px] text-gray-400 mb-2">
                    <MapPin size={11} />
                    <span>{trip.route}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-gray-500 mb-2">
                    <span>🚛 {truck?.unitNumber}</span>
                    <span>•</span>
                    <span>{trip.cargo.commodity}</span>
                    <span>•</span>
                    <span>{trip.cargo.weight.toLocaleString()} kg</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-[#0a0e1a] rounded-full h-2">
                      <div className="h-2 rounded-full bg-blue-500 transition-all" style={{ width: `${progress}%` }} />
                    </div>
                    <span className="text-[11px] text-gray-400 shrink-0">{progress}%</span>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Fleet Status */}
        <Card title="Fleet Status" subtitle="Current truck allocation">
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={truckStatusData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                  {truckStatusData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Tooltip contentStyle={{ background: '#1a2235', border: '1px solid #2a3654', borderRadius: 8 }} itemStyle={{ color: '#94a3b8' }} labelStyle={{ color: '#f1f5f9' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap gap-3 mt-2 justify-center">
            {truckStatusData.map(s => (
              <div key={s.name} className="flex items-center gap-1.5 text-[11px]">
                <div className="w-2 h-2 rounded-full" style={{ background: s.color }} />
                <span className="text-gray-400">{s.name}: {s.value}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Revenue by Lane */}
        <Card title="Revenue by Corridor" subtitle="Month to date">
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueByLane}>
                <XAxis dataKey="lane" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v/1000).toFixed(0)}K`} />
                <Tooltip contentStyle={{ background: '#1a2235', border: '1px solid #2a3654', borderRadius: 8 }} formatter={(v) => [`$${v}`, 'Revenue']} labelStyle={{ color: '#f1f5f9' }} itemStyle={{ color: '#94a3b8' }} />
                <Bar dataKey="revenue" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Weekly Performance */}
        <Card title="Weekly Performance" subtitle="Revenue vs Expenses">
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyPerformance}>
                <XAxis dataKey="week" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v/1000).toFixed(0)}K`} />
                <Tooltip contentStyle={{ background: '#1a2235', border: '1px solid #2a3654', borderRadius: 8 }} formatter={(v) => [`$${v}`]} labelStyle={{ color: '#f1f5f9' }} itemStyle={{ color: '#94a3b8' }} />
                <Bar dataKey="revenue" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Revenue" />
                <Bar dataKey="expenses" fill="#ef4444" radius={[4, 4, 0, 0]} name="Expenses" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Alerts Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card title="Compliance Alerts" badge={<span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-400">{kpis.complianceAlerts}</span>}>
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-[12px]">
              <AlertTriangle size={14} className="text-amber-400 shrink-0" />
              <span className="text-gray-300">SCT Permit expiring - Unit NEO-106</span>
            </div>
            <div className="flex items-center gap-2 text-[12px]">
              <AlertTriangle size={14} className="text-amber-400 shrink-0" />
              <span className="text-gray-300">Hazmat endorsement renewal - A. Hassan</span>
            </div>
          </div>
        </Card>
        <Card title="Open Loads" badge={<span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-400">{kpis.openLoads}</span>}>
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-[12px]">
              <Package size={14} className="text-blue-400 shrink-0" />
              <span className="text-gray-300">LB-1001: Saltillo → Moline (FTL)</span>
            </div>
            <div className="flex items-center gap-2 text-[12px]">
              <Package size={14} className="text-cyan-400 shrink-0" />
              <span className="text-gray-300">LB-1002: Guadalajara → LA (Reefer)</span>
            </div>
          </div>
        </Card>
        <Card title="Driver Status" badge={<span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400">{kpis.driversActive + kpis.driversOnRest + kpis.driversAvailable}</span>}>
          <div className="space-y-2">
            <div className="flex justify-between text-[12px]">
              <span className="text-gray-400">Active / Driving</span>
              <span className="text-emerald-400 font-medium">{kpis.driversActive}</span>
            </div>
            <div className="flex justify-between text-[12px]">
              <span className="text-gray-400">On Rest</span>
              <span className="text-amber-400 font-medium">{kpis.driversOnRest}</span>
            </div>
            <div className="flex justify-between text-[12px]">
              <span className="text-gray-400">Available</span>
              <span className="text-blue-400 font-medium">{kpis.driversAvailable}</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
