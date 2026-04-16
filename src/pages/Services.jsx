import ServicesGrid from '../components/Services';

export default function Services() {
  return (
    <>
      <section className="relative pt-24 pb-16 lg:pt-32 lg:pb-24 bg-white overflow-hidden border-b border-neutral-100">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGcgc3Ryb2tlPSIjMDAwMDAwIiBzdHJva2Utb3BhY2l0eT0iMC4wMyIgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIj48cGF0aCBkPSJNMCAwdjQwaDQwViB6Ii8+PC9nPjwvc3ZnPg==')] [mask-image:linear-gradient(to_bottom,black_40%,transparent_100%)]" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
          <div className="max-w-3xl mx-auto">
            
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-50 text-primary-600 font-semibold text-sm mb-6 border border-primary-100 shadow-sm transition-all hover:bg-primary-100">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-600"></span>
              </span>
              Our Expertise
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-neutral-900 mb-6 tracking-tight leading-[1.15]">
              Comprehensive <span className="text-primary-600">Financial Suite.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-neutral-500 leading-relaxed max-w-2xl mx-auto font-medium">
              From seamless incorporations to complex tribunal resolutions. Explore our end-to-end service catalogue designed to scale with your business.
            </p>
          </div>
        </div>
      </section>

      <div className="bg-neutral-50 py-12">
        <ServicesGrid limit={12} />
      </div>
    </>
  );
}
