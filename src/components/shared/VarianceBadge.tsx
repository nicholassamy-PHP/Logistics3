import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface VarianceBadgeProps {
  value: number;
  label?: string;
  inverted?: boolean;
  size?: 'sm' | 'md';
}

export function VarianceBadge({ value, label, inverted = false, size = 'md' }: VarianceBadgeProps) {
  const isPositive = inverted ? value < 0 : value > 0;
  const isZero = value === 0;
  const sizeClasses = size === 'sm' ? 'text-xs px-2 py-0.5' : 'text-sm px-3 py-1';

  if (isZero) {
    return (
      <span className={`inline-flex items-center gap-1 rounded-full font-medium bg-gray-500/10 text-gray-400 ${sizeClasses}`}>
        <Minus size={size === 'sm' ? 10 : 12} />
        {label || '0%'}
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-1 rounded-full font-medium ${sizeClasses} ${
      isPositive
        ? 'bg-emerald-500/10 text-emerald-400'
        : 'bg-red-500/10 text-red-400'
    }`}>
      {isPositive
        ? <TrendingUp size={size === 'sm' ? 10 : 12} />
        : <TrendingDown size={size === 'sm' ? 10 : 12} />
      }
      {label || `${value > 0 ? '+' : ''}${value.toFixed(1)}%`}
    </span>
  );
}
