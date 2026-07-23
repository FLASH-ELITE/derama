import { useCallback, useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

const BEFORE_IMG =
  'https://images.pexels.com/photos/3997379/pexels-photo-3997379.jpeg?auto=compress&cs=tinysrgb&w=1200';
const AFTER_IMG =
  'https://images.pexels.com/photos/3997385/pexels-photo-3997385.jpeg?auto=compress&cs=tinysrgb&w=1200';

export default function BeforeAfter() {
  const [pos, setPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(0, Math.min(100, pct)));
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    dragging.current = true;
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    updateFromClientX(e.clientX);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging.current) return;
    updateFromClientX(e.clientX);
  };
  const onPointerUp = () => {
    dragging.current = false;
  };

  return (
    <section id="results" className="relative py-24 sm:py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="reveal">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-rose-600">
              Real Results
            </span>
            <h2 className="mt-4 font-serif text-4xl font-semibold leading-tight tracking-tight text-charcoal-700 sm:text-5xl">
              See the difference,
              <br />
              one slide at a time.
            </h2>
            <p className="mt-5 max-w-md text-base font-normal leading-relaxed text-charcoal-600">
              Drag the handle to reveal the transformation. Every result is
              achieved through a personalized, medically supervised protocol —
              never filters, never shortcuts.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {['Medical-grade', 'Non-invasive', 'Dermatologist-led'].map(
                (chip) => (
                  <span
                    key={chip}
                    className="rounded-full border border-slate-200/60 bg-white/60 px-4 py-2 text-xs font-medium text-charcoal-600 backdrop-blur"
                  >
                    {chip}
                  </span>
                ),
              )}
            </div>
          </div>

          <div
            className="reveal"
            data-delay="120"
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerLeave={onPointerUp}
          >
            <div
              ref={containerRef}
              onPointerDown={onPointerDown}
              className="relative aspect-[4/5] w-full cursor-ew-resize select-none overflow-hidden rounded-[2rem] border border-slate-200/50 bg-charcoal-700 shadow-soft-lg sm:aspect-[5/4]"
            >
              <img
                src={AFTER_IMG}
                alt="After treatment"
                draggable={false}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${pos}%` }}
              >
                <img
                  src={BEFORE_IMG}
                  alt="Before treatment"
                  draggable={false}
                  className="absolute inset-0 h-full w-full object-cover"
                  style={{ width: `${containerRef.current?.clientWidth ?? 1000}px` }}
                />
              </div>

              <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-charcoal-700/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-sand-100 backdrop-blur">
                Before
              </span>
              <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-rose-metallic px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-charcoal-700 backdrop-blur">
                After
              </span>

              <div
                className="pointer-events-none absolute top-0 bottom-0 z-10 -translate-x-1/2"
                style={{ left: `${pos}%` }}
              >
                <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-white/80" />
                <div className="absolute top-1/2 left-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-soft-lg ring-1 ring-rose-400/40">
                  <MoveHorizontal className="h-5 w-5 text-charcoal-700" strokeWidth={1.5} />
                </div>
              </div>
            </div>
            <p className="mt-4 text-center text-xs font-medium uppercase tracking-wider text-charcoal-500">
              Drag to compare
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
