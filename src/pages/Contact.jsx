import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function Contact() {
  return (
    <section className="bg-white min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-neutral-900 mb-6 tracking-tight">
            Contact our team
          </h1>
          <p className="text-lg text-neutral-500 font-medium leading-relaxed">
            Whether you're looking for compliance support, emergency assessment resolution, or proactive financial structuring, we're here to help.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start bg-white border border-neutral-200 rounded-xl shadow-sm overflow-hidden">
          
          <div className="lg:col-span-5 bg-neutral-50 p-8 lg:p-12 h-full border-r border-neutral-200">
            <h3 className="text-2xl font-bold text-neutral-900 mb-8">Get in touch</h3>
            
            <div className="space-y-10">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-lg bg-white border border-neutral-200 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-primary-600" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-neutral-900 mb-1">Call us</h4>
                  <p className="text-neutral-500 text-sm mb-2">Mon-Sat, 9am - 7pm</p>
                  <a href="tel:+919784818899" className="text-sm font-semibold text-primary-600 hover:text-primary-700">
                    +91 97848 18899
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-lg bg-white border border-neutral-200 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-primary-600" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-neutral-900 mb-1">Email support</h4>
                  <p className="text-neutral-500 text-sm mb-2">We try to reply within 2 hours.</p>
                  <a href="mailto:support@taxsafar.com" className="text-sm font-semibold text-primary-600 hover:text-primary-700">
                    support@taxsafar.com
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-lg bg-white border border-neutral-200 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-primary-600" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-neutral-900 mb-1">Corporate HQ</h4>
                  <p className="text-neutral-500 text-sm leading-relaxed">
                    TaxSafar Headquarters,<br/>
                    Financial District, Phase 2<br/>
                    India
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 p-8 lg:p-12 bg-white">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-neutral-700">First name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-lg bg-white border border-neutral-300 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all font-medium text-sm" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-neutral-700">Last name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-lg bg-white border border-neutral-300 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all font-medium text-sm" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-neutral-700">Email address</label>
                <input type="email" className="w-full px-4 py-3 rounded-lg bg-white border border-neutral-300 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all font-medium text-sm" />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-semibold text-neutral-700">Topic</label>
                <div className="relative">
                  <select className="w-full px-4 py-3 rounded-lg bg-white border border-neutral-300 text-neutral-900 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all appearance-none cursor-pointer font-medium text-sm">
                    <option>Select a topic...</option>
                    <option>Return Filing</option>
                    <option>Company Registration</option>
                    <option>Assessment & Notices</option>
                    <option>Other</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-neutral-500">
                    <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-neutral-700">Message</label>
                <textarea rows={4} className="w-full px-4 py-3 rounded-lg bg-white border border-neutral-300 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all resize-none font-medium text-sm"></textarea>
              </div>

              <button className="solid-btn w-full flex items-center justify-center gap-2 px-6 py-3 font-semibold rounded-lg text-[15px] shadow-sm">
                Send message
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
          
        </div>
      </div>
    </section>
  );
}
