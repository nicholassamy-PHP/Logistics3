// ============================================================
// Formatting Utilities
// ============================================================

export function formatCurrency(value: number, compact = false): string {
  if (compact) {
    if (Math.abs(value) >= 1_000_000) {
      return `$${(value / 1_000_000).toFixed(1)}M`;
    }
    if (Math.abs(value) >= 1_000) {
      return `$${(value / 1_000).toFixed(0)}K`;
    }
  }
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatPercent(value: number, decimals = 1): string {
  const sign = value > 0 ? '+' : '';
  return `${sign}${value.toFixed(decimals)}%`;
}

export function formatNumber(value: number, compact = false): string {
  if (compact) {
    if (Math.abs(value) >= 1_000_000) {
      return `${(value / 1_000_000).toFixed(1)}M`;
    }
    if (Math.abs(value) >= 1_000) {
      return `${(value / 1_000).toFixed(0)}K`;
    }
  }
  return new Intl.NumberFormat('en-US').format(value);
}

export function getVarianceColor(value: number, inverted = false): string {
  if (value === 0) return 'text-gray-400';
  const isPositive = inverted ? value < 0 : value > 0;
  return isPositive ? 'text-emerald-400' : 'text-red-400';
}

export function getVarianceBg(value: number, inverted = false): string {
  if (value === 0) return 'bg-gray-500/10';
  const isPositive = inverted ? value < 0 : value > 0;
  return isPositive ? 'bg-emerald-500/10' : 'bg-red-500/10';
}

export function getSeverityColor(severity: string): string {
  switch (severity) {
    case 'critical': return 'text-red-400 bg-red-500/15 border-red-500/30';
    case 'high': return 'text-orange-400 bg-orange-500/15 border-orange-500/30';
    case 'medium': return 'text-amber-400 bg-amber-500/15 border-amber-500/30';
    case 'low': return 'text-blue-400 bg-blue-500/15 border-blue-500/30';
    default: return 'text-gray-400 bg-gray-500/15 border-gray-500/30';
  }
}

export function getPriorityColor(priority: string): string {
  switch (priority) {
    case 'immediate': return 'text-red-400 bg-red-500/15 border-red-500/30';
    case 'short-term': return 'text-amber-400 bg-amber-500/15 border-amber-500/30';
    case 'medium-term': return 'text-blue-400 bg-blue-500/15 border-blue-500/30';
    case 'long-term': return 'text-purple-400 bg-purple-500/15 border-purple-500/30';
    default: return 'text-gray-400 bg-gray-500/15 border-gray-500/30';
  }
}

export function getEffortBadge(effort: string): string {
  switch (effort) {
    case 'low': return 'text-emerald-400 bg-emerald-500/15';
    case 'medium': return 'text-amber-400 bg-amber-500/15';
    case 'high': return 'text-red-400 bg-red-500/15';
    default: return 'text-gray-400 bg-gray-500/15';
  }
}
