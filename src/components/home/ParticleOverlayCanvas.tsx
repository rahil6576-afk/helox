"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { ensureGsap, prefersReducedMotion, ScrollTrigger } from "@/lib/gsap";

const VERTEX_SHADER = /* glsl */ `
  attribute vec3 aPosWing;
  attribute vec3 aPosGeo;
  attribute vec3 aPosWave;
  attribute vec3 aPosBranch;
  attribute float aSeed;
  attribute float aSize;
  attribute float aBranchT;

  uniform float uTime;
  uniform float uProgress;
  uniform float uPixelRatio;

  varying float vSeed;
  varying float vBranchWeight;
  varying float vBranchT;
  varying float vDepth;

  mat2 rot2(float a) {
    float c = cos(a);
    float s = sin(a);
    return mat2(c, -s, s, c);
  }

  void main() {
    float p = clamp(uProgress, 0.0, 1.0);

    // 3 morph segments across 4 formations
    float w01 = smoothstep(0.18, 0.42, p);
    float w12 = smoothstep(0.48, 0.70, p);
    float w23 = smoothstep(0.76, 0.96, p);

    vec3 pos = mix(aPosWing, aPosGeo, w01);
    pos = mix(pos, aPosWave, w12);
    pos = mix(pos, aPosBranch, w23);

    // Controlled turbulence peaking mid-transition so particles travel along curved paths
    float transitionBell =
      sin(w01 * 3.14159265) +
      sin(w12 * 3.14159265) +
      sin(w23 * 3.14159265);
    vec3 turb = vec3(
      sin(aSeed * 19.3 + uTime * 0.7 + pos.y * 0.6),
      cos(aSeed * 27.1 + uTime * 0.6 + pos.x * 0.6),
      sin(aSeed * 13.7 + uTime * 0.5 + pos.z * 0.6)
    ) * (0.38 * transitionBell);

    pos += turb;

    // Extremely subtle independent organic drift
    pos.x += sin(uTime * 0.45 + aSeed * 31.4) * 0.06;
    pos.y += cos(uTime * 0.38 + aSeed * 17.8) * 0.06;
    pos.z += sin(uTime * 0.32 + aSeed * 23.1) * 0.05;

    // Gentle spatial rotation synchronized with scroll + time
    float yaw = p * 1.15 + uTime * 0.05;
    float pitch = sin(p * 3.14159265) * 0.18;
    pos.xz *= rot2(yaw);
    pos.yz *= rot2(pitch);

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float dist = max(1.5, -mvPosition.z);
    gl_PointSize = clamp(aSize * uPixelRatio * (12.0 / dist), 1.4, 3.4);

    vSeed = aSeed;
    vBranchWeight = w23;
    vBranchT = aBranchT;
    vDepth = clamp(1.0 - (dist - 4.0) / 14.0, 0.35, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uLightSurface;
  varying float vSeed;
  varying float vBranchWeight;
  varying float vBranchT;
  varying float vDepth;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    // Crisp minute pinpoint falloff
    float alpha = smoothstep(0.5, 0.14, d);

    // Dark-background palette: electric blue (#347BEA), ice blue (#93C5FD), crisp white
    vec3 darkBlue = vec3(0.204, 0.482, 0.918);
    vec3 darkIce = vec3(0.576, 0.773, 0.992);
    vec3 darkWhite = vec3(0.96, 0.98, 1.0);
    vec3 onDarkCol = mix(darkBlue, darkIce, smoothstep(0.2, 0.72, vSeed));
    onDarkCol = mix(onDarkCol, darkWhite, smoothstep(0.75, 0.98, vSeed));

    // White/light-background palette: vivid Helox blue (#176BFF), deep cobalt (#0B46B5), navy (#101B32)
    vec3 lightVividBlue = vec3(0.09, 0.42, 1.0);
    vec3 lightCobalt = vec3(0.043, 0.275, 0.71);
    vec3 lightNavy = vec3(0.063, 0.106, 0.196);
    vec3 onLightCol = mix(lightVividBlue, lightCobalt, smoothstep(0.2, 0.72, vSeed));
    onLightCol = mix(onLightCol, lightNavy, smoothstep(0.78, 0.98, vSeed));

    vec3 baseCol = mix(onDarkCol, onLightCol, clamp(uLightSurface, 0.0, 1.0));

    // Subtle pulse along radial branches
    float pulse = smoothstep(0.18, 0.0, abs(fract(vBranchT - uTime * 0.28) - 0.5));
    vec3 pulseHighlight = mix(darkWhite, lightCobalt, clamp(uLightSurface, 0.0, 1.0));
    vec3 finalCol = mix(baseCol, pulseHighlight, pulse * vBranchWeight * 0.45);

    float surfaceAlphaBoost = mix(0.62, 0.86, clamp(uLightSurface, 0.0, 1.0));
    float finalAlpha = alpha * vDepth * surfaceAlphaBoost * (0.85 + 0.15 * pulse * vBranchWeight);

    gl_FragColor = vec4(finalCol, finalAlpha);
  }
`;

