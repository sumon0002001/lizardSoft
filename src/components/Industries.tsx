import { Truck, Factory, ShoppingBag, Car } from 'lucide-react';

const industries = [
  {
    icon: Truck,
    title: 'Logistics',
    description: 'At Lobster, we\'ve been helping logistics companies thrive for over 20 years. Our no-code tech puts powerful, customisable solutions at your fingertips, so you can focus on what matters most – delivering excellence across the supply chain.',
    color: 'blue',
  },
  {
    icon: Factory,
    title: 'Manufacturing',
    description: 'Seamlessly connect your factory floor with the entire supply chain. By eliminating bottlenecks and enhancing visibility, Lobster delivers agile, data-driven decisions that boost efficiency, reduce downtime, and optimise production performance.',
    color: 'cyan',
  },
  {
    icon: ShoppingBag,
    title: 'Retail',
    description: 'Unlock the full potential of your retail data with Lobster. Our powerful, customisable, no-code tech breaks down silos for data that moves faster than any trend. No more outdated systems. It\'s time for real-time insights that drive efficiency.',
    color: 'emerald',
  },
  {
    icon: Car,
    title: 'Automotive',
    description: 'Lobster turns your automotive data into your greatest asset. Our intuitive, no-code approach streamlines connectivity, transforming fragmented systems into a seamless flow of insights. Leave behind inefficiencies and embrace data-driven precision.',
    color: 'orange',
  },
];

const colorClasses = {
  blue: {
    bg: 'bg-blue-100',
    text: 'text-blue-600',
    hover: 'hover:border-blue-300',
  },
  cyan: {
    bg: 'bg-cyan-100',
    text: 'text-cyan-600',
    hover: 'hover:border-cyan-300',
  },
  emerald: {
    bg: 'bg-emerald-100',
    text: 'text-emerald-600',
    hover: 'hover:border-emerald-300',
  },
  orange: {
    bg: 'bg-orange-100',
    text: 'text-orange-600',
    hover: 'hover:border-orange-300',
  },
};

export default function Industries() {
  return (
    <section className="py-24 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Where We Help
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Explore how Lizard is transforming data-driven tasks in your industry.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {industries.map((industry, index) => {
            const Icon = industry.icon;
            const colors = colorClasses[industry.color as keyof typeof colorClasses];

            return (
              <div
                key={index}
                className={`bg-slate-800 rounded-2xl p-8 border border-slate-700 ${colors.hover} transition-all duration-300 hover:shadow-xl`}
              >
                <div className={`w-16 h-16 ${colors.bg} rounded-xl flex items-center justify-center mb-6`}>
                  <Icon className={`w-8 h-8 ${colors.text}`} />
                </div>
                <h3 className="text-2xl font-bold mb-4">{industry.title}</h3>
                <p className="text-slate-300 leading-relaxed">
                  {industry.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
