import { useState } from 'react';
import { useDarkMode } from './hooks/useDarkMode';
import Header from './components/Header';
import Calculator from './components/Calculator';
import EMIPieChart from './components/PieChart';
import AmortizationTable from './components/AmortizationTable';
import AboutEMI from './components/AboutEMI';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const { isDark, toggle } = useDarkMode();
  const [loanAmount, setLoanAmount] = useState(5000000);
  const [interestRate, setInterestRate] = useState(8.5);
  const [tenure, setTenure] = useState(20);
  const [tenureType, setTenureType] = useState<'years' | 'months'>('years');

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-300" style={{ fontFamily: "'Inter', sans-serif" }}>
      <Header isDark={isDark} toggleDark={toggle} />

      <section className="relative overflow-hidden bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 dark:from-primary-800 dark:via-primary-900 dark:to-gray-950 py-20 md:py-28">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-primary-300 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4 animate-slide-up">
            EMI Calculator
          </h1>
          <p className="text-lg md:text-xl text-primary-100 max-w-2xl mx-auto mb-8 animate-slide-up stagger-1 opacity-0">
            Calculate your loan EMI, total interest payable, and view a detailed amortization schedule — all in one place.
          </p>
          <a
            href="#calculator"
            className="inline-flex items-center gap-2 bg-white text-primary-700 font-semibold px-8 py-3.5 rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200 animate-slide-up stagger-2 opacity-0"
          >
            Start Calculating
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
          </a>
        </div>
      </section>

      <Calculator
        loanAmount={loanAmount}
        setLoanAmount={setLoanAmount}
        interestRate={interestRate}
        setInterestRate={setInterestRate}
        tenure={tenure}
        setTenure={setTenure}
        tenureType={tenureType}
        setTenureType={setTenureType}
      />

      <EMIPieChart
        loanAmount={loanAmount}
        interestRate={interestRate}
        tenure={tenure}
        tenureType={tenureType}
      />

      <AmortizationTable
        loanAmount={loanAmount}
        interestRate={interestRate}
        tenure={tenure}
        tenureType={tenureType}
      />

      <AboutEMI />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  );
}
