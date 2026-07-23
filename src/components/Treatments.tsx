import { ArrowRight, Zap, Droplets, Sparkles, Leaf } from 'lucide-react';

const treatments = [
  {
    icon: Zap,
    title: 'Laser Hair Reduction',
    copy: 'Diode laser precision for lasting smoothness across all skin tones, with calibrated cooling for comfort.',
    tag: 'Most requested',
  },
  {
    icon: Droplets,
    title: 'HydraFacial MD',
    copy: 'Multi-step deep cleanse, exfoliation, and antioxidant infusion for immediate, lit-from-within radiance.',
    tag: '45 min',
  },
  {
    icon: Sparkles,
    title: 'Acne Scarring & Resurfacing',
    copy: 'Fractional resurfacing protocols that soften texture and restore an even, refined complexion.',
    tag: 'Custom protocol',
  },
  {
    icon: Leaf,
    title: 'Hair PRP Therapy',
    copy: 'Platelet-rich plasma treatments to stimulate follicles and support natural, denser regrowth.',
    tag: 'Series of 3',
  },
];

export default function Treatments() {
  return (
    <section id="treatments" className="relative py-24 sm:py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="reveal mx-auto mb-16 max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-rose-600">
            Our Treatments
          </span>
          <h2 className="mt-4 font-serif text-4xl font-semibold leading-tight tracking-tight text-charcoal-700 sm:text-5xl">
            Curated aesthetic care,
            <br />
            clinically perfected.
          </h2>
          <p className="mt-5 text-base font-normal text-charcoal-600">
            Each protocol is tailored to your skin's unique blueprint — never
            one-size-fits-all, always measured by results.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {treatments.map((t, i) => (
            <article
              key={t.title}
              className="reveal group relative flex flex-col rounded-3xl border border-slate-200/50 bg-white/60 p-7 backdrop-blur transition-all duration-500 hover:-translate-y-1.5 hover:border-rose-300/60 hover:bg-white/80 hover:shadow-soft-lg"
              data-delay={`${i * 90}`}
            >
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-sand-100 transition-colors duration-500 group-hover:bg-rose-50">
                <t.icon
                  className="h-6 w-6 text-rose-600 transition-transform duration-500 group-hover:scale-110"
                  strokeWidth={1.4}
                />
              </div>

              <span className="absolute right-6 top-7 rounded-full border border-slate-200/60 bg-white/70 px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-charcoal-500">
                {t.tag}
              </span>

              <h3 className="font-serif text-2xl font-semibold text-charcoal-700">
                {t.title}
              </h3>
              <p className="mt-3 flex-1 text-sm font-normal leading-relaxed text-charcoal-600">
                {t.copy}
              </p>

              <a
                href="#contact"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-charcoal-700 transition-colors group-hover:text-rose-700"
              >
                Learn More
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
