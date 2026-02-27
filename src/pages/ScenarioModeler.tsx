import { useState, useMemo } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
} from 'recharts';
import { Card } from '../components/shared/Card';
import { revenueStreams, costOfSalesItems, expenseCategories } from '../data/neovationData';
import { formatCurrency, formatPercent } from '../utils/formatters';
import { SlidersHorizontal, RotateCcw, Download } from 'lucide-react';
import type { ScenarioInput, ScenarioResult } from '../types/financial';

const baseRevenue = revenueStreams.reduce((s, r) => s + r.actual, 0);
const baseCOGS = costOfSalesItems.reduce((s, c) => s + c.amount, 0);
const baseOpex = expenseCategories.reduce((s, e) => s + e.actual, 0);

function calculateScenario(inputs: ScenarioInput): ScenarioResult {
  const revenue = baseRevenue * (1 + inputs.revenueGrowth / 100) * (1 + inputs.priceChange / 100);
  const cogs = baseCOGS * (1 + inputs.cogsChange / 100);
  const grossProfit = revenue - cogs;
  const grossMargin = (grossProfit / revenue) * 100;
  const salaryPortion = 624000 * (1 + inputs.headcountChange / 100);
  const opex = (baseOpex - 624000) * (1 + inputs.expenseChange / 100) + salaryPortion;
  const ebitda = grossProfit - opex + 68000; // add back D&A
  const ebitdaMargin = (ebitda / revenue) * 100;
  const netIncome = (grossProfit - opex - 42000 + 14400 + 9600) * 0.75; // after tax
  const netMargin = (netIncome / revenue) * 100;

  return { revenue, cogs, grossProfit, grossMargin, opex, ebitda, ebitdaMargin, netIncome, netMargin };
}

function SliderInput({ label, value, onChange, min, max, step, unit = '%', color }: {
  label: string; value: number; onChange: (v: number) => void;
  min: number; max: number; step: number; unit?: string; color: string;
}) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <span className="text-sm text-gray-300">{label}</span>
        <span className={`text-sm font-bold ${value > 0 ? 'text-emerald-400' : value < 0 ? 'text-red-400' : 'text-gray-400'}`}>
          {value > 0 ? '+' : ''}{value}{unit}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full h-2 rounded-full appearance-none cursor-pointer"
        style={{
          background: `linear-gradient(to right, ${color}40 0%, ${color} ${((value - min) / (max - min)) * 100}%, #1a2235 ${((value - min) / (max - min)) * 100}%, #1a2235 100%)`,
        }}
      />
      <div className="flex justify-between text-[10px] text-gray-600">
        <span>{min}{unit}</span>
        <span>{max}{unit}</span>
      </div>
    </div>
  );
}

