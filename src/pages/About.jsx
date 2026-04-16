import WhyChooseUs from '../components/WhyChooseUs';

export default function About() {
  return (
    <>
      <section className="pt-24 pb-16 lg:pt-32 lg:pb-24 bg-white border-b border-neutral-200 text-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-3 mb-6 justify-center">
            <div className="h-[2px] w-8 bg-primary-600" />
            <span className="text-sm font-bold text-primary-600 tracking-wider uppercase">Our Story</span>
            <div className="h-[2px] w-8 bg-primary-600" />
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-neutral-900 mb-8 tracking-tight leading-tight">
            Redefining accounting for the digital era.
          </h1>
          <p className="text-lg text-neutral-600 max-w-3xl mx-auto leading-relaxed">
            Founded with a vision to eliminate the friction in financial compliance, TaxSafar brings together elite chartered accountants, legal experts, and cutting-edge technology. We believe that your focus should be on building your business, while we handle the complexities of the regulatory landscape.
          </p>
        </div>
      </section>

      <WhyChooseUs />
    </>
  );
}
