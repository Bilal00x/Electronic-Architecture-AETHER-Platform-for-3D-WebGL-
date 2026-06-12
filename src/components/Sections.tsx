import { useRef } from 'react';
import { useGsapReveal } from '../lib/useGsapReveal';
import { Zap, Cpu, Layers, Sparkles, ArrowUpRight } from 'lucide-react';

const capabilities = [
  { icon: Cpu, title: 'GPU Particle Fields', desc: 'Thousands of points animated entirely on the GPU with custom curl-noise GLSL shaders.' },
  { icon: Layers, title: 'Scroll Choreography', desc: 'A cinematic camera rig dollies and orbits the artifact as you travel through the page.' },
  { icon: Zap, title: 'Adaptive Fidelity', desc: 'Device tier detection scales DPR, samples and effects to hold a steady 60fps everywhere.' },
  { icon: Sparkles, title: 'Physical Materials', desc: 'HDRI environment lighting, transmission, bloom and ACES tone mapping for real depth.' },
];

export default function Sections() {
  const scope = useRef<HTMLDivElement>(null);
  useGsapReveal(scope);

  return (
    <div ref={scope} className="relative z-10">
      {/* Vision */}
      <section id="vision" className="min-h-screen flex items-center px-6">
        <div className="mx-auto max-w-5xl">
          <p data-reveal className="font-mono text-xs tracking-[0.4em] text-[#1a0202] mb-6">01 / VISION</p>
          <h2 data-reveal className="font-display text-4xl md:text-6xl font-light leading-[1.05] max-w-3xl text-[#1a0202]">
            We build interactive worlds that live inside the browser — rendered in
            <span className="text-glow text-plasma"> real time</span>.
          </h2>
          <p data-reveal className="mt-8 max-w-xl text-lg text-[#1a0202] leading-relaxed">
            AETHER is a WebGL design studio crafting performant 3D experiences with React Three Fiber,
            custom shaders and scroll-driven motion. No plugins. No downloads. Just light.
          </p>
        </div>
      </section>

      {/* Engine */}
      <section id="engine" className="min-h-screen flex items-center px-6">
        <div className="mx-auto max-w-5xl w-full">
          <p data-reveal className="font-mono text-xs tracking-[0.4em] text-[#1a0202] mb-6">02 / THE ENGINE</p>
          <h2 data-reveal className="font-display text-4xl md:text-6xl font-light mb-12 text-[#ff8888]">Rendering pipeline</h2>
          <div className="grid md:grid-cols-3 gap-px bg-black/5 rounded-3xl overflow-hidden">
            {[
              { k: 'Frame budget', v: '16.6ms', s: 'Locked 60fps target' },
              { k: 'Draw calls', v: 'Batched', s: 'Instanced floaters' },
              { k: 'Shaders', v: 'GLSL', s: 'Hand-written vertex + frag' },
            ].map((m) => (
              <div data-reveal key={m.k} className="bg-void/60 backdrop-blur p-8">
                <div className="font-mono text-xs text-[#1a0202] tracking-widest">{m.k.toUpperCase()}</div>
                <div className="font-display text-4xl mt-3 text-glow">{m.v}</div>
                <div className="text-sm text-[#1a0202] mt-2">{m.s}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section id="capabilities" className="min-h-screen flex items-center px-6 py-24">
        <div className="mx-auto max-w-6xl w-full">
          <p data-reveal className="font-mono text-xs tracking-[0.4em] text-[#ff8888] mb-6">03 / CAPABILITIES</p>
          <h2 data-reveal className="font-display text-4xl md:text-6xl font-light mb-14 text-[#ff8888]">What powers the scene</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {capabilities.map((c) => (
              <div
                data-reveal
                key={c.title}
                className="group rounded-3xl border border-black/10 bg-gradient-to-b from-black/[0.04] to-transparent p-8 hover:border-black/40 transition-colors"
              >
                <c.icon className="w-8 h-8 text-[#1a0202] group-hover:text-[#1a0202] transition-colors" />
                <h3 className="font-display text-2xl mt-5 text-[#ff8888]">{c.title}</h3>
                <p className="text-[#1a0202] mt-3 leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
        <p data-reveal className="font-mono text-xs tracking-[0.4em] text-[#1a0202] mb-6">04 / CONTACT</p>
        <h2 data-reveal className="font-display text-5xl md:text-8xl font-light leading-none text-[#1a0202]">
          Let’s build the<br /><span className="text-glow text-plasma">impossible</span>.
        </h2>
        <a
          data-reveal
          href="mailto:hello@aether.studio"
          className="group mt-12 inline-flex items-center gap-3 rounded-full bg-white text-void px-8 py-4 text-lg font-medium hover:scale-105 transition-transform"
        >
          Start a project
          <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
        </a>
        <footer className="mt-24 text-xs text-[#1a0202] font-mono tracking-widest">
          AETHER STUDIO · WEBGL · BUILT WITH R3F + GSAP
        </footer>
      </section>
    </div>
  );
}