export function ScenarioModeler() {
  const [inputs, setInputs] = useState<ScenarioInput>({
    revenueGrowth: 0,
    expenseChange: 0,
    cogsChange: 0,
    headcountChange: 0,
    priceChange: 0,
  });

  const scenario = useMemo(() => calculateScenario(inputs), [inputs]);
  const baseline = useMemo(() => calculateScenario({ revenueGrowth: 0, expenseChange: 0, cogsChange: 0, headcountChange: 0, priceChange: 0 }), []);

  const comparisonData = [
    { metric: 'Revenue', baseline: baseline.revenue, scenario: scenario.revenue },
    { metric: 'COGS', baseline: baseline.cogs, scenario: scenario.cogs },
    { metric: 'Gross Profit', baseline: baseline.grossProfit, scenario: scenario.grossProfit },
    { metric: 'OpEx', baseline: baseline.opex, scenario: scenario.opex },
    { metric: 'EBITDA', baseline: baseline.ebitda, scenario: scenario.ebitda },
    { metric: 'Net Income', baseline: baseline.netIncome, scenario: scenario.netIncome },
  ];

  const radarData = [
    { metric: 'Revenue', baseline: 100, scenario: (scenario.revenue / baseline.revenue) * 100 },
    { metric: 'Gross Margin', baseline: 100, scenario: (scenario.grossMargin / baseline.grossMargin) * 100 },
    { metric: 'EBITDA', baseline: 100, scenario: (scenario.ebitda / baseline.ebitda) * 100 },
    { metric: 'Net Income', baseline: 100, scenario: (scenario.netIncome / baseline.netIncome) * 100 },
    { metric: 'Net Margin', baseline: 100, scenario: (scenario.netMargin / baseline.netMargin) * 100 },
  ];

  const reset = () => setInputs({ revenueGrowth: 0, expenseChange: 0, cogsChange: 0, headcountChange: 0, priceChange: 0 });

  const updateInput = (key: keyof ScenarioInput) => (value: number) => {
    setInputs(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-purple-500/15 text-purple-400">
            <SlidersHorizontal size={20} />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-white">Interactive Scenario Modeler</h2>
            <p className="text-sm text-gray-500">Adjust inputs to see real-time impact on financial performance</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button onClick={reset} className="flex items-center gap-2 px-4 py-2 bg-[#1a2235] border border-[#2a3654] text-gray-300 rounded-lg text-sm hover:border-gray-500 transition-colors">
            <RotateCcw size={14} /> Reset
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors">
            <Download size={14} /> Export
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Input Controls */}
        <Card title="Scenario Inputs" subtitle="Drag sliders to model changes" className="lg:col-span-1">
          <div className="space-y-6">
            <SliderInput label="Revenue Growth" value={inputs.revenueGrowth} onChange={updateInput('revenueGrowth')} min={-30} max={30} step={1} color="#3b82f6" />
            <SliderInput label="Price Adjustment" value={inputs.priceChange} onChange={updateInput('priceChange')} min={-20} max={20} step={0.5} color="#8b5cf6" />
            <SliderInput label="COGS Change" value={inputs.cogsChange} onChange={updateInput('cogsChange')} min={-20} max={20} step={1} color="#f59e0b" />
            <SliderInput label="OpEx Change" value={inputs.expenseChange} onChange={updateInput('expenseChange')} min={-25} max={25} step={1} color="#ef4444" />
            <SliderInput label="Headcount Change" value={inputs.headcountChange} onChange={updateInput('headcountChange')} min={-20} max={30} step={1} color="#10b981" />
          </div>
        </Card>

        {/* Results */}
        <div className="lg:col-span-3 space-y-6">
          {/* KPI Impact */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              { label: 'Projected Revenue', value: scenario.revenue, base: baseline.revenue, format: true },
              { label: 'Gross Margin', value: scenario.grossMargin, base: baseline.grossMargin, format: false, suffix: '%' },
              { label: 'EBITDA', value: scenario.ebitda, base: baseline.ebitda, format: true },
              { label: 'EBITDA Margin', value: scenario.ebitdaMargin, base: baseline.ebitdaMargin, format: false, suffix: '%' },
              { label: 'Net Income', value: scenario.netIncome, base: baseline.netIncome, format: true },
              { label: 'Net Margin', value: scenario.netMargin, base: baseline.netMargin, format: false, suffix: '%' },
            ].map((kpi) => {
              const change = kpi.format
                ? ((kpi.value - kpi.base) / Math.abs(kpi.base)) * 100
                : kpi.value - kpi.base;
              return (
                <div key={kpi.label} className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-4">
                  <p className="text-xs text-gray-500">{kpi.label}</p>
                  <p className="text-xl font-bold text-white mt-1">
                    {kpi.format ? formatCurrency(kpi.value, true) : `${kpi.value.toFixed(1)}${kpi.suffix || ''}`}
                  </p>
                  <p className={`text-xs mt-1 ${change >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                    {kpi.format
                      ? `${change >= 0 ? '+' : ''}${change.toFixed(1)}% vs baseline`
                      : `${change >= 0 ? '+' : ''}${change.toFixed(1)}pp vs baseline`
                    }
                  </p>
                </div>
              );
            })}
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card title="Baseline vs Scenario" subtitle="Financial metric comparison">
              <ResponsiveContainer width="100%" height={320}>
                <BarChart data={comparisonData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2a3654" />
                  <XAxis dataKey="metric" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={{ stroke: '#2a3654' }} />
                  <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={{ stroke: '#2a3654' }} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}K`} />
                  <Tooltip contentStyle={{ background: '#1a2235', border: '1px solid #2a3654', borderRadius: 8 }} formatter={(v: any) => formatCurrency(v)} />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Bar dataKey="baseline" fill="#374151" name="Baseline" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="scenario" fill="#3b82f6" name="Scenario" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </Card>

            <Card title="Performance Radar" subtitle="Indexed to baseline (100 = baseline)">
              <ResponsiveContainer width="100%" height={320}>
                <RadarChart data={radarData}>
                  <PolarGrid stroke="#2a3654" />
                  <PolarAngleAxis dataKey="metric" tick={{ fill: '#94a3b8', fontSize: 11 }} />
                  <PolarRadiusAxis tick={{ fill: '#64748b', fontSize: 10 }} domain={[0, 'auto']} />
                  <Radar name="Baseline" dataKey="baseline" stroke="#64748b" fill="#64748b" fillOpacity={0.1} />
                  <Radar name="Scenario" dataKey="scenario" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.2} />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Tooltip contentStyle={{ background: '#1a2235', border: '1px solid #2a3654', borderRadius: 8 }} formatter={(v: any) => `${v.toFixed(1)}`} />
                </RadarChart>
              </ResponsiveContainer>
            </Card>
          </div>

          {/* Sensitivity Table */}
          <Card title="Scenario Impact Summary" subtitle="Baseline vs projected with delta">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-xs text-gray-500 border-b border-[#2a3654]">
                    <th scope="col" className="text-left pb-3 font-medium">Metric</th>
                    <th scope="col" className="text-right pb-3 font-medium">Baseline</th>
                    <th scope="col" className="text-right pb-3 font-medium">Scenario</th>
                    <th scope="col" className="text-right pb-3 font-medium">$ Impact</th>
                    <th scope="col" className="text-right pb-3 font-medium">% Change</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonData.map((row) => {
                    const delta = row.scenario - row.baseline;
                    const deltaPct = (delta / Math.abs(row.baseline)) * 100;
                    return (
                      <tr key={row.metric} className="border-b border-[#2a3654]/30 hover:bg-[#1f2a42]">
                        <td className="py-2.5 text-gray-200 font-medium">{row.metric}</td>
                        <td className="text-right text-gray-400">{formatCurrency(row.baseline)}</td>
                        <td className="text-right text-gray-200 font-medium">{formatCurrency(row.scenario)}</td>
                        <td className={`text-right font-medium ${delta >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                          {delta >= 0 ? '+' : ''}{formatCurrency(delta)}
                        </td>
                        <td className={`text-right text-xs font-medium ${deltaPct >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                          {formatPercent(deltaPct)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
