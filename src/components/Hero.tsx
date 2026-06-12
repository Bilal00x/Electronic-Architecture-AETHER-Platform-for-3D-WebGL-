import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ChevronDown } from 'lucide-react';

// Hero text overlay with an entrance timeline (page transition feel).
export default function Hero({ ready }: { ready: boolean }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ready || !root.current) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
      tl.from('[data-h]', { y: 80, opacity: 0, duration: 1.1, stagger: 0.12 })
        .from('[data-sub]', { y: 30, opacity: 0, duration: 0.9 }, '-=0.6')
        .from('[data-cue]', { opacity: 0, duration: 0.8 }, '-=0.4');
    }, root);
    return () => ctx.revert();
  }, [ready]);

  return (
    <section id="top" className="relative z-10 h-screen flex flex-col justify-center px-6 pointer-events-none">
      <div ref={root} className="mx-auto max-w-7xl w-full">
        <div className="overflow-hidden">
          <p data-sub className="font-mono text-xs md:text-sm tracking-[0.5em] text-[#1a0202] mb-6">
            REAL-TIME WEBGL STUDIO
          </p>
        </div>
        <h1 className="font-display font-light leading-[0.92] text-6xl sm:text-7xl md:text-8xl lg:text-9xl text-[#ff8888]">
          <span data-h className="block">Beyond the</span>
          <span data-h className="block text-glow">
            <span>flat</span> screen.
          </span>
        </h1>
        <p data-sub className="mt-8 max-w-md text-lg text-[#1a0202]/45 leading-relaxed">
          A living 3D artifact rendered in your browser — reacting to your cursor,
          transforming as you scroll.
        </p>
      </div>
      <div data-cue className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#1a0202]/45">
        <span className="font-mono text-[10px] tracking-[0.3em]">SCROLL</span>
        <ChevronDown className="w-5 h-5 animate-bounce" />
      </div>
    </section>
  );
}
