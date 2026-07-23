import { MapPin, Navigation, Phone, Clock, MessageCircle } from 'lucide-react';

const WHATSAPP_URL = 'https://wa.me/15555550123';

export default function Footer() {
  return (
    <footer id="contact" className="relative pt-24 sm:pt-28 md:pt-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="reveal relative overflow-hidden rounded-[2.5rem] border border-slate-200/50 bg-charcoal-700 px-6 py-14 text-center shadow-soft-lg sm:px-12 md:py-20">
          <div className="pointer-events-none absolute inset-0 -z-0">
            <div className="absolute -top-20 left-1/4 h-60 w-60 rounded-full bg-rose-400/20 blur-3xl" />
            <div className="absolute bottom-0 right-1/4 h-60 w-60 rounded-full bg-sand-400/10 blur-3xl" />
          </div>
          <div className="relative z-10 mx-auto max-w-2xl">
            <h2 className="font-serif text-4xl font-semibold leading-tight tracking-tight text-sand-100 sm:text-5xl">
              Begin your <span className="text-gradient-rose">transformation</span>.
            </h2>
            <p className="mx-auto mt-5 max-w-md text-base font-normal text-sand-200/80">
              Book a complimentary skin analysis with our board-certified team.
              Your most radiant skin starts here.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-rose-metallic px-7 py-4 text-sm font-semibold text-charcoal-700 shadow-glow transition-transform duration-300 hover:scale-[1.03] active:scale-95 sm:w-auto"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.6} />
                Chat on WhatsApp
              </a>
              <a
                href="tel:+15555550123"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-sand-200/30 px-7 py-4 text-sm font-semibold text-sand-100 transition-colors duration-300 hover:bg-white/5 sm:w-auto"
              >
                <Phone className="h-4 w-4" strokeWidth={1.6} />
                +1 (555) 555-0123
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          <div className="reveal">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-rose-metallic">
                <span className="font-serif text-lg font-bold text-charcoal-700">D</span>
              </span>
              <span className="font-serif text-2xl font-semibold text-charcoal-700">
                Derma<span className="text-gradient-rose">Glow</span>
              </span>
            </div>
            <p className="mt-5 max-w-sm text-sm font-normal leading-relaxed text-charcoal-600">
              A boutique skin & hair studio where clinical dermatology meets
              considered, quiet luxury.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" strokeWidth={1.4} />
                <div>
                  <div className="text-sm font-semibold text-charcoal-700">
                    The Aesthetic Quarter, 24 Rosewood Lane
                  </div>
                  <div className="text-sm font-normal text-charcoal-600">
                    Beverly Hills, CA 90210
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 shrink-0 text-rose-600" strokeWidth={1.4} />
                <div className="text-sm font-normal text-charcoal-600">
                  Mon–Sat · 9:00 AM – 7:00 PM
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0 text-rose-600" strokeWidth={1.4} />
                <div className="text-sm font-normal text-charcoal-600">
                  +1 (555) 555-0123
                </div>
              </div>
            </div>

            <a
              href="https://maps.google.com/?q=Beverly+Hills+CA"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full border border-slate-200/70 bg-white/50 px-5 py-2.5 text-sm font-semibold text-charcoal-700 backdrop-blur transition-all duration-300 hover:border-rose-400 hover:bg-white/80"
            >
              <Navigation className="h-4 w-4" strokeWidth={1.5} />
              Get Directions
            </a>
          </div>

          <div className="reveal" data-delay="120">
            <div className="relative h-72 overflow-hidden rounded-3xl border border-slate-200/50 shadow-soft lg:h-full lg:min-h-[20rem]">
              <div className="absolute inset-0 bg-charcoal-800" />
              <div
                className="absolute inset-0 opacity-40"
                style={{
                  backgroundImage:
                    'linear-gradient(rgba(212,175,55,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.08) 1px, transparent 1px)',
                  backgroundSize: '48px 48px',
                }}
              />
              <svg className="absolute inset-0 h-full w-full opacity-30" preserveAspectRatio="none">
                <path d="M0,120 Q200,80 400,140 T800,100" stroke="#D4AF37" strokeWidth="1.5" fill="none" />
                <path d="M0,220 Q250,260 500,200 T900,240" stroke="#94A3B8" strokeWidth="1" fill="none" />
                <path d="M120,0 Q160,150 100,300 T140,600" stroke="#94A3B8" strokeWidth="1" fill="none" />
              </svg>
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                <div className="relative flex h-12 w-12 items-center justify-center">
                  <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-rose-400/40" />
                  <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-rose-metallic shadow-glow">
                    <MapPin className="h-5 w-5 text-charcoal-700" strokeWidth={1.5} />
                  </div>
                </div>
              </div>
              <div className="absolute bottom-4 left-4 rounded-2xl glass-dark px-4 py-3">
                <div className="text-xs font-semibold text-sand-100">DermaGlow Studio</div>
                <div className="text-[11px] font-normal text-sand-200/70">Beverly Hills, CA</div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-slate-200/50 py-8 sm:flex-row">
          <p className="text-xs font-normal text-charcoal-500">
            © {new Date().getFullYear()} DermaGlow Skin & Hair Studio. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs font-medium text-charcoal-500">
            <a href="#treatments" className="transition-colors hover:text-charcoal-700">Treatments</a>
            <a href="#results" className="transition-colors hover:text-charcoal-700">Results</a>
            <a href="#journey" className="transition-colors hover:text-charcoal-700">Journey</a>
            <a href="#contact" className="transition-colors hover:text-charcoal-700">Contact</a>
          </div>
        </div>
      </div>

      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="group fixed bottom-6 right-6 z-50 inline-flex items-center gap-2 rounded-full bg-rose-metallic py-3.5 pl-4 pr-5 text-sm font-semibold text-charcoal-700 shadow-glow transition-transform duration-300 hover:scale-105 active:scale-95"
      >
        <span className="relative flex h-6 w-6 items-center justify-center">
          <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-rose-400/50" />
          <MessageCircle className="relative h-5 w-5" strokeWidth={1.6} />
        </span>
        <span className="hidden sm:inline">WhatsApp Us</span>
      </a>
    </footer>
  );
}
