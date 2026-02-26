import {
  DollarSign,
  TrendingUp,
  BarChart2,
  Wallet,
  Activity,
  Shield,
} from 'lucide-react';
import type { KPIMetric } from '../../types/financial';

const iconMap: Record<string, React.ReactNode> = {
  'dollar-sign': <DollarSign size={20} />,
  'trending-up': <TrendingUp size={20} />,
  'bar-chart-2': <BarChart2 size={20} />,
  'wallet': <Wallet size={20} />,
  'activity': <Activity size={20} />,
  'shield': <Shield size={20} />,
};

interface KPICardProps {
  metric: KPIMetric;
}

export function KPICard({ metric }: KPICardProps) {
  return (
    <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-5 hover:border-blue-500/30 transition-colors">
      <div className="flex items-start justify-between">
        <div className={`p-2.5 rounded-lg ${metric.isPositive ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'}`}>
          {iconMap[metric.icon] || <Activity size={20} />}
        </div>
        <div className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full ${
          metric.isPositive
            ? 'bg-emerald-500/10 text-emerald-400'
            : 'bg-red-500/10 text-red-400'
        }`}>
          {metric.change > 0 ? '+' : ''}{metric.change}%
          <span className="text-gray-500">{metric.changeLabel}</span>
        </div>
      </div>
      <div className="mt-4">
        <p className="text-2xl font-bold text-white">{metric.value}</p>
        <p className="text-xs text-gray-400 mt-1">{metric.label}</p>
      </div>
    </div>
  );
}
