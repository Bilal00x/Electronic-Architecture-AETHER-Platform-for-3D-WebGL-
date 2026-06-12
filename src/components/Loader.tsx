import { useEffect, useState } from 'react';

// Loading screen with animated progress bar. Simulates asset/scene readiness.
export default function Loader({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0);
  const [hide, setHide] = useState(false);

  useEffect(() => {
    let p = 0;
    const id = setInterval(() => {
      p += Math.random() * 12 + 4;
      if (p >= 100) {
        p = 100;
        clearInterval(id);
        setTimeout(() => {
          setHide(true);
          setTimeout(onDone, 700);
        }, 350);
      }
      setProgress(Math.min(100, p));
    }, 160);
    return () => clearInterval(id);
  }, [onDone]);

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-void transition-opacity duration-700 ${
        hide ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="font-display text-5xl md:text-7xl font-light tracking-tight text-glow mb-10">
        AETHER<span className="text-plasma">.</span>
      </div>
      <div className="w-64 md:w-80 h-[3px] bg-white/10 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-[width] duration-200 ease-out"
          style={{
            width: `${progress}%`,
            background: 'linear-gradient(90deg,#7c5cff,#ff3d81,#2de2e6)',
          }}
        />
      </div>
      <div className="mt-4 font-mono text-xs tracking-[0.3em] text-[#1a0202]">
        {Math.floor(progress)}% — INITIALIZING RENDERER
      </div>
    </div>
  );
}
