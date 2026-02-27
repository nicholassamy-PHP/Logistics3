import { useState } from 'react';
import { Card } from '../../components/shared/Card';
import { drivers, trips } from '../../data/logisticsData';
import {
  DollarSign, Users, Calendar, TrendingUp, Clock, ChevronDown,
  ChevronRight, CheckCircle,
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

type PayPeriod = 'current' | 'previous' | 'two-ago';

interface DriverSettlement {
  driverId: string;
  driverName: string;
  homeBase: string;
  tripsCompleted: number;
  totalMiles: number;
  basePay: number;
  mileagePay: number;
  bonuses: number;
  deductions: number;
  netPay: number;
  status: 'pending' | 'approved' | 'paid';
  tripDetails: { tripNumber: string; route: string; miles: number; pay: number }[];
}

// Generate payroll data from drivers and trips
function generateSettlements(period: PayPeriod): DriverSettlement[] {
  const periodMultiplier = period === 'current' ? 1 : period === 'previous' ? 0.95 : 0.92;

  return drivers.filter(d => d.status !== 'on-leave').map((driver, i) => {
    const driverTrips = trips.filter(t => t.driverId === driver.id && (t.status === 'completed' || t.status === 'in-progress'));
    const tripsCompleted = Math.max(driverTrips.length, 2 + (i % 3));
    const totalMiles = driverTrips.reduce((s, t) => s + t.totalDistance, 0) || (2800 + i * 420);
    const mileageRate = 0.55 + (driver.hazmatEndorsement ? 0.08 : 0) + (driver.safetyScore > 95 ? 0.03 : 0);
    const mileagePay = Math.round(totalMiles * mileageRate * periodMultiplier);
    const basePay = Math.round(1200 * periodMultiplier);
    const bonuses = driver.safetyScore > 90 ? Math.round(250 * periodMultiplier) :
                    driver.safetyScore > 80 ? Math.round(100 * periodMultiplier) : 0;
    const deductions = Math.round(180 + (i % 4) * 25);
    const netPay = basePay + mileagePay + bonuses - deductions;

    const statuses: ('pending' | 'approved' | 'paid')[] = period === 'current'
      ? ['pending', 'pending', 'approved', 'pending', 'approved']
      : ['paid', 'paid', 'paid', 'paid', 'paid'];

    const tripDetails = driverTrips.length > 0 ? driverTrips.map(t => ({
      tripNumber: t.tripNumber,
      route: t.route,
      miles: t.totalDistance,
      pay: Math.round(t.totalDistance * mileageRate),
    })) : [
      { tripNumber: `NEO-2026-${String(200 + i * 3).padStart(4, '0')}`, route: 'Monterrey → San Antonio', miles: 500 + i * 100, pay: Math.round((500 + i * 100) * mileageRate) },
      { tripNumber: `NEO-2026-${String(201 + i * 3).padStart(4, '0')}`, route: 'Dallas → Chicago', miles: 1400 + i * 80, pay: Math.round((1400 + i * 80) * mileageRate) },
    ];

    return {
      driverId: driver.id,
      driverName: `${driver.firstName} ${driver.lastName}`,
      homeBase: driver.homeBase,
      tripsCompleted,
      totalMiles: Math.round(totalMiles),
      basePay,
      mileagePay,
      bonuses,
      deductions,
      netPay,
      status: statuses[i % statuses.length],
      tripDetails,
    };
  });
}

const payPeriodLabels: Record<PayPeriod, string> = {
  current: 'Feb 16-28, 2026',
  previous: 'Feb 1-15, 2026',
  'two-ago': 'Jan 16-31, 2026',
};

export function Payroll() {
  const [payPeriod, setPayPeriod] = useState<PayPeriod>('current');
  const [expandedDriver, setExpandedDriver] = useState<string | null>(null);
  const settlements = generateSettlements(payPeriod);

  const totalPayroll = settlements.reduce((s, d) => s + d.netPay, 0);
  const totalMileage = settlements.reduce((s, d) => s + d.totalMiles, 0);
  const totalTrips = settlements.reduce((s, d) => s + d.tripsCompleted, 0);
  const avgPayPerDriver = settlements.length > 0 ? Math.round(totalPayroll / settlements.length) : 0;

  const payrollByDriver = settlements
    .sort((a, b) => b.netPay - a.netPay)
    .map(s => ({ name: s.driverName.split(' ')[1], pay: s.netPay, miles: s.totalMiles }));

  const payBreakdown = [
    { category: 'Base Pay', amount: settlements.reduce((s, d) => s + d.basePay, 0) },
    { category: 'Mileage', amount: settlements.reduce((s, d) => s + d.mileagePay, 0) },
    { category: 'Bonuses', amount: settlements.reduce((s, d) => s + d.bonuses, 0) },
    { category: 'Deductions', amount: -settlements.reduce((s, d) => s + d.deductions, 0) },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-white">Payroll & Settlements</h1>
          <p className="text-sm text-gray-400 mt-1">Driver compensation, trip settlements, and pay period management</p>
        </div>
        <div className="flex items-center gap-2">
          {(['current', 'previous', 'two-ago'] as PayPeriod[]).map(period => (
            <button
              key={period}
              onClick={() => setPayPeriod(period)}
              className={`px-3 py-2 rounded-lg text-[11px] font-medium transition-colors ${
                payPeriod === period ? 'bg-blue-500/20 text-blue-400' : 'bg-[#1a2235] text-gray-400 hover:text-white'
              }`}
            >
              {payPeriodLabels[period]}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-emerald-500/10"><DollarSign size={18} className="text-emerald-400" /></div>
            <div>
              <p className="text-xl font-bold text-white">${(totalPayroll / 1000).toFixed(1)}K</p>
              <p className="text-[10px] text-gray-400">Total Payroll</p>
            </div>
          </div>
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-blue-500/10"><Users size={18} className="text-blue-400" /></div>
            <div>
              <p className="text-xl font-bold text-white">{settlements.length}</p>
              <p className="text-[10px] text-gray-400">Active Drivers</p>
            </div>
          </div>
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-purple-500/10"><TrendingUp size={18} className="text-purple-400" /></div>
            <div>
              <p className="text-xl font-bold text-white">${avgPayPerDriver.toLocaleString()}</p>
              <p className="text-[10px] text-gray-400">Avg Pay / Driver</p>
            </div>
          </div>
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-cyan-500/10"><Calendar size={18} className="text-cyan-400" /></div>
            <div>
              <p className="text-xl font-bold text-white">{totalTrips}</p>
              <p className="text-[10px] text-gray-400">Trips Completed</p>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card title="Pay by Driver" subtitle="Net pay this period">
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={payrollByDriver} layout="vertical">
                <XAxis type="number" tick={{ fill: '#94a3b8', fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v/1000).toFixed(0)}K`} />
                <YAxis type="category" dataKey="name" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} width={70} />
                <Tooltip contentStyle={{ background: '#1a2235', border: '1px solid #2a3654', borderRadius: 8 }} formatter={(v) => [`$${Number(v).toLocaleString()}`]} labelStyle={{ color: '#f1f5f9' }} itemStyle={{ color: '#94a3b8' }} />
                <Bar dataKey="pay" fill="#3b82f6" radius={[0, 4, 4, 0]} name="Net Pay" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card title="Payroll Breakdown" subtitle="Component distribution">
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={payBreakdown}>
                <XAxis dataKey="category" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#94a3b8', fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v/1000).toFixed(0)}K`} />
                <Tooltip contentStyle={{ background: '#1a2235', border: '1px solid #2a3654', borderRadius: 8 }} formatter={(v) => [`$${Number(v).toLocaleString()}`]} labelStyle={{ color: '#f1f5f9' }} itemStyle={{ color: '#94a3b8' }} />
                <Bar dataKey="amount" name="Amount" radius={[4, 4, 0, 0]}>
                  {payBreakdown.map((_, i) => {
                    const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444'];
                    return <Cell key={i} fill={colors[i]} />;
                  })}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Settlement Details */}
      <Card title="Driver Settlements" subtitle={`Pay Period: ${payPeriodLabels[payPeriod]}`} noPadding>
        <div className="divide-y divide-[#2a3654]">
          {settlements.map(settlement => {
            const isExpanded = expandedDriver === settlement.driverId;
            const driver = drivers.find(d => d.id === settlement.driverId);
            return (
              <div key={settlement.driverId}>
                <button
                  onClick={() => setExpandedDriver(isExpanded ? null : settlement.driverId)}
                  className="w-full flex items-center gap-4 px-4 py-3 hover:bg-[#1f2a42] transition-colors text-left"
                >
                  <span className="text-gray-500 shrink-0">
                    {isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                  </span>
                  <div className="flex-1 grid grid-cols-8 gap-2 items-center text-[12px]">
                    <div className="col-span-2">
                      <p className="text-white font-medium">{settlement.driverName}</p>
                      <p className="text-[10px] text-gray-500">{settlement.homeBase}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-gray-300">{settlement.tripsCompleted}</p>
                      <p className="text-[10px] text-gray-500">Trips</p>
                    </div>
                    <div className="text-center">
                      <p className="text-gray-300">{settlement.totalMiles.toLocaleString()}</p>
                      <p className="text-[10px] text-gray-500">Miles</p>
                    </div>
                    <div className="text-right">
                      <p className="text-gray-300">${settlement.basePay.toLocaleString()}</p>
                      <p className="text-[10px] text-gray-500">Base</p>
                    </div>
                    <div className="text-right">
                      <p className="text-gray-300">${settlement.mileagePay.toLocaleString()}</p>
                      <p className="text-[10px] text-gray-500">Mileage</p>
                    </div>
                    <div className="text-right">
                      <p className="text-emerald-400 font-semibold">${settlement.netPay.toLocaleString()}</p>
                      <p className="text-[10px] text-gray-500">Net Pay</p>
                    </div>
                    <div className="text-center">
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                        settlement.status === 'paid' ? 'bg-emerald-500/20 text-emerald-400' :
                        settlement.status === 'approved' ? 'bg-blue-500/20 text-blue-400' :
                        'bg-amber-500/20 text-amber-400'
                      }`}>
                        {settlement.status.charAt(0).toUpperCase() + settlement.status.slice(1)}
                      </span>
                    </div>
                  </div>
                </button>

                {isExpanded && (
                  <div className="px-4 pb-4 ml-8 space-y-3">
                    {/* Pay Breakdown */}
                    <div className="bg-[#111827] border border-[#2a3654] rounded-lg p-4">
                      <h4 className="text-[12px] font-semibold text-white mb-3">Pay Breakdown</h4>
                      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-[11px]">
                        <div>
                          <p className="text-gray-500">Base Pay</p>
                          <p className="text-white font-medium">${settlement.basePay.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Mileage Pay</p>
                          <p className="text-white font-medium">${settlement.mileagePay.toLocaleString()}</p>
                          <p className="text-[10px] text-gray-500">{settlement.totalMiles.toLocaleString()} mi</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Bonuses</p>
                          <p className="text-emerald-400 font-medium">{settlement.bonuses > 0 ? `+$${settlement.bonuses}` : '$0'}</p>
                          {settlement.bonuses > 0 && <p className="text-[10px] text-gray-500">Safety bonus</p>}
                        </div>
                        <div>
                          <p className="text-gray-500">Deductions</p>
                          <p className="text-red-400 font-medium">-${settlement.deductions.toLocaleString()}</p>
                          <p className="text-[10px] text-gray-500">Insurance, tax</p>
                        </div>
                        <div>
                          <p className="text-gray-500">Net Pay</p>
                          <p className="text-emerald-400 font-bold text-[14px]">${settlement.netPay.toLocaleString()}</p>
                        </div>
                      </div>
                    </div>

                    {/* Trip Details */}
                    <div className="bg-[#111827] border border-[#2a3654] rounded-lg p-4">
                      <h4 className="text-[12px] font-semibold text-white mb-3">Trip Details</h4>
                      <div className="space-y-2">
                        {settlement.tripDetails.map((trip, i) => (
                          <div key={i} className="flex items-center justify-between text-[11px] py-1.5 border-b border-[#2a3654] last:border-0">
                            <span className="text-blue-400 font-medium">{trip.tripNumber}</span>
                            <span className="text-gray-400 flex-1 mx-4">{trip.route}</span>
                            <span className="text-gray-300 mr-4">{trip.miles.toLocaleString()} mi</span>
                            <span className="text-emerald-400 font-medium">${trip.pay.toLocaleString()}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Driver Info */}
                    {driver && (
                      <div className="flex items-center gap-4 text-[11px] text-gray-400">
                        <span>CDL: {driver.cdlNumber}</span>
                        <span>•</span>
                        <span>Safety Score: <span className={driver.safetyScore > 90 ? 'text-emerald-400' : 'text-amber-400'}>{driver.safetyScore}</span></span>
                        <span>•</span>
                        <span>Endorsements: {driver.endorsements.join(', ')}</span>
                        {driver.hazmatEndorsement && <span className="text-[10px] px-2 py-0.5 rounded-full bg-red-500/20 text-red-400">HAZMAT</span>}
                        {driver.fastCard && <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-400">FAST</span>}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </Card>

      {/* Payroll Summary Footer */}
      <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6 text-[12px]">
            <div>
              <p className="text-gray-500">Pending Approval</p>
              <p className="text-amber-400 font-semibold">{settlements.filter(s => s.status === 'pending').length} settlements</p>
            </div>
            <div>
              <p className="text-gray-500">Approved</p>
              <p className="text-blue-400 font-semibold">{settlements.filter(s => s.status === 'approved').length} settlements</p>
            </div>
            <div>
              <p className="text-gray-500">Paid</p>
              <p className="text-emerald-400 font-semibold">{settlements.filter(s => s.status === 'paid').length} settlements</p>
            </div>
            <div>
              <p className="text-gray-500">Total Miles (Period)</p>
              <p className="text-white font-semibold">{totalMileage.toLocaleString()}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-[#111827] border border-[#2a3654] text-gray-300 rounded-lg text-[12px] font-medium hover:bg-[#1f2a42] transition-colors">
              <Clock size={14} /> Review All
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg text-[12px] font-medium transition-colors">
              <CheckCircle size={14} /> Process Payroll
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
