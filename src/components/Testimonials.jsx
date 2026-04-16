import { useState, useEffect, useRef } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    name: 'Rajesh Mehta',
    role: 'CEO',
    company: 'Mehta Enterprises Pvt. Ltd.',
    quote: 'TaxSafar has fundamentally shifted how we view compliance. It went from a stress-inducing bottleneck to a seamless digital experience. Their proactive support is unmatched in India.',
    rating: 5,
    initials: 'RM',
  },
  {
    name: 'Priya Sharma',
    role: 'Founder',
    company: 'StartUp Innovations',
    quote: 'We scaled from 2 to 50 employees in a year, and TaxSafar handled our exponential compliance needs flawlessly. They are the silent backbone of our financial operations.',
    rating: 5,
    initials: 'PS',
  },
  {
    name: 'Amit Patel',
    role: 'Director',
    company: 'Patel & Associates',
    quote: 'An income tax scrutiny notice used to mean weeks of lost productivity. The experts at TaxSafar resolved our tribunal matters strictly digitally, with zero hassle on our end.',
    rating: 5,
    initials: 'AP',
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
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

  const goToNext = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const goToPrev = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  const current = testimonials[currentIndex];

  return (
    <section ref={sectionRef} className="section-padding bg-white border-t border-neutral-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className={`flex flex-col lg:flex-row lg:items-end justify-between gap-10 mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-[2px] w-8 bg-primary-600" />
              <span className="text-sm font-bold text-primary-600 tracking-wider uppercase">Client Success</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 leading-tight">
              Trusted by visionary <br className="hidden md:block"/> leaders.
            </h2>
          </div>
          
          <div className="flex items-center gap-3">
            <button
              onClick={goToPrev}
              className="w-12 h-12 rounded-full border border-neutral-200 bg-white flex items-center justify-center text-neutral-600 hover:border-primary-600 hover:text-primary-600 hover:shadow-md transition-all group"
            >
              <ChevronLeft className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" />
            </button>
            <button
              onClick={goToNext}
              className="w-12 h-12 rounded-full border border-neutral-200 bg-white flex items-center justify-center text-neutral-600 hover:border-primary-600 hover:text-primary-600 hover:shadow-md transition-all group"
            >
              <ChevronRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>

        <div className={`relative transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          
          <div className="absolute inset-0 bg-primary-50 rounded-xl translate-x-3 translate-y-3 md:translate-x-6 md:translate-y-6" />
          
          <div className="bg-white border border-neutral-200 rounded-xl p-8 md:p-14 lg:p-16 relative z-10">
            <Quote className="absolute top-10 right-10 lg:right-16 w-32 h-32 text-neutral-50 -rotate-12" strokeWidth={1} />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 relative min-h-[300px] md:min-h-[200px]">
              <div className="lg:col-span-8">
                <div className="flex gap-1.5 mb-8">
                  {[...Array(current.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-2xl md:text-3xl text-neutral-800 leading-snug font-medium">
                  "{current.quote}"
                </p>
              </div>

              <div className="lg:col-span-4 flex flex-col justify-end lg:items-end lg:text-right border-t lg:border-t-0 lg:border-l border-neutral-100 pt-8 lg:pt-0 lg:pl-8">
                <div className="w-14 h-14 rounded-full bg-primary-50 text-primary-600 font-bold text-lg mb-4 flex items-center justify-center lg:ml-auto">
                  {current.initials}
                </div>
                <div className="font-bold text-neutral-900 text-lg mb-1 tracking-tight">{current.name}</div>
                <div className="text-neutral-500 font-medium text-sm mb-1">{current.role}</div>
                <div className="text-primary-600 text-sm font-semibold">{current.company}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
