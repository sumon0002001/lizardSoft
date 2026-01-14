import { Mail, MapPin, Award } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="text-2xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
              Lizard Soft
            </h3>
            <p className="text-slate-400 leading-relaxed mb-4">
              The user-friendly toolkit for total data control. Connect your people and data for a better future.
            </p>
            <div className="flex items-start gap-2 text-slate-400 text-sm">
              <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
              <div>
                <p>45 Stationsplein,  </p>
                <p>Rotterdam, AK 3013, Netherlands</p>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-lg">Solutions</h4>
            <ul className="space-y-2 text-slate-400">
              <li><a href="#" className="hover:text-white transition-colors">ERP Integration</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Process Automation</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Supply Chain</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Self-Service Portals</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-lg">Industries</h4>
            <ul className="space-y-2 text-slate-400">
              <li><a href="#" className="hover:text-white transition-colors">Logistics</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Manufacturing</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Retail</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Automotive</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-lg">Company</h4>
            <ul className="space-y-2 text-slate-400">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-blue-400" />
                <span className="text-sm text-slate-400">4.8/5 on G2</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-blue-400" />
                <span className="text-sm text-slate-400">4.7/5 on Capterra</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-slate-400" />
              <a href="mailto:info@lobster-world.com" className="text-slate-400 hover:text-white transition-colors text-sm">
             info@lizardglobal.sbs               </a>
            </div>
          </div>

          <div className="mt-8 text-center text-slate-500 text-sm">
            <p>&copy; {new Date().getFullYear()} Lizard Soft. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
