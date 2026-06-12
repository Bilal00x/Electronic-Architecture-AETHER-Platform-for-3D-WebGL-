import { Suspense, lazy, useState } from 'react';
import { HelmetProvider, Helmet } from 'react-helmet-async';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Sections from './components/Sections';
import { useDeviceTier } from './lib/useDeviceTier';
import { useScrollProgress } from './lib/useScrollProgress';
import { useRef, useEffect } from 'react';

// Lazy-load the heavy WebGL scene so initial paint + loader appear instantly.
const Scene = lazy(() => import('./three/Scene'));

export default function App() {
  const [ready, setReady] = useState(false);
  const { tier, dpr } = useDeviceTier();
  const progress = useScrollProgress();
  const scroll = useRef(0);

  // mirror scroll progress into a ref the render loop can read cheaply
  useEffect(() => {
    scroll.current = progress;
  }, [progress]);

  return (
    <HelmetProvider>
      <Helmet>
        <html lang="en" />
        <title>AETHER — Real-Time WebGL 3D Studio</title>
        <meta
          name="description"
          content="AETHER is a real-time WebGL studio building interactive 3D web experiences with React Three Fiber, custom GLSL shaders and GSAP scroll animations."
        />
        <meta name="theme-color" content="#050308" />
        <meta property="og:title" content="AETHER — Real-Time WebGL 3D Studio" />
        <meta
          property="og:description"
          content="Interactive 3D web experiences rendered in real time. React Three Fiber, custom shaders, GSAP."
        />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="canonical" href="https://aether.studio/" />
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'AETHER Studio',
            description: 'Real-time WebGL 3D web experience studio.',
          })}
        </script>
      </Helmet>

      <div className="grain relative min-h-screen bg-void text-[#f4f0ff]">
        {!ready && <Loader onDone={() => setReady(true)} />}

        {/* Fixed full-bleed WebGL canvas behind the scrollable content */}
        <div className="fixed inset-0 z-0">
          <Suspense fallback={null}>
            <Scene scroll={scroll} tier={tier} dpr={dpr} />
          </Suspense>
        </div>

        {/* Scroll progress indicator */}
        <div className="fixed top-0 left-0 z-[70] h-[2px] bg-gradient-to-r from-aurora via-plasma to-cyan" style={{ width: `${progress * 100}%` }} />

        <Navbar />

        <main className="relative">
          <Hero ready={ready} />
          <Sections />
        </main>
      </div>
    </HelmetProvider>
  );
}
