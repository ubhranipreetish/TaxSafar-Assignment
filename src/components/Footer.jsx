import { Link } from 'react-router-dom';
import { Mail, Phone, ArrowUpRight, MapPin } from 'lucide-react';

export default function Footer() {
  const serviceLinks = [
    { name: 'Return Filing', path: '/services' },
    { name: 'GST Registration', path: '/services' },
    { name: 'Assessment Resolution', path: '/services' },
    { name: 'Virtual Accounting', path: '/services' },
    { name: 'Financial Planning', path: '/services' },
  ];

  const companyLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <footer className="bg-neutral-50 border-t border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          
          <div className="lg:col-span-4">
            <Link to="/" className="flex items-center mb-6">
              <img src="https://taxsafar.com/assets/images/logo/login.png" alt="TaxSafar Logo" className="h-10 object-contain" />
            </Link>
            <p className="text-neutral-600 mb-8 max-w-sm leading-relaxed text-sm">
              Your comprehensive partner for all tax, legal, and compliance needs. We combine expert knowledge with digital efficiency.
            </p>
            <div className="space-y-4">
              <a href="mailto:support@taxsafar.com" className="group flex items-center gap-3 text-neutral-600 hover:text-primary-600 transition-colors">
                <div className="w-10 h-10 rounded-full bg-white border border-neutral-200 flex items-center justify-center group-hover:border-primary-200 group-hover:bg-primary-50 transition-all">
                  <Mail className="w-4 h-4" />
                </div>
                <span className="text-sm font-medium">support@taxsafar.com</span>
              </a>
              <a href="tel:+919784818899" className="group flex items-center gap-3 text-neutral-600 hover:text-primary-600 transition-colors">
                <div className="w-10 h-10 rounded-full bg-white border border-neutral-200 flex items-center justify-center group-hover:border-primary-200 group-hover:bg-primary-50 transition-all">
                  <Phone className="w-4 h-4" />
                </div>
                <span className="text-sm font-medium">+91 97848 18899</span>
              </a>
              <div className="group flex items-center gap-3 text-neutral-600">
                <div className="w-10 h-10 rounded-full bg-white border border-neutral-200 flex items-center justify-center">
                  <MapPin className="w-4 h-4" />
                </div>
                <span className="text-sm font-medium">Headquarters, India</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-sm font-bold text-neutral-900 uppercase tracking-widest mb-6 border-l-2 border-primary-600 pl-3">Company</h4>
            <ul className="space-y-4">
              {companyLinks.map((link, i) => (
                <li key={i}>
                  <Link to={link.path} className="group flex items-center gap-2 text-sm text-neutral-600 hover:text-primary-600 transition-colors">
                    <span>{link.name}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-sm font-bold text-neutral-900 uppercase tracking-widest mb-6 border-l-2 border-primary-600 pl-3">Services</h4>
            <ul className="space-y-4">
              {serviceLinks.map((link, i) => (
                <li key={i}>
                  <Link to={link.path} className="group flex items-center gap-2 text-sm text-neutral-600 hover:text-primary-600 transition-colors">
                    <span>{link.name}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <div className="bg-white border border-neutral-200 p-6 rounded-xl">
              <h4 className="text-sm font-bold text-neutral-900 mb-2">Subscribe</h4>
              <p className="text-xs text-neutral-500 mb-4">Get the latest tax updates delivered directly.</p>
              <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
                <input
                  type="email"
                  placeholder="Email address"
                  className="w-full px-4 py-3 rounded-lg bg-neutral-50 border border-neutral-200 text-neutral-900 placeholder-neutral-400 text-sm focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all"
                />
                <button className="w-full solid-btn py-3 font-semibold rounded-lg text-sm">
                  Subscribe Now
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-neutral-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-neutral-500 font-medium">
            <p>&copy; {new Date().getFullYear()} TaxSafar. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <a href="#" className="hover:text-primary-600 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-primary-600 transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