/** Build deterministic pseudo-random helper so formations stay reproducible */
function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildFormationAttributes(count: number) {
  const rand = mulberry32(4219);

  const posWing = new Float32Array(count * 3);
  const posGeo = new Float32Array(count * 3);
  const posWave = new Float32Array(count * 3);
  const posBranch = new Float32Array(count * 3);
  const seeds = new Float32Array(count);
  const sizes = new Float32Array(count);
  const branchT = new Float32Array(count);

  // Precompute icosahedron edges for Formation 2 (geometric outline)
  const ico = new THREE.IcosahedronGeometry(3.2, 1);
  const edgeGeo = new THREE.EdgesGeometry(ico, 1);
  const edgePos = edgeGeo.attributes.position.array as Float32Array;
  const edgeSegmentCount = Math.floor(edgePos.length / 6);

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    const s = rand();
    seeds[i] = s;
    sizes[i] = 0.55 + rand() * 0.95;

    // 1. Organic Flowing Dual-Wing / Feather-Mesh Structure
    const side = i % 2 === 0 ? 1 : -1;
    const u = rand() * Math.PI * 1.45; // span along wing
    const v = (rand() - 0.5) * 2.0; // feather width
    const wingSpan = 4.6;
    const wx = side * (0.35 + (u / (Math.PI * 1.45)) * wingSpan);
    const wy =
      Math.sin(u * 1.35) * 1.6 +
      v * (0.55 + 0.65 * Math.sin(u * 0.9)) -
      0.3;
    const wz = Math.cos(u * 1.1) * 1.4 + v * Math.cos(u * 1.7) * 0.85;
    posWing[i3] = wx;
    posWing[i3 + 1] = wy;
    posWing[i3 + 2] = wz;

    // 2. Geometric Outline Formation (sampled along icosahedron wireframe edges)
    const segIdx = i % edgeSegmentCount;
    const tEdge = rand();
    const sIdx = segIdx * 6;
    const jitter = (rand() - 0.5) * 0.06;
    posGeo[i3] = THREE.MathUtils.lerp(edgePos[sIdx], edgePos[sIdx + 3], tEdge) + jitter;
    posGeo[i3 + 1] =
      THREE.MathUtils.lerp(edgePos[sIdx + 1], edgePos[sIdx + 4], tEdge) + jitter;
    posGeo[i3 + 2] =
      THREE.MathUtils.lerp(edgePos[sIdx + 2], edgePos[sIdx + 5], tEdge) + jitter;

    // 3. Harmonic Waveform Field
    const cols = Math.ceil(Math.sqrt(count));
    const gx = ((i % cols) / cols - 0.5) * 9.5;
    const gz = (Math.floor(i / cols) / cols - 0.5) * 7.5;
    const gy =
      Math.sin(gx * 0.95) * Math.cos(gz * 0.95) * 1.35 +
      Math.sin(gx * 0.45 + gz * 0.6) * 0.55;
    posWave[i3] = gx;
    posWave[i3 + 1] = gy;
    posWave[i3 + 2] = gz;

    // 4. Restrained Open Ambient Starfield (non-obstructive)
    branchT[i] = rand();
    posBranch[i3] = (rand() - 0.5) * 11.0;
    posBranch[i3 + 1] = (rand() - 0.5) * 7.5;
    posBranch[i3 + 2] = (rand() - 0.5) * 4.0;
  }

  ico.dispose();
  edgeGeo.dispose();

  return { posWing, posGeo, posWave, posBranch, seeds, sizes, branchT };
}

