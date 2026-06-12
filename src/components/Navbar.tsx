import { useEffect, useState } from 'react';

const links = ['Vision', 'Engine', 'Capabilities', 'Contact'];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? 'py-3 backdrop-blur-xl bg-void/40 border-b border-black/10' : 'py-6'
      }`}
    >
      <nav className="mx-auto max-w-7xl px-6 flex items-center justify-between">
        <a href="#top" className="font-display text-xl font-medium tracking-tight">
          AETHER<span className="text-plasma">.</span>
        </a>
        <ul className="hidden md:flex items-center gap-8 text-sm text-[#1a0202]">
          {links.map((l) => (
            <li key={l}>
              <a href={`#${l.toLowerCase()}`} className="hover:text-[#1a0202] transition-colors relative group">
                {l}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-plasma transition-all group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="hidden md:inline-flex items-center rounded-full border border-black/20 px-5 py-2 text-sm hover:bg-white hover:text-void transition-all"
        >
          Launch
        </a>
        <button className="md:hidden text-[#1a0202]" onClick={() => setOpen((o) => !o)} aria-label="Menu">
          <div className="space-y-1.5">
            <span className={`block h-px w-6 bg-black transition ${open ? 'translate-y-2 rotate-45' : ''}`} />
            <span className={`block h-px w-6 bg-black transition ${open ? 'opacity-0' : ''}`} />
            <span className={`block h-px w-6 bg-black transition ${open ? '-translate-y-2 -rotate-45' : ''}`} />
          </div>
        </button>
      </nav>
      {open && (
        <div className="md:hidden mt-3 mx-6 rounded-2xl border border-black/10 bg-void/90 backdrop-blur-xl p-5 flex flex-col gap-4">
          {links.map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)} className="text-[#1a0202]">
              {l}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
