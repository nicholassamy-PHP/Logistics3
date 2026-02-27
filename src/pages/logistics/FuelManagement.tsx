import { Card } from '../../components/shared/Card';
import { fuelStops, trucks, logisticsKPIs } from '../../data/logisticsData';
import { Fuel, DollarSign, TrendingUp, Gauge } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const countryFlags: Record<string, string> = { MX: '🇲🇽', US: '🇺🇸', CA: '🇨🇦' };

const fuelByCountry = [
  { country: '🇺🇸 US', cost: 1209.15, gallons: 313, avgPrice: 3.86 },
  { country: '🇲🇽 MX', cost: 138.00, gallons: 120, avgPrice: 1.15 },
  { country: '🇨🇦 CA', cost: 319.10, gallons: 190, avgPrice: 1.68 },
];

const weeklyFuelCost = [
  { week: 'W1', cost: 9800, gallons: 2450 },
  { week: 'W2', cost: 11200, gallons: 2800 },
  { week: 'W3', cost: 10500, gallons: 2625 },
  { week: 'W4', cost: 11350, gallons: 2837 },
];

const fuelByTruck = trucks.map(t => ({
  unit: t.unitNumber,
  fuelLevel: t.fuelLevel,
  color: t.fuelLevel > 50 ? '#10b981' : t.fuelLevel > 25 ? '#f59e0b' : '#ef4444',
}));

export function FuelManagement() {
  const totalCost = fuelStops.reduce((s, f) => s + f.totalCostUSD, 0);
  const totalGallons = fuelStops.reduce((s, f) => s + f.gallons, 0);
  const avgPriceUSD = totalCost / totalGallons;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-white">Fuel Management</h2>
        <p className="text-sm text-gray-500">Track fuel consumption, costs, and IFTA reporting across MX-US-CA</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-cyan-500/10"><DollarSign size={18} className="text-cyan-400" /></div>
            <div>
              <p className="text-xl font-bold text-white">${(logisticsKPIs.fuelCostMTD / 1000).toFixed(1)}K</p>
              <p className="text-[11px] text-gray-400">Fuel Cost MTD</p>
            </div>
          </div>
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-blue-500/10"><Fuel size={18} className="text-blue-400" /></div>
            <div>
              <p className="text-xl font-bold text-white">{totalGallons.toLocaleString()}</p>
              <p className="text-[11px] text-gray-400">Gallons Recent</p>
            </div>
          </div>
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-emerald-500/10"><TrendingUp size={18} className="text-emerald-400" /></div>
            <div>
              <p className="text-xl font-bold text-white">${avgPriceUSD.toFixed(2)}</p>
              <p className="text-[11px] text-gray-400">Avg $/Gallon (USD)</p>
            </div>
          </div>
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-purple-500/10"><Gauge size={18} className="text-purple-400" /></div>
            <div>
              <p className="text-xl font-bold text-white">{logisticsKPIs.avgMilesPerGallon}</p>
              <p className="text-[11px] text-gray-400">Avg MPG Fleet</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Weekly Fuel Cost */}
        <Card title="Weekly Fuel Cost" subtitle="This month">
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyFuelCost}>
                <XAxis dataKey="week" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v/1000).toFixed(0)}K`} />
                <Tooltip contentStyle={{ background: '#1a2235', border: '1px solid #2a3654', borderRadius: 8 }} formatter={(v) => [`$${v}`]} labelStyle={{ color: '#f1f5f9' }} itemStyle={{ color: '#94a3b8' }} />
                <Bar dataKey="cost" fill="#06b6d4" radius={[4, 4, 0, 0]} name="Cost (USD)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Fuel by Country */}
        <Card title="Fuel Cost by Country" subtitle="Recent stops">
          <div className="space-y-3">
            {fuelByCountry.map(c => (
              <div key={c.country} className="bg-[#111827] rounded-lg p-3">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[12px] font-medium text-white">{c.country}</span>
                  <span className="text-[12px] font-semibold text-cyan-400">${c.cost.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between text-[11px] text-gray-400">
                  <span>{c.gallons} gallons</span>
                  <span>${c.avgPrice.toFixed(2)}/gal avg</span>
                </div>
                <div className="mt-2 bg-[#0a0e1a] rounded-full h-1.5">
                  <div className="h-1.5 rounded-full bg-cyan-500" style={{ width: `${(c.cost / 1300) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Fleet Fuel Levels */}
      <Card title="Fleet Fuel Levels" subtitle="Current tank status by unit">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3">
          {fuelByTruck.map(t => (
            <div key={t.unit} className="bg-[#111827] rounded-lg p-3 text-center">
              <p className="text-[11px] font-semibold text-gray-300 mb-2">{t.unit}</p>
              <div className="relative w-12 h-20 mx-auto bg-[#0a0e1a] rounded-lg border border-[#2a3654] overflow-hidden mb-1">
                <div className="absolute bottom-0 left-0 right-0 transition-all rounded-b-lg" style={{ height: `${t.fuelLevel}%`, background: t.color }} />
              </div>
              <p className="text-[12px] font-bold" style={{ color: t.color }}>{t.fuelLevel}%</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Recent Fuel Stops */}
      <Card title="Recent Fuel Stops" noPadding>
        <div className="overflow-x-auto">
          <table className="w-full text-[12px]">
            <thead>
              <tr className="border-b border-[#2a3654] text-gray-500 uppercase text-[10px]">
                <th scope="col" className="text-left py-2.5 px-4">Date</th>
                <th scope="col" className="text-left py-2.5 px-3">Station</th>
                <th scope="col" className="text-left py-2.5 px-3">Location</th>
                <th scope="col" className="text-right py-2.5 px-3">Gallons</th>
                <th scope="col" className="text-right py-2.5 px-3">Price/Gal</th>
                <th scope="col" className="text-right py-2.5 px-3">Total</th>
                <th scope="col" className="text-right py-2.5 px-3">USD</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2a3654]">
              {fuelStops.map(stop => (
                <tr key={stop.id} className="hover:bg-[#1f2a42]">
                  <td className="py-2.5 px-4 text-gray-300">{new Date(stop.date).toLocaleDateString()}</td>
                  <td className="py-2.5 px-3 text-white">{stop.station}</td>
                  <td className="py-2.5 px-3 text-gray-400">{countryFlags[stop.country]} {stop.location}</td>
                  <td className="py-2.5 px-3 text-right text-gray-300">{stop.gallons}</td>
                  <td className="py-2.5 px-3 text-right text-gray-300">{stop.currency === 'USD' ? '$' : stop.currency === 'MXN' ? 'MX$' : 'C$'}{stop.pricePerGallon.toFixed(2)}</td>
                  <td className="py-2.5 px-3 text-right text-gray-300">{stop.currency === 'USD' ? '$' : stop.currency === 'MXN' ? 'MX$' : 'C$'}{stop.totalCost.toFixed(2)}</td>
                  <td className="py-2.5 px-3 text-right font-medium text-cyan-400">${stop.totalCostUSD.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
