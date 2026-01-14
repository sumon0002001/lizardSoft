import { Database, Workflow, Zap } from 'lucide-react';

export default function WhatIsLobster() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
            What is Lizard?
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Lizard is a digital ecosystem for all use cases. Streamline data integration,
            process automation, and more to get your data jobs done in real time.
            So you can focus on growing your business.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow">
            <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
              <Zap className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-4">
              Faster Decision-Making
            </h3>
            <p className="text-slate-600 leading-relaxed">
              Unlock a 360° view of your data and harness real-time updates to make
              informed decisions quickly.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow">
            <div className="w-16 h-16 bg-cyan-100 rounded-xl flex items-center justify-center mb-6">
              <Database className="w-8 h-8 text-cyan-600" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-4">
              Unlimited Scalability
            </h3>
            <p className="text-slate-600 leading-relaxed">
              Grow your capabilities as your business expands, without compromising
              performance.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow">
            <div className="w-16 h-16 bg-emerald-100 rounded-xl flex items-center justify-center mb-6">
              <Workflow className="w-8 h-8 text-emerald-600" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-4">
              Empowered Teams
            </h3>
            <p className="text-slate-600 leading-relaxed">
              Enable everyone in your organisation to harness the power of data and
              solve challenges collaboratively.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
