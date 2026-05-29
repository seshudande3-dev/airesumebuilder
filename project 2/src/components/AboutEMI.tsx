import { BookOpen, Home, Car, GraduationCap, Briefcase } from 'lucide-react';

export default function AboutEMI() {
  const features = [
    {
      icon: Home,
      title: 'Home Loans',
      description: 'Calculate EMI for home loans with varying interest rates and tenures up to 30 years.',
      color: 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400',
    },
    {
      icon: Car,
      title: 'Car Loans',
      description: 'Plan your car purchase with accurate EMI calculations for auto financing.',
      color: 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400',
    },
    {
      icon: GraduationCap,
      title: 'Education Loans',
      description: 'Estimate monthly payments for education loans and plan your academic finances.',
      color: 'bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400',
    },
    {
      icon: Briefcase,
      title: 'Personal Loans',
      description: 'Calculate personal loan EMIs for weddings, travel, or any other expenses.',
      color: 'bg-rose-50 dark:bg-rose-900/20 text-rose-600 dark:text-rose-400',
    },
  ];

  return (
    <section id="about" className="py-16 md:py-24 bg-gray-50/50 dark:bg-gray-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 animate-fade-in">
          <div className="inline-flex items-center gap-2 bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 rounded-full px-4 py-1.5 text-sm font-medium mb-4">
            <BookOpen className="w-4 h-4" />
            Learn About EMI
          </div>
          <h2 className="section-title">
            What is <span className="gradient-text">EMI</span>?
          </h2>
          <p className="section-subtitle max-w-3xl mx-auto">
            EMI (Equated Monthly Installment) is a fixed payment amount made by a borrower to a lender at a specified date each month. EMIs cover both principal and interest each month, ensuring the loan is fully repaid by the end of the tenure.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={`card-base card-hover p-6 animate-slide-up stagger-${index + 1} opacity-0`}
            >
              <div className={`w-12 h-12 rounded-xl ${feature.color} flex items-center justify-center mb-4`}>
                <feature.icon className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{feature.title}</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="card-base p-8 md:p-10">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">How is EMI Calculated?</h3>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                The EMI is calculated using the standard amortization formula that takes into account the principal amount, interest rate, and loan tenure.
              </p>
              <div className="bg-primary-50 dark:bg-primary-900/20 rounded-xl p-5">
                <p className="text-sm font-mono text-primary-800 dark:text-primary-200">
                  EMI = P &times; r &times; (1+r)<sup>n</sup> / ((1+r)<sup>n</sup> - 1)
                </p>
                <div className="mt-3 space-y-1 text-xs text-primary-700 dark:text-primary-300">
                  <p><strong>P</strong> = Principal Loan Amount</p>
                  <p><strong>r</strong> = Monthly Interest Rate (Annual Rate / 12 / 100)</p>
                  <p><strong>n</strong> = Loan Tenure in Months</p>
                </div>
              </div>
            </div>
            <div className="space-y-3">
              {[
                { label: 'Higher Loan Amount', effect: 'Higher EMI', direction: 'up' },
                { label: 'Higher Interest Rate', effect: 'Higher EMI', direction: 'up' },
                { label: 'Longer Tenure', effect: 'Lower EMI, More Interest', direction: 'down' },
                { label: 'Shorter Tenure', effect: 'Higher EMI, Less Interest', direction: 'up' },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-800/50">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{item.label}</span>
                  <span className={`text-sm font-semibold ${item.direction === 'up' ? 'text-amber-600 dark:text-amber-400' : 'text-emerald-600 dark:text-emerald-400'}`}>
                    {item.effect}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
