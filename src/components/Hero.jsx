import { ArrowRight, ChevronRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative pt-24 pb-20 lg:pt-32 lg:pb-32 overflow-hidden bg-white">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGcgc3Ryb2tlPSIjMDAwMDAwIiBzdHJva2Utb3BhY2l0eT0iMC4wNSIgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIj48cGF0aCBkPSJNMCAwdjQwaDQwViB6Ii8+PC9nPjwvc3ZnPg==')] [mask-image:linear-gradient(to_bottom,black_20%,transparent_100%)]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
        <div className="inline-flex flex-col items-center max-w-4xl mx-auto">
          
          <div className="animate-fade-in-up">
            <div className="bg-white border border-neutral-200 text-neutral-600 inline-flex items-center gap-2.5 px-4 py-2 rounded-full mb-8 shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-600"></span>
              </span>
              <span className="text-sm font-semibold tracking-wide">
                India's Reliable Tax & Financial Partner
              </span>
            </div>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-[5rem] font-extrabold text-neutral-900 mb-6 leading-[1.1] tracking-tight animate-fade-in-up delay-100">
            Simplifying compliance for <br className="hidden md:block"/>
            <span className="text-primary-600">ambitious businesses.</span>
          </h1>

          <p className="text-lg md:text-xl text-neutral-500 max-w-2xl mx-auto mb-10 animate-fade-in-up delay-200 leading-relaxed font-medium">
            We combine world-class CA expertise with digital precision to handle your returns, registrations, and accounting effortlessly.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto animate-fade-in-up delay-300">
            <Link 
              to="/contact" 
              className="group flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-3.5 bg-primary-600 text-white font-semibold rounded-xl hover:bg-primary-700 transition-all shadow-md hover:shadow-lg text-[15px]"
            >
              Book Free Consultation
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            
            <Link 
              to="/services" 
              className="group flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-3.5 bg-white border border-neutral-300 text-neutral-700 font-semibold rounded-xl hover:bg-neutral-50 hover:border-neutral-400 transition-all text-[15px]"
            >
              Explore Services
              <ChevronRight className="w-4 h-4 text-neutral-400 group-hover:text-neutral-600 group-hover:translate-x-1 transition-all" />
            </Link>
          </div>

          <div className="mt-16 pt-8 border-t border-neutral-100 flex flex-wrap justify-center gap-x-8 gap-y-4 animate-fade-in-up delay-300 w-full max-w-3xl">
            {['ISO 9001:2015 Certified', 'Data Encryption', 'Dedicated Account Managers'].map((item, idx) => (
              <div key={idx} className="flex items-center gap-2 text-sm text-neutral-500 font-medium">
                <CheckCircle2 className="w-4 h-4 text-primary-600" />
                {item}
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
