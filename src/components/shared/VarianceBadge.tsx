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
  const displayLabel = label || (isZero ? '0%' : `${value > 0 ? '+' : ''}${value.toFixed(1)}%`);
  const ariaText = isZero
    ? 'No variance'
    : `${displayLabel} ${isPositive ? 'favorable' : 'unfavorable'} variance`;

  if (isZero) {
    return (
      <span
        className={`inline-flex items-center gap-1 rounded-full font-medium bg-gray-500/10 text-gray-400 ${sizeClasses}`}
        aria-label={ariaText}
      >
        <Minus size={size === 'sm' ? 10 : 12} aria-hidden="true" />
        {displayLabel}
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full font-medium ${sizeClasses} ${
        isPositive
          ? 'bg-emerald-500/10 text-emerald-400'
          : 'bg-red-500/10 text-red-400'
      }`}
      aria-label={ariaText}
    >
      {isPositive
        ? <TrendingUp size={size === 'sm' ? 10 : 12} aria-hidden="true" />
        : <TrendingDown size={size === 'sm' ? 10 : 12} aria-hidden="true" />
      }
      {displayLabel}
    </span>
  );
}
