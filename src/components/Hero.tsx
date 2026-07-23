import { ArrowRight, Play, Star } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-28 pb-20 sm:pt-36 md:pt-44 md:pb-28"
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-24 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-rose-400/10 blur-3xl" />
        <div className="absolute right-[-10%] top-1/3 h-[380px] w-[380px] rounded-full bg-sand-400/30 blur-3xl" />
        <div className="absolute bottom-0 left-[-6%] h-[300px] w-[300px] rounded-full bg-rose-300/20 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="reveal mb-7 inline-flex items-center gap-2 rounded-full border border-slate-200/60 bg-white/50 px-4 py-1.5 backdrop-blur">
            <span className="flex items-center gap-0.5 text-rose-400">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className="h-3 w-3 fill-rose-400" strokeWidth={0} />
              ))}
            </span>
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-charcoal-600">
              Board-Certified Dermatology
            </span>
          </div>

          <h1 className="reveal font-serif text-[2.6rem] font-semibold leading-[1.05] tracking-tightest text-charcoal-700 sm:text-6xl md:text-7xl">
            Advanced Clinical
            <br />
            <span className="text-gradient-rose">Dermatology</span> & Laser
            Aesthetics
          </h1>

          <p className="reveal mx-auto mt-7 max-w-xl text-base font-normal leading-relaxed text-charcoal-600 sm:text-lg">
            Bespoke skin and hair transformations tailored by board-certified
            specialists — where clinical precision meets quiet luxury.
          </p>

          <div className="reveal mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#contact"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-rose-metallic px-7 py-4 text-sm font-semibold text-charcoal-700 shadow-glow transition-transform duration-300 hover:scale-[1.03] active:scale-95 sm:w-auto"
            >
              Schedule Skin Analysis
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="#treatments"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full border border-slate-200/70 bg-white/40 px-7 py-4 text-sm font-semibold text-charcoal-700 backdrop-blur transition-all duration-300 hover:border-rose-400 hover:bg-white/70 sm:w-auto"
            >
              <Play className="h-3.5 w-3.5 fill-charcoal-700" strokeWidth={0} />
              Explore Treatments
            </a>
          </div>

          <div className="reveal mx-auto mt-14 grid max-w-2xl grid-cols-3 gap-4 border-t border-slate-200/50 pt-8">
            {[
              { n: '12k+', l: 'Treatments delivered' },
              { n: '98%', l: 'Client satisfaction' },
              { n: '15+', l: 'Years of expertise' },
            ].map((s) => (
              <div key={s.l} className="text-center">
                <div className="font-serif text-3xl font-semibold text-charcoal-700">
                  {s.n}
                </div>
                <div className="mt-1 text-xs font-medium uppercase tracking-wider text-charcoal-500">
                  {s.l}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
