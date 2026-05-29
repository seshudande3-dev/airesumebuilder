import { useMemo } from 'react';
import { DollarSign, Percent, Clock, RotateCcw, TrendingUp, Banknote, Wallet } from 'lucide-react';
import { calculateEMI, formatCurrency } from '../utils/emi';

interface CalculatorProps {
  loanAmount: number;
  setLoanAmount: (v: number) => void;
  interestRate: number;
  setInterestRate: (v: number) => void;
  tenure: number;
  setTenure: (v: number) => void;
  tenureType: 'years' | 'months';
  setTenureType: (v: 'years' | 'months') => void;
}

export default function Calculator({
  loanAmount,
  setLoanAmount,
  interestRate,
  setInterestRate,
  tenure,
  setTenure,
  tenureType,
  setTenureType,
}: CalculatorProps) {
  const result = useMemo(() => {
    const months = tenureType === 'years' ? tenure * 12 : tenure;
    return calculateEMI(loanAmount, interestRate, months);
  }, [loanAmount, interestRate, tenure, tenureType]);

  const reset = () => {
    setLoanAmount(5000000);
    setInterestRate(8.5);
    setTenure(20);
    setTenureType('years');
  };

  const totalMonths = tenureType === 'years' ? tenure * 12 : tenure;

  const SliderInput = ({
    label,
    icon: Icon,
    value,
    onChange,
    min,
    max,
    step,
    prefix,
    suffix,
  }: {
    label: string;
    icon: React.ElementType;
    value: number;
    onChange: (v: number) => void;
    min: number;
    max: number;
    step: number;
    displayValue: string;
    prefix?: string;
    suffix?: string;
  }) => (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300">
          <Icon className="w-4 h-4 text-primary-500" />
          {label}
        </label>
        <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-800 rounded-lg px-3 py-1.5">
          {prefix && <span className="text-xs text-gray-500 dark:text-gray-400">{prefix}</span>}
          <input
            type="number"
            value={value}
            onChange={(e) => onChange(Number(e.target.value) || 0)}
            className="w-20 bg-transparent text-sm font-bold text-gray-900 dark:text-white text-right outline-none"
            min={min}
            max={max}
            step={step}
          />
          {suffix && <span className="text-xs text-gray-500 dark:text-gray-400">{suffix}</span>}
        </div>
      </div>
      <input
        type="range"
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        min={min}
        max={max}
        step={step}
        className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full appearance-none cursor-pointer accent-primary-600"
      />
      <div className="flex justify-between text-xs text-gray-400 dark:text-gray-600">
        <span>{prefix}{min}{suffix}</span>
        <span>{prefix}{max}{suffix}</span>
      </div>
    </div>
  );

  return (
    <section id="calculator" className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="section-title">
            EMI <span className="gradient-text">Calculator</span>
          </h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Calculate your monthly EMI, total interest, and view a complete amortization schedule
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2 card-base p-6 md:p-8 animate-slide-in-left">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">Loan Details</h3>
              <button
                onClick={reset}
                className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            </div>

            <div className="space-y-8">
              <SliderInput
                label="Loan Amount"
                icon={DollarSign}
                value={loanAmount}
                onChange={setLoanAmount}
                min={10000}
                max={100000000}
                step={10000}
                displayValue={formatCurrency(loanAmount)}
              />

              <SliderInput
                label="Interest Rate"
                icon={Percent}
                value={interestRate}
                onChange={setInterestRate}
                min={0.5}
                max={30}
                step={0.1}
                displayValue={`${interestRate}%`}
                suffix="%"
              />

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300">
                    <Clock className="w-4 h-4 text-primary-500" />
                    Loan Tenure
                  </label>
                  <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-800 rounded-lg px-3 py-1.5">
                    <input
                      type="number"
                      value={tenure}
                      onChange={(e) => setTenure(Number(e.target.value) || 0)}
                      className="w-14 bg-transparent text-sm font-bold text-gray-900 dark:text-white text-right outline-none"
                      min={1}
                      max={tenureType === 'years' ? 30 : 360}
                    />
                    <div className="flex bg-gray-200 dark:bg-gray-700 rounded-md overflow-hidden ml-2">
                      <button
                        onClick={() => setTenureType('years')}
                        className={`px-2 py-0.5 text-xs font-medium transition-all ${
                          tenureType === 'years'
                            ? 'bg-primary-600 text-white'
                            : 'text-gray-500 dark:text-gray-400 hover:text-gray-700'
                        }`}
                      >
                        Yr
                      </button>
                      <button
                        onClick={() => setTenureType('months')}
                        className={`px-2 py-0.5 text-xs font-medium transition-all ${
                          tenureType === 'months'
                            ? 'bg-primary-600 text-white'
                            : 'text-gray-500 dark:text-gray-400 hover:text-gray-700'
                        }`}
                      >
                        Mo
                      </button>
                    </div>
                  </div>
                </div>
                <input
                  type="range"
                  value={tenure}
                  onChange={(e) => setTenure(Number(e.target.value))}
                  min={1}
                  max={tenureType === 'years' ? 30 : 360}
                  step={1}
                  className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full appearance-none cursor-pointer accent-primary-600"
                />
                <div className="flex justify-between text-xs text-gray-400 dark:text-gray-600">
                  <span>1 {tenureType === 'years' ? 'year' : 'month'}</span>
                  <span>{tenureType === 'years' ? '30 years' : '360 months'}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-6 animate-slide-in-right">
            <div className="card-base card-hover p-6 md:p-8 bg-gradient-to-br from-primary-600 to-primary-700 dark:from-primary-700 dark:to-primary-900 border-0">
              <div className="flex items-center gap-2 text-primary-100 mb-2">
                <TrendingUp className="w-5 h-5" />
                <span className="text-sm font-medium">Monthly EMI</span>
              </div>
              <div className="text-4xl md:text-5xl font-extrabold text-white">
                {formatCurrency(result.emi)}
              </div>
              <div className="text-primary-200 text-sm mt-1">
                for {totalMonths} months
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="card-base card-hover p-5 animate-slide-up stagger-1 opacity-0">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-900/30 flex items-center justify-center">
                    <Banknote className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                  </div>
                  <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Interest</span>
                </div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                  {formatCurrency(result.totalInterest)}
                </div>
                <div className="text-xs text-gray-400 dark:text-gray-600 mt-1">
                  {((result.totalInterest / result.totalAmount) * 100).toFixed(1)}% of total payment
                </div>
              </div>

              <div className="card-base card-hover p-5 animate-slide-up stagger-2 opacity-0">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-900/30 flex items-center justify-center">
                    <Wallet className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Amount Payable</span>
                </div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                  {formatCurrency(result.totalAmount)}
                </div>
                <div className="text-xs text-gray-400 dark:text-gray-600 mt-1">
                  Principal + Interest
                </div>
              </div>
            </div>

            <div className="card-base p-5 animate-slide-up stagger-3 opacity-0">
              <div className="flex items-center justify-between mb-3 text-sm">
                <span className="font-medium text-gray-700 dark:text-gray-300">Principal vs Interest</span>
                <span className="text-gray-400 dark:text-gray-500">
                  {formatCurrency(loanAmount)} : {formatCurrency(result.totalInterest)}
                </span>
              </div>
              <div className="h-4 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-primary-500 to-primary-400 rounded-full transition-all duration-500"
                  style={{ width: `${(loanAmount / result.totalAmount) * 100}%` }}
                />
              </div>
              <div className="flex justify-between mt-2 text-xs text-gray-400 dark:text-gray-600">
                <span>Principal ({((loanAmount / result.totalAmount) * 100).toFixed(1)}%)</span>
                <span>Interest ({((result.totalInterest / result.totalAmount) * 100).toFixed(1)}%)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
