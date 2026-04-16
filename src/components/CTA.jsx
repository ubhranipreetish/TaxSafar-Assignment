import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';

export default function CTA() {
  return (
    <section className="py-24 lg:py-32 bg-white px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="bg-primary-600 rounded-xl p-10 md:p-16 lg:p-20 text-center relative overflow-hidden shadow-xl border border-primary-500">
          
          <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white opacity-10 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2" />

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 tracking-tight leading-tight relative z-10">
            Take command of <br className="hidden md:block"/>
            your financial future.
          </h2>
          
          <p className="text-lg md:text-xl text-primary-100 max-w-2xl mx-auto mb-10 relative z-10 font-medium">
             Partner with India's most advanced tax & compliance firm. We absorb the complexity, so you can execute your vision.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10">
            <Link 
              to="/contact" 
              className="group flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 bg-white text-primary-600 hover:bg-neutral-50 font-bold rounded-xl transition-all shadow-md text-[15px]"
            >
              Start Your Journey
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href="tel:+919784818899"
              className="group flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 bg-primary-700 text-white font-bold rounded-xl hover:bg-primary-800 transition-all shadow-md text-[15px]"
            >
              <Phone className="w-4 h-4" />
              Talk to an Expert
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
