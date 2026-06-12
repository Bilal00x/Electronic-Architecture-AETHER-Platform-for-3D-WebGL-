import { useMemo } from 'react';

export type DeviceTier = 'low' | 'high';

/**
 * Detects device capability to choose between high and low fidelity rendering.
 * Considers mobile UA, hardware concurrency, device memory and reduced motion.
 */
export function useDeviceTier(): { tier: DeviceTier; isMobile: boolean; dpr: [number, number] } {
  return useMemo(() => {
    if (typeof navigator === 'undefined') return { tier: 'high', isMobile: false, dpr: [1, 2] };

    const ua = navigator.userAgent;
    const isMobile = /iPhone|iPad|iPod|Android|Mobile/i.test(ua);
    // @ts-expect-error deviceMemory is non-standard
    const memory: number = navigator.deviceMemory || 4;
    const cores = navigator.hardwareConcurrency || 4;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const lowEnd = isMobile || memory <= 4 || cores <= 4 || reduced;
    const tier: DeviceTier = lowEnd ? 'low' : 'high';
    const dpr: [number, number] = lowEnd ? [1, 1.5] : [1, 2];

    return { tier, isMobile, dpr };
  }, []);
}
