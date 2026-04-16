import { useEffect, useRef, useState } from 'react';
import { BadgeCheck, Zap, Lock, CircleDollarSign, Headphones, Globe } from 'lucide-react';

const features = [
  {
    icon: BadgeCheck,
    title: 'Elite CA Knowledge',
    description: 'Our chartered accountants have decades of combined experience navigating India\'s complex tax landscape.',
  },
  {
    icon: Zap,
    title: 'Lightning Processing',
    description: 'Proprietary digital workflows allow us to complete filings in half the time of traditional agencies.',
  },
  {
    icon: Lock,
    title: 'Bank-Grade Security',
    description: 'End-to-end encryption and stringent access controls guarantee your financial data remains completely private.',
  },
  {
    icon: CircleDollarSign,
    title: 'Transparent Edge',
    description: 'Premium service without the premium shock. Fixed-fee structures with zero hidden surprises.',
  },
  {
    icon: Headphones,
    title: 'Dedicated Managers',
    description: 'Say goodbye to support tickets. Get a direct line to your dedicated relationship manager.',
  },
  {
    icon: Globe,
    title: 'Pan-India Reach',
    description: 'Whether you operate carefully in one state or ambitiously across all 28, our experts have you covered.',
  },
];

export default function WhyChooseUs() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className={`max-w-3xl mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="flex items-center gap-3 mb-4">
            <div className="h-[2px] w-8 bg-primary-600" />
            <span className="text-sm font-bold text-primary-600 tracking-wider uppercase">The TaxSafar Advantage</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 leading-tight">
            Designed for businesses that <br className="hidden md:block"/>
            demand <span className="text-primary-600">excellence.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <div
                key={i}
                className={`group relative p-8 minimal-card rounded-xl ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center mb-6 group-hover:bg-primary-600 group-hover:text-white transition-colors duration-300">
                  <Icon className="w-6 h-6" strokeWidth={2} />
                </div>
                
                <h3 className="text-xl font-bold text-neutral-900 mb-3 tracking-tight">{feature.title}</h3>
                <p className="text-neutral-600 leading-relaxed text-sm">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
