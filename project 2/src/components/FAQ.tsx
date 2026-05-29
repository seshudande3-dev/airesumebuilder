import { useState } from 'react';
import { HelpCircle, ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: 'What does EMI stand for?',
    a: 'EMI stands for Equated Monthly Installment. It is the fixed amount a borrower pays to the lender every month until the loan is fully repaid. Each EMI consists of a portion that goes toward the principal and a portion that covers the interest.',
  },
  {
    q: 'How does the interest rate affect my EMI?',
    a: 'A higher interest rate increases your EMI and the total interest you pay over the loan tenure. Even a small change in the interest rate can significantly affect the total cost of the loan, especially for long tenures. It is advisable to compare rates from multiple lenders before committing.',
  },
  {
    q: 'Is it better to have a shorter or longer loan tenure?',
    a: 'A shorter tenure means higher monthly EMI but less total interest paid. A longer tenure reduces your monthly EMI but increases the total interest outgo. Choose based on your monthly budget and financial goals. If you can afford a higher EMI, a shorter tenure saves money in the long run.',
  },
  {
    q: 'Can I prepay my loan to reduce the EMI or tenure?',
    a: 'Yes, most lenders allow part-prepayment or full prepayment of loans. Making a prepayment reduces the outstanding principal, which can either reduce your EMI amount or shorten the loan tenure. Check with your lender about any prepayment charges that may apply.',
  },
  {
    q: 'What is an amortization schedule?',
    a: 'An amortization schedule is a detailed table showing each monthly payment broken down into principal and interest components. It also shows the remaining loan balance after each payment. This helps you understand how your loan is being repaid over time.',
  },
  {
    q: 'Does EMI change during the loan period?',
    a: 'For fixed-rate loans, the EMI remains constant throughout the tenure. For floating-rate loans, the EMI can change when the interest rate is revised by the lender. Some lenders adjust the tenure instead of the EMI amount when rates change.',
  },
  {
    q: 'What happens if I miss an EMI payment?',
    a: 'Missing an EMI payment can result in late fees, penalty charges, and a negative impact on your credit score. Continued defaults can lead to legal action and loan recall. Always ensure timely payments or contact your lender proactively if you anticipate difficulty.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-16 md:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 animate-fade-in">
          <div className="inline-flex items-center gap-2 bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 rounded-full px-4 py-1.5 text-sm font-medium mb-4">
            <HelpCircle className="w-4 h-4" />
            FAQ
          </div>
          <h2 className="section-title">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
          <p className="section-subtitle">Everything you need to know about EMI calculations</p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`card-base overflow-hidden transition-all duration-300 ${
                openIndex === index ? 'ring-1 ring-primary-200 dark:ring-primary-800' : ''
              }`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-5 text-left"
              >
                <span className="text-base font-semibold text-gray-900 dark:text-white pr-4">{faq.q}</span>
                <ChevronDown
                  className={`w-5 h-5 text-gray-400 dark:text-gray-500 transition-transform duration-300 shrink-0 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="px-5 pb-5 text-gray-600 dark:text-gray-400 leading-relaxed">
                  {faq.a}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
