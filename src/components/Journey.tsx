import { Monitor, Stethoscope, HeartHandshake } from 'lucide-react';

const steps = [
  {
    n: '01',
    icon: Monitor,
    title: 'Online Audit',
    copy: 'Complete a guided digital skin intake from home. Our specialists review your concerns and history before you arrive.',
  },
  {
    n: '02',
    icon: Stethoscope,
    title: 'In-Clinic Visit',
    copy: 'Diagnostic skin mapping and consultation with a board-certified dermatologist to define your precise treatment plan.',
  },
  {
    n: '03',
    icon: HeartHandshake,
    title: 'Personalized Care',
    copy: 'We execute your custom protocol across scheduled sessions, with progress reviews and adaptive refinement.',
  },
];

export default function Journey() {
  return (
    <section id="journey" className="relative py-24 sm:py-28 md:py-36">
      <div className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 h-1/2 -translate-y-1/2 bg-sand-300/40" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="reveal mx-auto mb-16 max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-rose-600">
            Your Journey
          </span>
          <h2 className="mt-4 font-serif text-4xl font-semibold leading-tight tracking-tight text-charcoal-700 sm:text-5xl">
            Three considered steps
            <br />
            to visible change.
          </h2>
        </div>

        <div className="relative">
          <div className="absolute left-0 right-0 top-[3.75rem] hidden h-px bg-gradient-to-r from-transparent via-rose-300/50 to-transparent md:block" />

          <div className="grid gap-6 md:grid-cols-3">
            {steps.map((s, i) => (
              <div
                key={s.n}
                className="reveal relative"
                data-delay={`${i * 120}`}
              >
                <div className="relative z-10 mx-auto mb-7 flex h-[7.5rem] w-[7.5rem] items-center justify-center md:mb-8">
                  <div className="glass flex h-20 w-20 items-center justify-center rounded-full border border-slate-200/60 shadow-soft">
                    <s.icon className="h-7 w-7 text-rose-600" strokeWidth={1.3} />
                  </div>
                  <span className="absolute -right-1 top-3 rounded-full bg-rose-metallic px-2.5 py-1 text-[11px] font-bold tracking-wider text-charcoal-700 shadow-glow">
                    {s.n}
                  </span>
                </div>

                <div className="glass mx-auto max-w-sm rounded-3xl border border-slate-200/50 p-7 text-center shadow-soft transition-transform duration-500 hover:-translate-y-1">
                  <h3 className="font-serif text-2xl font-semibold text-charcoal-700">
                    {s.title}
                  </h3>
                  <p className="mt-3 text-sm font-normal leading-relaxed text-charcoal-600">
                    {s.copy}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
