import { RefreshCw, Package, Settings, ShoppingCart, UserCircle, Network, Workflow, Users } from 'lucide-react';

const useCases = [
  {
    icon: RefreshCw,
    title: 'Legacy Modernisation',
    description: 'Upgrade your legacy systems with Lobster\'s no-code integration. Keep your key features while adding new capabilities – without starting over.',
  },
  {
    icon: Package,
    title: 'TMS & WMS Integration',
    description: 'Connect your TMS and WMS for streamlined logistics, improved efficiency, and cost savings with Lobster\'s simple integration.',
  },
  {
    icon: Settings,
    title: 'ERP Integration',
    description: 'Integrate, automate, and optimise your ERP with Lobster to drive business efficiency and growth – so you can focus on what matters.',
  },
  {
    icon: ShoppingCart,
    title: 'Omnichannel Integration',
    description: 'Unify your systems from inventory to CRM – so your data flows seamlessly, driving sales and customer loyalty.',
  },
  {
    icon: UserCircle,
    title: 'Self-Service Portals',
    description: 'Create custom self-service portals that match your brand and meet your needs – simply drag and drop.',
  },
  {
    icon: Network,
    title: 'Supply Chain Management',
    description: 'Unify your systems, optimise operations, and gain real-time insights with Lobster\'s no-code supply chain management.',
  },
  {
    icon: Workflow,
    title: 'Process Automation',
    description: 'Streamline workflows and boost productivity with Lobster\'s no-code process automation for smoother operations.',
  },
  {
    icon: Users,
    title: 'Supplier Relationship Management',
    description: 'Simplify processes, improve communication, and optimise partnerships with Lobster\'s user-friendly tools.',
  },
];

export default function UseCases() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
            Explore Our Use Cases
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            From automating workflows to gaining real-time insights, Lizard transforms
            complex data challenges into opportunities for growth.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {useCases.map((useCase, index) => {
            const Icon = useCase.icon;

            return (
              <div
                key={index}
                className="group bg-gradient-to-br from-slate-50 to-white rounded-xl p-6 border border-slate-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300"
              >
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-600 transition-colors">
                  <Icon className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  {useCase.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {useCase.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
