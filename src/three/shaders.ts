// Custom GLSL shaders for the WebGL particle background.

export const particleVertex = /* glsl */ `
  uniform float uTime;
  uniform float uSize;
  uniform vec2 uMouse;
  uniform float uScroll;
  attribute float aScale;
  attribute vec3 aSeed;
  varying float vAlpha;
  varying vec3 vColor;

  // simple hash-based noise
  vec3 curl(vec3 p) {
    float t = uTime * 0.15;
    return vec3(
      sin(p.y * 1.5 + t) + cos(p.z * 0.8 - t),
      sin(p.z * 1.2 + t) + cos(p.x * 0.9 + t),
      sin(p.x * 1.1 - t) + cos(p.y * 1.3 + t)
    );
  }

  void main() {
    vec3 pos = position;
    vec3 flow = curl(pos * 0.15 + aSeed);
    pos += flow * (0.6 + aScale * 0.8);

    // gentle reaction to mouse and scroll
    pos.x += uMouse.x * 1.5 * aScale;
    pos.y += uMouse.y * 1.5 * aScale;
    pos.z += sin(uScroll * 6.2831 + aSeed.x * 10.0) * 2.0;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = uSize * aScale * (300.0 / -mvPosition.z);

    vAlpha = smoothstep(0.0, 1.0, aScale) * 0.9;
    // gradient between aurora purple and plasma pink and cyan
    float m = fract(aSeed.y + uTime * 0.02);
    vec3 a = vec3(0.486, 0.361, 1.0);   // aurora
    vec3 b = vec3(1.0, 0.239, 0.506);   // plasma
    vec3 c = vec3(0.176, 0.886, 0.902); // cyan
    vColor = mix(mix(a, b, m), c, smoothstep(0.6, 1.0, m));
  }
`;

export const particleFragment = /* glsl */ `
  varying float vAlpha;
  varying vec3 vColor;
  void main() {
    // soft circular point
    float d = distance(gl_PointCoord, vec2(0.5));
    if (d > 0.5) discard;
    float glow = smoothstep(0.5, 0.0, d);
    gl_FragColor = vec4(vColor, glow * vAlpha);
  }
`;

// Fullscreen nebula gradient background shader
export const nebulaVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

export const nebulaFragment = /* glsl */ `
  precision highp float;
  uniform float uTime;
  uniform vec2 uResolution;
  uniform float uScroll;
  varying vec2 vUv;

  // 2D fbm noise
  float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
  float noise(vec2 p){
    vec2 i=floor(p), f=fract(p);
    float a=hash(i), b=hash(i+vec2(1.,0.)), c=hash(i+vec2(0.,1.)), d=hash(i+vec2(1.,1.));
    vec2 u=f*f*(3.-2.*f);
    return mix(a,b,u.x)+(c-a)*u.y*(1.-u.x)+(d-b)*u.x*u.y;
  }
  float fbm(vec2 p){
    float v=0., a=0.5;
    for(int i=0;i<5;i++){ v+=a*noise(p); p*=2.0; a*=0.5; }
    return v;
  }

  void main(){
    vec2 uv = vUv;
    vec2 p = (uv - 0.5) * vec2(uResolution.x/uResolution.y, 1.0);
    float t = uTime * 0.04;
    float n = fbm(p * 2.5 + vec2(t, -t) + uScroll * 1.5);
    n += 0.5 * fbm(p * 5.0 - t);

    vec3 deep = vec3(0.20, 0.03, 0.03);
    vec3 mid = vec3(0.12, 0.02, 0.02);
    vec3 col = deep;
    col = mix(col, mid, smoothstep(0.35, 0.85, n) * 0.4);
    col *= 0.6;

    // vignette
    float vig = smoothstep(1.2, 0.2, length(uv - 0.5) * 1.6);
    col *= vig;
    gl_FragColor = vec4(col, 1.0);
  }
`;
