import { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Table2 } from 'lucide-react';
import { calculateEMI, formatCurrency, formatNumber } from '../utils/emi';

interface AmortizationTableProps {
  loanAmount: number;
  interestRate: number;
  tenure: number;
  tenureType: 'years' | 'months';
}

export default function AmortizationTable({ loanAmount, interestRate, tenure, tenureType }: AmortizationTableProps) {
  const [expanded, setExpanded] = useState(false);
  const months = tenureType === 'years' ? tenure * 12 : tenure;
  const schedule = useMemo(() => calculateEMI(loanAmount, interestRate, months).schedule, [loanAmount, interestRate, months]);

  const displayedSchedule = expanded ? schedule : schedule.slice(0, 12);

  const yearlySchedule = useMemo(() => {
    const years: { year: number; principal: number; interest: number; balance: number }[] = [];
    for (let y = 0; y < Math.ceil(months / 12); y++) {
      const yearMonths = schedule.slice(y * 12, (y + 1) * 12);
      if (yearMonths.length === 0) break;
      years.push({
        year: y + 1,
        principal: yearMonths.reduce((s, m) => s + m.principal, 0),
        interest: yearMonths.reduce((s, m) => s + m.interest, 0),
        balance: yearMonths[yearMonths.length - 1].balance,
      });
    }
    return years;
  }, [schedule, months]);

  const [viewMode, setViewMode] = useState<'yearly' | 'monthly'>('yearly');

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="card-base overflow-hidden animate-fade-in">
          <div className="p-6 md:p-8 border-b border-gray-100 dark:border-gray-800">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Table2 className="w-5 h-5 text-primary-600" />
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Amortization Schedule</h3>
              </div>
              <div className="flex bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
                <button
                  onClick={() => setViewMode('yearly')}
                  className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${
                    viewMode === 'yearly'
                      ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm'
                      : 'text-gray-500 dark:text-gray-400'
                  }`}
                >
                  Yearly
                </button>
                <button
                  onClick={() => setViewMode('monthly')}
                  className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${
                    viewMode === 'monthly'
                      ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm'
                      : 'text-gray-500 dark:text-gray-400'
                  }`}
                >
                  Monthly
                </button>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            {viewMode === 'yearly' ? (
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 dark:bg-gray-800/50">
                    <th className="px-6 py-4 text-left font-semibold text-gray-600 dark:text-gray-400">Year</th>
                    <th className="px-6 py-4 text-right font-semibold text-gray-600 dark:text-gray-400">Principal Paid</th>
                    <th className="px-6 py-4 text-right font-semibold text-gray-600 dark:text-gray-400">Interest Paid</th>
                    <th className="px-6 py-4 text-right font-semibold text-gray-600 dark:text-gray-400">Outstanding Balance</th>
                  </tr>
                </thead>
                <tbody>
                  {yearlySchedule.map((row) => (
                    <tr
                      key={row.year}
                      className="border-t border-gray-50 dark:border-gray-800/50 hover:bg-gray-50/50 dark:hover:bg-gray-800/30 transition-colors"
                    >
                      <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">{row.year}</td>
                      <td className="px-6 py-4 text-right text-emerald-600 dark:text-emerald-400 font-medium">
                        {formatCurrency(row.principal)}
                      </td>
                      <td className="px-6 py-4 text-right text-amber-600 dark:text-amber-400 font-medium">
                        {formatCurrency(row.interest)}
                      </td>
                      <td className="px-6 py-4 text-right text-gray-900 dark:text-white font-medium">
                        {formatCurrency(row.balance)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <>
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-gray-50 dark:bg-gray-800/50">
                      <th className="px-6 py-4 text-left font-semibold text-gray-600 dark:text-gray-400">Month</th>
                      <th className="px-6 py-4 text-right font-semibold text-gray-600 dark:text-gray-400">EMI</th>
                      <th className="px-6 py-4 text-right font-semibold text-gray-600 dark:text-gray-400">Principal</th>
                      <th className="px-6 py-4 text-right font-semibold text-gray-600 dark:text-gray-400">Interest</th>
                      <th className="px-6 py-4 text-right font-semibold text-gray-600 dark:text-gray-400">Balance</th>
                    </tr>
                  </thead>
                  <tbody>
                    {displayedSchedule.map((row) => (
                      <tr
                        key={row.month}
                        className="border-t border-gray-50 dark:border-gray-800/50 hover:bg-gray-50/50 dark:hover:bg-gray-800/30 transition-colors"
                      >
                        <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">{row.month}</td>
                        <td className="px-6 py-4 text-right text-gray-900 dark:text-white">
                          {formatNumber(row.emi)}
                        </td>
                        <td className="px-6 py-4 text-right text-emerald-600 dark:text-emerald-400 font-medium">
                          {formatNumber(row.principal)}
                        </td>
                        <td className="px-6 py-4 text-right text-amber-600 dark:text-amber-400 font-medium">
                          {formatNumber(row.interest)}
                        </td>
                        <td className="px-6 py-4 text-right text-gray-900 dark:text-white font-medium">
                          {formatNumber(row.balance)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {schedule.length > 12 && (
                  <div className="p-4 text-center border-t border-gray-100 dark:border-gray-800">
                    <button
                      onClick={() => setExpanded(!expanded)}
                      className="inline-flex items-center gap-2 text-sm font-medium text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors"
                    >
                      {expanded ? (
                        <>
                          Show Less <ChevronUp className="w-4 h-4" />
                        </>
                      ) : (
                        <>
                          Show All {schedule.length} Months <ChevronDown className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
