// Recharts v3 formatter wrapper to handle the `value | undefined` type
export function tooltipFormatter(fn: (value: number) => string) {
  return (value: number | undefined) => {
    if (value === undefined) return '';
    return fn(value);
  };
}

export function tooltipFormatterWithName(fn: (value: number, name: string) => [string, string]) {
  return (value: number | undefined, name: string | undefined) => {
    if (value === undefined) return '';
    return fn(value, name ?? '');
  };
}
