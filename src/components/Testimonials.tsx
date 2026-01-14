import { Quote, User } from 'lucide-react';

const testimonials = [
  {
    name: 'Emil Helk',
    role: 'Operations Director',
    quote: 'Our EDI projects now take around 2 months instead of 5–6, which has really accelerated our operations, changing them for the better.',
  },
  {
    name: 'Oliver Blum',
    role: 'Supply Chain Manager',
    quote: 'We were able to create transparency and reliability throughout the cold chain, enabling proactive action, improving product quality, and strengthening our customers\' trust.',
  },
  {
    name: 'Frank Glienke',
    role: 'Logistics Lead',
    quote: 'Lobster made a huge difference for us, improving both the quality and efficiency of our logistics by automating our processes.',
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
            Success Stories
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Discover how industry leaders are transforming their operations with Lobster's
            innovative data solutions.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-slate-50 to-white rounded-2xl p-8 border border-slate-200 hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                  <User className="w-8 h-8 text-blue-600" />
                </div>
                <Quote className="w-10 h-10 text-blue-200" />
              </div>

              <p className="text-slate-700 text-lg mb-6 leading-relaxed italic">
                "{testimonial.quote}"
              </p>

              <div className="border-t border-slate-200 pt-4">
                <p className="font-bold text-slate-900">{testimonial.name}</p>
                <p className="text-slate-600 text-sm">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
