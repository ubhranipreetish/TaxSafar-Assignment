import { useEffect, useRef, useState } from 'react';
import { FileBarChart2, Scale, Building2, MapPin, Briefcase, Calculator, HandCoins, TrendingUp, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const serviceData = [
  {
    title: 'Return Filing',
    subtitle: 'GST, ITR & FSSAI',
    description: 'Expert cross-category return filing ensuring 100% compliance with rapid processing.',
    icon: FileBarChart2,
    features: ['Instant digital filing', 'Error proofing', 'Compliance tracking'],
  },
  {
    title: 'Assessment & Resolution',
    subtitle: 'Notices & Scrutiny',
    description: 'Rapid response consulting for tax notices. We draft, defend, and resolve matters swiftly.',
    icon: Scale,
    features: ['Notice reply drafting', 'Tribunal representation', 'Penalty mitigation'],
  },
  {
    title: 'Registrations',
    subtitle: 'Company & Trademark',
    description: 'Flawless incorporation for Private Limited, LLP, MSME, and IP protection.',
    icon: Building2,
    features: ['Company incorporation', 'Trademark filing', 'Director KYC'],
  },
  {
    title: 'Virtual Office',
    subtitle: 'GST & MCA Ready',
    description: 'Premium business addresses across India, fully compliant for state GST registration.',
    icon: MapPin,
    features: ['Premium address', 'Mail forwarding', 'Signage compliance'],
  },
  {
    title: 'Business Consultancy',
    subtitle: 'Startup & Strategy',
    description: 'Strategic structuring, funding compliance, and high-level tax optimization advisory.',
    icon: Briefcase,
    features: ['Tax structuring', 'Funding advisory', 'CFO services'],
  },
  {
    title: 'Cloud Accounting',
    subtitle: 'Real-time Books',
    description: 'Live bookkeeping, accounts payable/receivable, and robust monthly financial reporting.',
    icon: Calculator,
    features: ['Cloud software setup', 'Payroll management', 'Reconciliation'],
  },
  {
    title: 'Loan Assistance',
    subtitle: 'Business & Project',
    description: 'Detailed CMA data prep, project reports, and seamless banking liaison for approvals.',
    icon: HandCoins,
    features: ['CMA data prep', 'Project reporting', 'Bank liaison'],
  },
  {
    title: 'Wealth Advisory',
    subtitle: 'Investment Planning',
    description: 'Goal-centric financial planning maximizing tax efficiency and portfolio growth.',
    icon: TrendingUp,
    features: ['Tax-saving mutual funds', 'Retirement planning', 'Portfolio rebalancing'],
  },
];

export default function Services({ limit = 8 }) {
  const [visibleCards, setVisibleCards] = useState(new Set());
  const cardsRef = useRef([]);
  
  const displayedServices = serviceData.slice(0, limit);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.dataset.index);
            setVisibleCards((prev) => new Set([...prev, index]));
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );
    cardsRef.current.forEach((card) => {
      if (card) observer.observe(card);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section-padding bg-neutral-50 border-t border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-[2px] w-8 bg-primary-600" />
              <span className="text-sm font-bold text-primary-600 tracking-wider uppercase">Core Capabilities</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 leading-tight">
              Enterprise-grade financial solutions.
            </h2>
          </div>
          
          {limit < serviceData.length && (
            <Link to="/services" className="group flex items-center gap-2 text-primary-600 font-semibold hover:text-primary-700 transition-colors">
              View All Solutions
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayedServices.map((service, i) => {
            const Icon = service.icon;
            return (
              <Link
                key={i}
                to="/services"
                ref={(el) => (cardsRef.current[i] = el)}
                data-index={i}
                className={`group block bg-white border border-neutral-200 hover:border-primary-200 hover:shadow-lg rounded-xl p-6 transition-all duration-300 ${
                  visibleCards.has(i) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${i * 50}ms` }}
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="w-12 h-12 rounded-lg bg-primary-50 flex items-center justify-center group-hover:bg-primary-600 transition-colors duration-300">
                    <Icon className="w-6 h-6 text-primary-600 group-hover:text-white transition-colors duration-300" strokeWidth={2} />
                  </div>
                  <ArrowRight className="w-5 h-5 text-neutral-300 group-hover:text-primary-600 group-hover:translate-x-1 transition-all duration-300" />
                </div>

                <h3 className="text-lg font-bold text-neutral-900 mb-1">{service.title}</h3>
                <p className="text-xs font-bold text-primary-600/80 mb-3 uppercase tracking-wider">{service.subtitle}</p>
                
                <p className="text-neutral-500 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>

                <div className="space-y-2 border-t border-neutral-100 pt-4">
                  {service.features.map((feature, j) => (
                    <div key={j} className="flex items-center gap-2 text-xs font-medium text-neutral-600">
                      <CheckCircle2 className="w-3.5 h-3.5 text-primary-500" />
                      {feature}
                    </div>
                  ))}
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
