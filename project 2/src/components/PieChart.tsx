import { useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { calculateEMI, formatCurrency } from '../utils/emi';

interface PieChartProps {
  loanAmount: number;
  interestRate: number;
  tenure: number;
  tenureType: 'years' | 'months';
}

const COLORS = ['#3b82f6', '#f59e0b'];

export default function EMIPieChart({ loanAmount, interestRate, tenure, tenureType }: PieChartProps) {
  const data = useMemo(() => {
    const months = tenureType === 'years' ? tenure * 12 : tenure;
    const result = calculateEMI(loanAmount, interestRate, months);
    return [
      { name: 'Principal', value: parseFloat(loanAmount.toFixed(2)) },
      { name: 'Interest', value: parseFloat(result.totalInterest.toFixed(2)) },
    ];
  }, [loanAmount, interestRate, tenure, tenureType]);

  const CustomTooltip = ({ active, payload }: { active?: boolean; payload?: Array<{ name: string; value: number }> }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-gray-800 px-4 py-2 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700">
          <p className="text-sm font-semibold text-gray-900 dark:text-white">{payload[0].name}</p>
          <p className="text-sm text-gray-600 dark:text-gray-400">{formatCurrency(payload[0].value)}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <section className="py-16 bg-gray-50/50 dark:bg-gray-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="card-base p-6 md:p-8 animate-fade-in">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Payment Breakdown</h3>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={130}
                  paddingAngle={4}
                  dataKey="value"
                  animationBegin={0}
                  animationDuration={800}
                >
                  {data.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend
                  verticalAlign="bottom"
                  iconType="circle"
                  formatter={(value: string) => (
                    <span className="text-sm text-gray-700 dark:text-gray-300">{value}</span>
                  )}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-4">
            {data.map((item, index) => (
              <div
                key={item.name}
                className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50"
              >
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: COLORS[index] }}
                />
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{item.name}</p>
                  <p className="text-sm font-bold text-gray-900 dark:text-white">
                    {formatCurrency(item.value)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