export default function ParticleOverlayCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reduced = prefersReducedMotion();
    const isMobile = window.innerWidth < 768;
    const count = isMobile ? 3200 : 7500;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: false,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      48,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 10.5);

    const { posWing, posGeo, posWave, posBranch, seeds, sizes, branchT } =
      buildFormationAttributes(count);

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(posWing, 3));
    geometry.setAttribute("aPosWing", new THREE.BufferAttribute(posWing, 3));
    geometry.setAttribute("aPosGeo", new THREE.BufferAttribute(posGeo, 3));
    geometry.setAttribute("aPosWave", new THREE.BufferAttribute(posWave, 3));
    geometry.setAttribute("aPosBranch", new THREE.BufferAttribute(posBranch, 3));
    geometry.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));
    geometry.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute("aBranchT", new THREE.BufferAttribute(branchT, 1));

    const uniforms = {
      uTime: { value: 0 },
      uProgress: { value: 0 },
      uPixelRatio: { value: pixelRatio },
      uLightSurface: { value: 0 },
    };

    // Detect whether the section currently behind viewport center has a light or dark background
    let targetLightSurface = 0;
    const detectSurfaceBrightness = () => {
      const midX = Math.floor(window.innerWidth * 0.5);
      const midY = Math.floor(window.innerHeight * 0.5);
      const stack = document.elementsFromPoint(midX, midY);
      for (const el of stack) {
        const bg = window.getComputedStyle(el).backgroundColor;
        const m = bg.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
        if (!m) continue;
        const a = m[4] !== undefined ? parseFloat(m[4]) : 1;
        if (a < 0.25) continue;
        const r = parseInt(m[1], 10);
        const g = parseInt(m[2], 10);
        const b = parseInt(m[3], 10);
        const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
        targetLightSurface = luminance > 0.55 ? 1 : 0;
        return;
      }
      targetLightSurface = 0;
    };
    detectSurfaceBrightness();

    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    // Scroll synchronization exclusively via GSAP ScrollTrigger
    ensureGsap();
    const scrollTrigger = ScrollTrigger.create({
      trigger: document.documentElement,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.6,
      onUpdate: (self) => {
        uniforms.uProgress.value = self.progress;
        detectSurfaceBrightness();
        if (reduced) {
          uniforms.uLightSurface.value = targetLightSurface;
          renderer.render(scene, camera);
        }
      },
    });

    const onResize = () => {
      const nextRatio = Math.min(window.devicePixelRatio || 1, 2);
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(nextRatio);
      renderer.setSize(window.innerWidth, window.innerHeight, false);
      uniforms.uPixelRatio.value = nextRatio;
      if (reduced) {
        renderer.render(scene, camera);
      }
    };
    window.addEventListener("resize", onResize, { passive: true });

    let rafId = 0;
    const startTime = performance.now();

    if (reduced) {
      uniforms.uLightSurface.value = targetLightSurface;
      renderer.render(scene, camera);
    } else {
      const animate = (now: number) => {
        uniforms.uTime.value = (now - startTime) * 0.001;
        uniforms.uLightSurface.value +=
          (targetLightSurface - uniforms.uLightSurface.value) * 0.14;
        renderer.render(scene, camera);
        rafId = requestAnimationFrame(animate);
      };
      rafId = requestAnimationFrame(animate);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      scrollTrigger.kill();
      scene.remove(points);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[5] h-full w-full"
    />
  );
}
