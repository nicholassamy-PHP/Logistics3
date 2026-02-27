import { Card } from '../../components/shared/Card';
import { laneRates } from '../../data/logisticsData';
import { DollarSign, Route, TrendingUp } from 'lucide-react';

const countryFlags: Record<string, string> = { MX: '🇲🇽', US: '🇺🇸', CA: '🇨🇦' };
const serviceLabels: Record<string, { label: string; color: string }> = {
  'ftl': { label: 'FTL', color: 'text-blue-400' },
  'ltl': { label: 'LTL', color: 'text-purple-400' },
  'reefer': { label: 'Reefer', color: 'text-cyan-400' },
  'hazmat': { label: 'Hazmat', color: 'text-red-400' },
  'oversize': { label: 'Oversize', color: 'text-amber-400' },
};

export function RateManagement() {
  const avgRate = laneRates.reduce((s, r) => s + (r.rateType === 'per-mile' ? r.rate : r.rate / r.distance), 0) / laneRates.length;
  const avgFuelSurcharge = laneRates.reduce((s, r) => s + r.fuelSurcharge, 0) / laneRates.length;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-white">Rate Management</h2>
        <p className="text-sm text-gray-500">Lane rates, fuel surcharges, and corridor pricing</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-blue-500/10"><Route size={18} className="text-blue-400" /></div>
            <div><p className="text-xl font-bold text-white">{laneRates.length}</p><p className="text-[10px] text-gray-400">Active Lanes</p></div>
          </div>
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-emerald-500/10"><DollarSign size={18} className="text-emerald-400" /></div>
            <div><p className="text-xl font-bold text-white">${avgRate.toFixed(2)}</p><p className="text-[10px] text-gray-400">Avg Rate/Mile</p></div>
          </div>
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-amber-500/10"><TrendingUp size={18} className="text-amber-400" /></div>
            <div><p className="text-xl font-bold text-white">${avgFuelSurcharge.toFixed(2)}</p><p className="text-[10px] text-gray-400">Avg Fuel Surcharge</p></div>
          </div>
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-purple-500/10"><DollarSign size={18} className="text-purple-400" /></div>
            <div><p className="text-xl font-bold text-white">${(avgRate + avgFuelSurcharge).toFixed(2)}</p><p className="text-[10px] text-gray-400">All-in Rate/Mile</p></div>
          </div>
        </div>
      </div>

      <Card title="Lane Rate Sheet" subtitle="Active corridor pricing" noPadding>
        <div className="overflow-x-auto">
          <table className="w-full text-[12px]">
            <thead>
              <tr className="border-b border-[#2a3654] text-gray-500 uppercase text-[10px]">
                <th scope="col" className="text-left py-2.5 px-4">Origin</th>
                <th scope="col" className="text-left py-2.5 px-3">Destination</th>
                <th scope="col" className="text-center py-2.5 px-3">Service</th>
                <th scope="col" className="text-right py-2.5 px-3">Distance</th>
                <th scope="col" className="text-right py-2.5 px-3">Rate</th>
                <th scope="col" className="text-right py-2.5 px-3">Fuel SC</th>
                <th scope="col" className="text-right py-2.5 px-3">All-In Est.</th>
                <th scope="col" className="text-center py-2.5 px-3">Transit</th>
                <th scope="col" className="text-left py-2.5 px-3">Valid Until</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2a3654]">
              {laneRates.map(rate => {
                const svc = serviceLabels[rate.serviceType] || { label: rate.serviceType, color: 'text-gray-400' };
                const perMile = rate.rateType === 'per-mile' ? rate.rate : rate.rate / rate.distance;
                const allIn = (perMile + rate.fuelSurcharge) * rate.distance;
                return (
                  <tr key={rate.id} className="hover:bg-[#1f2a42]">
                    <td className="py-2.5 px-4 text-white">{countryFlags[rate.originCountry]} {rate.origin}</td>
                    <td className="py-2.5 px-3 text-white">{countryFlags[rate.destinationCountry]} {rate.destination}</td>
                    <td className="py-2.5 px-3 text-center"><span className={`font-medium ${svc.color}`}>{svc.label}</span></td>
                    <td className="py-2.5 px-3 text-right text-gray-300">{rate.distance.toLocaleString()} km</td>
                    <td className="py-2.5 px-3 text-right">
                      <span className="text-emerald-400 font-medium">
                        {rate.rateType === 'per-mile' ? `$${rate.rate.toFixed(2)}/mi` : `$${rate.rate.toLocaleString()}`}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-right text-gray-400">${rate.fuelSurcharge.toFixed(2)}/mi</td>
                    <td className="py-2.5 px-3 text-right text-white font-medium">${allIn.toLocaleString(undefined, { maximumFractionDigits: 0 })}</td>
                    <td className="py-2.5 px-3 text-center text-gray-300">{rate.transitDays}d</td>
                    <td className="py-2.5 px-3 text-gray-400">{rate.expiryDate ? new Date(rate.expiryDate).toLocaleDateString() : 'Open'}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
