import { Building2 } from 'lucide-react';

const companies = [
  'Haribo', 'Hermes', 'Honold', 'HP', 'Jägermeister', 'KLM',
  'Liebherr', 'Coop', 'Bergzeit', 'Arla Foods', 'Acer'
];

export default function LogoCarousel() {
  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">
            Trusted by Industry Leaders.
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            With flexibility at its core, Lizard innovations have helped over 2,000 customers
            take control of their data journey.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
          {companies.map((company, index) => (
            <div
              key={index}
              className="flex items-center justify-center p-6 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors group"
            >
              <div className="text-center">
                <Building2 className="w-12 h-12 text-slate-400 group-hover:text-slate-600 transition-colors mx-auto mb-2" />
                <span className="text-sm font-semibold text-slate-700">{company}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
