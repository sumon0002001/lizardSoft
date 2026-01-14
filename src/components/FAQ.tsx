import { Plus, Minus } from 'lucide-react';
import { useState } from 'react';

const faqs = [
  {
    question: 'What does Lizard do?',
    answer: 'Lizard simplifies data integration and management, enabling you to streamline operations, enhance collaboration, and make data-driven decisions – all without requiring technical expertise.',
  },
  {
    question: 'Can Lizard support my industry?',
    answer: 'Yes, our solutions support businesses across various industries, especially those with complex supply chains like manufacturing, retail, and automotive.',
  },
  {
    question: 'How quickly can I see results?',
    answer: 'With our no-code platform and pre-built Data Products, you can deploy solutions rapidly and start seeing benefits almost immediately.',
  },
  {
    question: 'How much does Lizard cost?',
    answer: 'Our pricing is tailored to your specific needs but always fair. Please contact our Sales Team for a custom quote.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
            Good Questions, Already Answered
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-md transition-shadow"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-slate-50 transition-colors"
              >
                <span className="text-lg font-semibold text-slate-900 pr-4">
                  {faq.question}
                </span>
                {openIndex === index ? (
                  <Minus className="w-5 h-5 text-blue-600 flex-shrink-0" />
                ) : (
                  <Plus className="w-5 h-5 text-slate-400 flex-shrink-0" />
                )}
              </button>

              {openIndex === index && (
                <div className="px-6 pb-5">
                  <p className="text-slate-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
