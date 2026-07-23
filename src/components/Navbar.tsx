import { useEffect, useState } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';

const links = [
  { label: 'Treatments', href: '#treatments' },
  { label: 'Results', href: '#results' },
  { label: 'Journey', href: '#journey' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'glass border-b border-slate-200/50 shadow-soft'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 md:h-20">
        <a href="#top" className="group flex items-center gap-2.5">
          <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-rose-metallic shadow-glow">
            <Sparkles className="h-4 w-4 text-charcoal-700" strokeWidth={1.5} />
          </span>
          <span className="font-serif text-2xl font-semibold tracking-tight text-charcoal-700">
            Derma<span className="text-gradient-rose">Glow</span>
          </span>
        </a>

        <ul className="hidden items-center gap-9 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="group relative text-sm font-medium text-charcoal-600 transition-colors hover:text-charcoal-700"
              >
                {l.label}
                <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-rose-400 transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden rounded-full bg-rose-metallic px-5 py-2.5 text-sm font-semibold text-charcoal-700 shadow-glow transition-transform duration-300 hover:scale-[1.04] active:scale-95 sm:inline-block"
          >
            Book Now
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200/60 text-charcoal-700 md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <div
        className={`overflow-hidden transition-all duration-400 md:hidden ${
          open ? 'max-h-96' : 'max-h-0'
        }`}
      >
        <div className="glass mx-4 mb-3 rounded-2xl border border-slate-200/50 p-4 shadow-soft">
          <ul className="flex flex-col">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-4 py-3 text-sm font-medium text-charcoal-600 transition-colors hover:bg-sand-200/60 hover:text-charcoal-700"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="mt-2">
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="block rounded-full bg-rose-metallic px-5 py-3 text-center text-sm font-semibold text-charcoal-700 shadow-glow"
              >
                Book Now
              </a>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
