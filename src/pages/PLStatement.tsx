import { Card } from '../components/shared/Card';
import { plStatement } from '../data/neovationData';
import { formatCurrency } from '../utils/formatters';

export function PLStatement() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-white">Profit & Loss Statement</h2>
          <p className="text-sm text-gray-500">For the period ending December 2025</p>
        </div>
        <div className="flex gap-2">
          <span className="px-3 py-1 bg-blue-500/15 text-blue-400 text-xs rounded-full border border-blue-500/30">Neovation Ltd.</span>
          <span className="px-3 py-1 bg-purple-500/15 text-purple-400 text-xs rounded-full border border-purple-500/30">YTD Actuals</span>
        </div>
      </div>

      <Card noPadding>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs text-gray-500 border-b border-[#2a3654] bg-[#111827]/50">
                <th scope="col" className="text-left py-3 px-5 font-medium w-[40%]">Line Item</th>
                <th scope="col" className="text-right py-3 px-5 font-medium">Current Month</th>
                <th scope="col" className="text-right py-3 px-5 font-medium">Month Budget</th>
                <th scope="col" className="text-right py-3 px-5 font-medium">Month Var.</th>
                <th scope="col" className="text-right py-3 px-5 font-medium">YTD Actual</th>
                <th scope="col" className="text-right py-3 px-5 font-medium">YTD Budget</th>
                <th scope="col" className="text-right py-3 px-5 font-medium">YTD Var.</th>
                <th scope="col" className="text-right py-3 px-5 font-medium">YTD Var. %</th>
              </tr>
            </thead>
            <tbody>
              {plStatement.map((row, idx) => {
                if (!row.label) {
                  return <tr key={idx}><td colSpan={8} className="py-2" /></tr>;
                }

                const monthVar = row.currentMonth - row.currentMonthBudget;
                const ytdVar = row.ytdActual - row.ytdBudget;
                const ytdVarPct = row.ytdBudget !== 0 ? (ytdVar / Math.abs(row.ytdBudget)) * 100 : 0;

                // Determine if variance is favorable
                const isExpenseLine = row.label.includes('Cost') || row.label.includes('Expense') || row.label.includes('Tax') || row.label.includes('Depreciation') || row.label.includes('Interest Expense');
                const monthVarColor = isExpenseLine
                  ? (monthVar <= 0 ? 'text-emerald-400' : 'text-red-400')
                  : (monthVar >= 0 ? 'text-emerald-400' : 'text-red-400');
                const ytdVarColor = isExpenseLine
                  ? (ytdVar <= 0 ? 'text-emerald-400' : 'text-red-400')
                  : (ytdVar >= 0 ? 'text-emerald-400' : 'text-red-400');

                return (
                  <tr
                    key={idx}
                    className={`border-b border-[#2a3654]/30 ${row.isTotal ? 'bg-[#111827]/30' : ''} ${row.isHeader ? 'bg-[#0a0e1a]/50' : 'hover:bg-[#1f2a42]'}`}
                  >
                    <td className={`py-2.5 px-5 ${row.indent ? `pl-${5 + row.indent * 6}` : ''} ${row.isHeader ? 'text-blue-400 font-semibold text-xs uppercase tracking-wider' : ''} ${row.isBold ? 'font-bold text-white' : 'text-gray-300'}`}
                      style={row.indent ? { paddingLeft: `${20 + row.indent * 24}px` } : undefined}
                    >
                      {row.label}
                    </td>
                    {row.isHeader ? (
                      <td colSpan={7} />
                    ) : (
                      <>
                        <td className={`text-right py-2.5 px-5 ${row.isBold ? 'font-bold text-white' : 'text-gray-300'}`}>
                          {row.currentMonth !== 0 ? formatCurrency(row.currentMonth) : '—'}
                        </td>
                        <td className="text-right py-2.5 px-5 text-gray-500">
                          {row.currentMonthBudget !== 0 ? formatCurrency(row.currentMonthBudget) : '—'}
                        </td>
                        <td className={`text-right py-2.5 px-5 text-xs font-medium ${monthVarColor}`}>
                          {row.currentMonth !== 0 && row.currentMonthBudget !== 0
                            ? `${monthVar >= 0 ? '+' : ''}${formatCurrency(monthVar)}`
                            : '—'}
                        </td>
                        <td className={`text-right py-2.5 px-5 ${row.isBold ? 'font-bold text-white' : 'text-gray-300'}`}>
                          {row.ytdActual !== 0 ? formatCurrency(row.ytdActual) : '—'}
                        </td>
                        <td className="text-right py-2.5 px-5 text-gray-500">
                          {row.ytdBudget !== 0 ? formatCurrency(row.ytdBudget) : '—'}
                        </td>
                        <td className={`text-right py-2.5 px-5 text-xs font-medium ${ytdVarColor}`}>
                          {row.ytdActual !== 0 && row.ytdBudget !== 0
                            ? `${ytdVar >= 0 ? '+' : ''}${formatCurrency(ytdVar)}`
                            : '—'}
                        </td>
                        <td className={`text-right py-2.5 px-5 text-xs font-medium ${ytdVarColor}`}>
                          {row.ytdBudget !== 0
                            ? `${ytdVarPct >= 0 ? '+' : ''}${ytdVarPct.toFixed(1)}%`
                            : '—'}
                        </td>
                      </>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-5">
          <p className="text-xs text-gray-500">Gross Margin</p>
          <p className="text-2xl font-bold text-emerald-400">60.0%</p>
          <p className="text-xs text-gray-500 mt-1">Budget: 58.5% | +1.5pp</p>
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-5">
          <p className="text-xs text-gray-500">EBITDA Margin</p>
          <p className="text-2xl font-bold text-blue-400">13.2%</p>
          <p className="text-xs text-gray-500 mt-1">Budget: 10.2% | +3.0pp</p>
        </div>
        <div className="bg-[#1a2235] border border-[#2a3654] rounded-xl p-5">
          <p className="text-xs text-gray-500">Net Profit Margin</p>
          <p className="text-2xl font-bold text-purple-400">9.4%</p>
          <p className="text-xs text-gray-500 mt-1">Budget: 7.0% | +2.4pp</p>
        </div>
      </div>
    </div>
  );
}
