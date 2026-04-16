import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Phone } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setIsMobileMenuOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsServicesOpen(false);
  }, [location.pathname]);

  const services = [
    'Return Filing',
    'Assessment & Notice Resolution',
    'Registrations & Compliance',
    'Virtual Office Facilities',
    'Consultancy & Compliances',
    'Virtual Accounting',
    'Financial Planning',
  ];

  const navLinkClass = ({ isActive }) =>
    `px-4 py-2 text-sm font-medium transition-colors rounded-lg flex items-center gap-1 ${
      isActive 
        ? 'text-primary-600 bg-primary-50' 
        : 'text-neutral-600 hover:text-primary-600 hover:bg-neutral-50'
    }`;

  return (
    <>
      <div className="bg-neutral-900 text-neutral-300 text-xs py-2 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-6">
            <a href="mailto:support@taxsafar.com" className="hover:text-white transition-colors">
              support@taxsafar.com
            </a>
            <a href="tel:+919784818899" className="hover:text-white transition-colors">
              +91 97848 18899
            </a>
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-white transition-colors">Login</a>
            <span className="text-neutral-600">|</span>
            <a href="#" className="hover:text-white transition-colors">Register</a>
            <span className="text-neutral-600">|</span>
            <a href="#" className="text-primary-400 hover:text-primary-300 transition-colors font-medium">Partner Login</a>
          </div>
        </div>
      </div>

      <nav
        className={`sticky top-0 z-50 transition-all duration-200 ${
          isScrolled
            ? 'bg-white shadow-sm border-b border-neutral-200'
            : 'bg-white border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <Link to="/" className="flex items-center group">
              <img src="https://taxsafar.com/assets/images/logo/login.png" alt="TaxSafar Logo" className="h-10 object-contain" />
            </Link>

            <div className="hidden lg:flex items-center gap-1">
              <NavLink to="/" className={navLinkClass}>Home</NavLink>

              <NavLink to="/services" className={navLinkClass}>Services</NavLink>

              <NavLink to="/about" className={navLinkClass}>About Us</NavLink>
              <NavLink to="/contact" className={navLinkClass}>Contact</NavLink>
            </div>

            <div className="hidden lg:flex items-center gap-5">
              <a href="tel:+919784818899" className="flex items-center gap-2 text-sm text-neutral-600 hover:text-neutral-900 transition-colors">
                <Phone className="w-4 h-4 text-primary-600" />
                <span className="font-medium">+91 97848 18899</span>
              </a>
              <Link to="/contact" className="solid-btn px-6 py-2.5 rounded-lg text-sm font-semibold">
                Get Started
              </Link>
            </div>

            <button className="lg:hidden p-2 rounded-lg text-neutral-600 hover:bg-neutral-100 transition-colors" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <div className={`lg:hidden transition-all duration-300 overflow-hidden bg-white border-b border-neutral-100 ${isMobileMenuOpen ? 'max-h-[500px]' : 'max-h-0'}`}>
          <div className="px-4 py-4 space-y-1">
            <Link to="/" className="block px-4 py-3 text-sm font-medium text-neutral-700 hover:bg-neutral-50 hover:text-primary-600 rounded-lg">Home</Link>
            <Link to="/services" className="block px-4 py-3 text-sm font-medium text-neutral-700 hover:bg-neutral-50 hover:text-primary-600 rounded-lg">Services</Link>
            <Link to="/about" className="block px-4 py-3 text-sm font-medium text-neutral-700 hover:bg-neutral-50 hover:text-primary-600 rounded-lg">About Us</Link>
            <Link to="/contact" className="block px-4 py-3 text-sm font-medium text-neutral-700 hover:bg-neutral-50 hover:text-primary-600 rounded-lg">Contact</Link>
            <div className="pt-4 mt-2 border-t border-neutral-100">
              <Link to="/contact" className="block text-center w-full solid-btn px-5 py-3 rounded-lg text-sm font-semibold">
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
