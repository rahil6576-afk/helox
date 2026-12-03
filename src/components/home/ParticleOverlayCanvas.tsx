"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { ensureGsap, prefersReducedMotion, ScrollTrigger } from "@/lib/gsap";
import {
  buildEngineAttributes,
  getParticleEngineState,
  updateParticleEngineState,
} from "@/lib/particleEngine";

const VERTEX_SHADER = /* glsl */ `
  attribute vec3 aPosHero;
  attribute vec3 aPosGeo;
  attribute vec3 aPosWave;
  attribute vec3 aPosAmbient;
  attribute vec3 aPosTech;
  attribute float aSeed;
  attribute float aSize;
  attribute float aStreamLane;
  attribute float aStreamOffset;
  attribute vec4 aStatsMeta;
  attribute vec4 aTechMeta;

  uniform float uTime;
  uniform float uProgress;
  uniform float uHeroWeight;
  uniform float uStatsWeight;
  uniform float uStatsActivated;
  uniform float uTechWeight;
  uniform vec2 uTechCenter;
  uniform float uCardHoverWeight;
  uniform vec4 uCardHoverRect;
  uniform float uAspect;
  uniform float uPixelRatio;
  uniform vec4 uExclusionBox;
  uniform vec3 uStatsCenters[4];

  varying float vSeed;
  varying float vHeroWeight;
  varying float vStatsWeight;
  varying float vStatsRingLayer;
  varying float vStatsBright;
  varying float vTechWeight;
  varying float vTechGold;
  varying float vTechPulse;
  varying float vTechReveal;
  varying float vCardOutline;
  varying float vCardPulse;
  varying float vSolarConvert;
  varying float vDepth;
  varying float vExclusionFade;
  varying float vPulse;

  mat2 rot2(float a) {
    float c = cos(a);
    float s = sin(a);
    return mat2(c, -s, s, c);
  }

  void main() {
    float p = clamp(uProgress, 0.0, 1.0);

    // -------------------------------------------------------
    // HERO SOLAR MOTION:
    // Lane 0 (Sunlight): descends from sky toward solar array,
    // converting from warm gold -> electric blue on contact.
    // Lane 1 (Panel Row Energy): glides along angled panel rows.
    // -------------------------------------------------------
    vec3 heroPos = aPosHero;
    float solarConvert = 0.0;
    float pulse = 0.0;

    if (aStreamLane < 0.5) {
      float tCycle = fract(aStreamOffset + uTime * 0.085);
      // Descend diagonally along aerial sunlight angle
      heroPos.x += tCycle * 1.35;
      heroPos.y -= tCycle * 3.1;
      // Gentle turbulence
      heroPos.x += sin(uTime * 0.6 + aSeed * 19.0) * 0.08;
      // Convert from warm sunlight gold -> electric blue as particle reaches panel plane
      solarConvert = smoothstep(0.55, 0.88, tCycle);
      pulse = smoothstep(0.12, 0.0, abs(tCycle - 0.72));
    } else {
      float tRow = fract(aStreamOffset + uTime * 0.11);
      float rowSpan = (tRow - 0.5) * 11.5;
      heroPos.x = rowSpan;
      heroPos.y += (rowSpan - aPosHero.x) * -0.18;
      heroPos.y += sin(uTime * 0.9 + aSeed * 24.0) * 0.04;
      solarConvert = 1.0;
      pulse = smoothstep(0.08, 0.0, abs(fract(tRow - uTime * 0.14) - 0.5));
    }

    // Smooth morph targets across downstream page scroll
    float w01 = smoothstep(0.10, 0.32, p);
    float w12 = smoothstep(0.38, 0.64, p);
    float w23 = smoothstep(0.70, 0.94, p);

    vec3 pos = mix(heroPos, aPosGeo, w01);
    pos = mix(pos, aPosWave, w12);
    pos = mix(pos, aPosAmbient, w23);

    // Controlled transition turbulence (inertia + curved trajectories)
    float transitionBell =
      sin(w01 * 3.14159265) +
      sin(w12 * 3.14159265) +
      sin(w23 * 3.14159265);
    vec3 turb = vec3(
      sin(aSeed * 19.3 + uTime * 0.7 + pos.y * 0.6),
      cos(aSeed * 27.1 + uTime * 0.6 + pos.x * 0.6),
      sin(aSeed * 13.7 + uTime * 0.5 + pos.z * 0.6)
    ) * (0.34 * transitionBell);
    pos += turb;

    // Subtle independent drift
    pos.x += sin(uTime * 0.42 + aSeed * 31.4) * 0.05;
    pos.y += cos(uTime * 0.35 + aSeed * 17.8) * 0.05;

    // Keep Hero aligned with photographic perspective; rotate gently downstream
    float downstream = smoothstep(0.08, 0.35, p);
    float yaw = downstream * (p * 1.1 + uTime * 0.04);
    float pitch = downstream * sin(p * 3.14159265) * 0.16;
    pos.xz *= rot2(yaw);
    pos.yz *= rot2(pitch);

    // -------------------------------------------------------
    // TECHNOLOGY SECTION: GOLDEN + ELECTRIC-BLUE BRANCHING NETWORK
    // Slow organic breathing expansion/contraction + travelling pulses
    // -------------------------------------------------------
    float techPulse = 0.0;
    float techReveal = 1.0;
    if (uTechWeight > 0.001) {
      float breathe = 1.0 + 0.065 * sin(uTime * 0.55);
      vec3 techPos = aPosTech * breathe;
      techPos.xy *= rot2(uTime * 0.03);
      techPos.x += uTechCenter.x * 2.8;
      techPos.y += uTechCenter.y * 2.0;

      pos = mix(pos, techPos, uTechWeight);

      float branchT = aTechMeta.x;
      // Gradually reveal branches outward from the central node
      techReveal = smoothstep(branchT - 0.16, branchT + 0.06, clamp(uTechWeight * 1.25, 0.0, 1.0));
      // Luminous particles travelling outward along each filament
      float travel = fract(branchT - uTime * 0.24 + aTechMeta.z * 0.15);
      techPulse = aTechMeta.w < 0.5
        ? 0.85 + 0.15 * sin(uTime * 2.2)
        : smoothstep(0.14, 0.0, abs(travel - 0.5));
    }

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    vec4 clipPos = projectionMatrix * mvPosition;

    // -------------------------------------------------------
    // STATISTICS SECTION: DUAL CIRCULAR PARTICLE RINGS
    // Locked in screen/NDC space to the 4 [data-stat-card] boxes
    // -------------------------------------------------------
    float statsBright = 0.0;
    if (uStatsWeight > 0.001) {
      int cardIdx = int(clamp(floor(aStatsMeta.x + 0.5), 0.0, 3.0));
      vec3 centerInfo = uStatsCenters[0];
      if (cardIdx == 1) centerInfo = uStatsCenters[1];
      else if (cardIdx == 2) centerInfo = uStatsCenters[2];
      else if (cardIdx == 3) centerInfo = uStatsCenters[3];

      float ringLayer = aStatsMeta.y; // 0.0 = primary, 1.0 = faint orbital
      float angle = aStatsMeta.z + uTime * aStatsMeta.w * (ringLayer > 0.5 ? 0.65 : 1.0);
      float baseRadius = centerInfo.z;
      float radialJitter = (aSeed - 0.5) * 0.012;
      float r = baseRadius * (ringLayer > 0.5 ? 1.32 : 1.0) + radialJitter;

      vec2 ringNdc = vec2(
        centerInfo.x + (cos(angle) * r) / max(0.4, uAspect),
        centerInfo.y + sin(angle) * r
      );

      // Smooth morph from 3D stream into circular stat rings
      vec2 baseNdc = clipPos.xy / max(0.0001, clipPos.w);
      vec2 blendedNdc = mix(baseNdc, ringNdc, uStatsWeight);
      clipPos = vec4(blendedNdc * clipPos.w, clipPos.z, clipPos.w);

      // Occasional brighter orbital particles + activation sweep
      float orbSweep = smoothstep(0.32, 0.0, abs(fract(aStatsMeta.z / 6.28318 - uTime * 0.18) - 0.5));
      statsBright = (aSeed > 0.86 ? 0.85 : 0.0) + orbSweep * 0.65 * uStatsActivated;
    }

    // -------------------------------------------------------
    // PRODUCT CATEGORIES HOVER: SILHOUETTE OUTLINE + TRAVELLING PULSE
    // -------------------------------------------------------
    float cardOutline = 0.0;
    float cardPulse = 0.0;
    if (uCardHoverWeight > 0.005 && aSeed < 0.36) {
      float tPerim = aSeed / 0.36; // 0..1 around card perimeter
      float L = uCardHoverRect.x;
      float B = uCardHoverRect.y;
      float R = uCardHoverRect.z;
      float T = uCardHoverRect.w;
      vec2 perimNdc;
      if (tPerim < 0.25) {
        perimNdc = vec2(mix(L, R, tPerim * 4.0), T);
      } else if (tPerim < 0.5) {
        perimNdc = vec2(R, mix(T, B, (tPerim - 0.25) * 4.0));
      } else if (tPerim < 0.75) {
        perimNdc = vec2(mix(R, L, (tPerim - 0.5) * 4.0), B);
      } else {
        perimNdc = vec2(L, mix(B, T, (tPerim - 0.75) * 4.0));
      }
      // Subtle organic jitter around the card border
      perimNdc += vec2(sin(aStreamOffset * 31.0 + uTime * 1.4), cos(aStreamOffset * 23.0 + uTime * 1.2)) * 0.005;

      vec2 baseNdc = clipPos.xy / max(0.0001, clipPos.w);
      vec2 blendedNdc = mix(baseNdc, perimNdc, uCardHoverWeight);
      clipPos = vec4(blendedNdc * clipPos.w, clipPos.z, clipPos.w);
      cardOutline = uCardHoverWeight;
      cardPulse = smoothstep(0.14, 0.0, abs(fract(tPerim - uTime * 0.42) - 0.5)) * uCardHoverWeight;
    }

    gl_Position = clipPos;

    // Screen-space (0..1, top-left origin) check for Content Exclusion Zone
    vec2 ndc = gl_Position.xy / max(0.0001, gl_Position.w);
    vec2 screenUV = vec2(ndc.x * 0.5 + 0.5, 0.5 - ndc.y * 0.5);
    float dx = max(max(uExclusionBox.x - screenUV.x, screenUV.x - uExclusionBox.z), 0.0);
    float dy = max(max(uExclusionBox.y - screenUV.y, screenUV.y - uExclusionBox.w), 0.0);
    float distToBox = length(vec2(dx, dy));
    // Softly clear particles inside/around the Hero heading & CTA buttons
    float exclusionFade = mix(0.14, 1.0, smoothstep(0.0, 0.09, distToBox));
    vExclusionFade = mix(1.0, exclusionFade, uHeroWeight);

    float dist = max(1.5, -mvPosition.z);
    float pulseScale =
      1.0 +
      pulse * 0.35 * uHeroWeight +
      statsBright * 0.3 * uStatsWeight +
      techPulse * 0.45 * uTechWeight;
    float baseSize = clamp(aSize * pulseScale * max(uPixelRatio, 1.4) * (11.5 / dist), 1.6, 4.2);
    // Restrained 1-2.5px circular ring particles on white stats cards
    float statsPointSize = clamp((0.85 + statsBright * 0.65) * max(uPixelRatio, 1.2), 1.3, 2.8);
    gl_PointSize = mix(baseSize, statsPointSize, uStatsWeight);

    vSeed = aSeed;
    vHeroWeight = uHeroWeight;
    vStatsWeight = uStatsWeight;
    vStatsRingLayer = aStatsMeta.y;
    vStatsBright = statsBright;
    vTechWeight = uTechWeight;
    vTechGold = aTechMeta.y;
    vTechPulse = techPulse;
    vTechReveal = techReveal;
    vCardOutline = cardOutline;
    vCardPulse = cardPulse;
    vSolarConvert = solarConvert;
    vDepth = clamp(1.0 - (dist - 4.0) / 14.0, 0.35, 1.0);
    vPulse = pulse;
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform float uLightSurface;
  uniform float uStatsActivated;

  varying float vSeed;
  varying float vHeroWeight;
  varying float vStatsWeight;
  varying float vStatsRingLayer;
  varying float vStatsBright;
  varying float vTechWeight;
  varying float vTechGold;
  varying float vTechPulse;
  varying float vTechReveal;
  varying float vCardOutline;
  varying float vCardPulse;
  varying float vSolarConvert;
  varying float vDepth;
  varying float vExclusionFade;
  varying float vPulse;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    float alpha = smoothstep(0.5, 0.14, d);

    // Warm solar gold -> electric blue conversion (Hero section)
    vec3 solarGold = mix(vec3(0.96, 0.77, 0.32), vec3(1.0, 0.90, 0.62), smoothstep(0.3, 0.9, vSeed));
    vec3 electricBlue = vec3(0.09, 0.42, 1.0);
    vec3 softCyan = vec3(0.22, 0.74, 0.97);
    vec3 coolWhite = vec3(0.94, 0.97, 1.0);

    vec3 panelEnergy = mix(electricBlue, softCyan, smoothstep(0.25, 0.78, vSeed));
    panelEnergy = mix(panelEnergy, coolWhite, vPulse * 0.55);

    vec3 heroCol = mix(solarGold, panelEnergy, vSolarConvert);

    // Downstream dark-background palette
    vec3 darkBlue = vec3(0.204, 0.482, 0.918);
    vec3 darkIce = vec3(0.576, 0.773, 0.992);
    vec3 onDarkCol = mix(darkBlue, darkIce, smoothstep(0.2, 0.72, vSeed));
    onDarkCol = mix(onDarkCol, coolWhite, smoothstep(0.78, 0.98, vSeed));

    // Downstream light-background palette (subtle 1-2px blue/cyan points)
    vec3 lightCobalt = vec3(0.043, 0.275, 0.71);
    vec3 onLightCol = mix(electricBlue, lightCobalt, smoothstep(0.25, 0.8, vSeed));

    // Statistics ring colors: crisp Helox blue + soft cyan highlights
    vec3 statsCol = mix(electricBlue, softCyan, smoothstep(0.35, 0.85, vSeed));
    statsCol = mix(statsCol, lightCobalt, vStatsBright * 0.45);

    // Technology golden + electric-blue filament network
    vec3 techGold = mix(vec3(0.86, 0.62, 0.14), vec3(0.98, 0.82, 0.40), vTechPulse);
    vec3 techBlue = mix(electricBlue, softCyan, vTechPulse * 0.7);
    vec3 techCol = mix(techBlue, techGold, vTechGold);

    vec3 downstreamCol = mix(onDarkCol, onLightCol, clamp(uLightSurface, 0.0, 1.0));
    vec3 finalCol = mix(downstreamCol, heroCol, vHeroWeight);
    finalCol = mix(finalCol, statsCol, vStatsWeight);
    finalCol = mix(finalCol, techCol, vTechWeight);
    finalCol = mix(finalCol, mix(electricBlue, coolWhite, vCardPulse), vCardOutline);

    float surfaceAlpha = mix(0.66, 0.84, clamp(uLightSurface, 0.0, 1.0));
    float heroAlpha = mix(0.58, 0.86, vSolarConvert) + vPulse * 0.14;
    float statsLayerAlpha = vStatsRingLayer > 0.5 ? 0.34 : 0.72;
    float statsActivationBoost = mix(0.75, 1.1, uStatsActivated);
    float statsAlpha = (statsLayerAlpha + vStatsBright * 0.28) * statsActivationBoost;
    float techAlpha = (0.48 + vTechPulse * 0.42) * vTechReveal;

    float targetAlpha = mix(surfaceAlpha, heroAlpha, vHeroWeight);
    targetAlpha = mix(targetAlpha, statsAlpha, vStatsWeight);
    targetAlpha = mix(targetAlpha, techAlpha, vTechWeight);
    targetAlpha = mix(targetAlpha, 0.72 + vCardPulse * 0.28, vCardOutline);

    float finalAlpha = alpha * mix(vDepth, 1.0, max(max(vStatsWeight, vTechWeight), vCardOutline) * 0.75) * targetAlpha * vExclusionFade;
    gl_FragColor = vec4(finalCol, clamp(finalAlpha, 0.0, 0.95));
  }
`;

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

    const {
      posHero,
      posGeo,
      posWave,
      posAmbient,
      posTech,
      seeds,
      sizes,
      streamLane,
      streamOffset,
      statsMeta,
      techMeta,
    } = buildEngineAttributes(count);

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(posHero, 3));
    geometry.setAttribute("aPosHero", new THREE.BufferAttribute(posHero, 3));
    geometry.setAttribute("aPosGeo", new THREE.BufferAttribute(posGeo, 3));
    geometry.setAttribute("aPosWave", new THREE.BufferAttribute(posWave, 3));
    geometry.setAttribute("aPosAmbient", new THREE.BufferAttribute(posAmbient, 3));
    geometry.setAttribute("aPosTech", new THREE.BufferAttribute(posTech, 3));
    geometry.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));
    geometry.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute("aStreamLane", new THREE.BufferAttribute(streamLane, 1));
    geometry.setAttribute("aStreamOffset", new THREE.BufferAttribute(streamOffset, 1));
    geometry.setAttribute("aStatsMeta", new THREE.BufferAttribute(statsMeta, 4));
    geometry.setAttribute("aTechMeta", new THREE.BufferAttribute(techMeta, 4));

    const initial = getParticleEngineState();
    const uniforms = {
      uTime: { value: 0 },
      uProgress: { value: initial.scrollProgress },
      uHeroWeight: { value: initial.heroWeight },
      uStatsWeight: { value: initial.statsWeight },
      uStatsActivated: { value: initial.statsActivated ? 1 : 0 },
      uTechWeight: { value: initial.techWeight },
      uTechCenter: { value: new THREE.Vector2(...initial.techCenter) },
      uCardHoverWeight: { value: 0 },
      uCardHoverRect: { value: new THREE.Vector4(...initial.cardHoverRect) },
      uAspect: { value: window.innerWidth / Math.max(1, window.innerHeight) },
      uPixelRatio: { value: pixelRatio },
      uLightSurface: { value: initial.lightSurface },
      uExclusionBox: {
        value: new THREE.Vector4(...initial.exclusionRect),
      },
      uStatsCenters: {
        value: [
          new THREE.Vector3(-0.6, 0, 0.14),
          new THREE.Vector3(-0.2, 0, 0.14),
          new THREE.Vector3(0.2, 0, 0.14),
          new THREE.Vector3(0.6, 0, 0.14),
        ],
      },
    };

    const syncExclusionBox = () => {
      const target = document.querySelector<HTMLElement>("[data-hero-exclusion]");
      if (!target) return;
      const r = target.getBoundingClientRect();
      const vw = Math.max(1, window.innerWidth);
      const vh = Math.max(1, window.innerHeight);
      const rect: [number, number, number, number] = [
        Math.max(0, r.left / vw - 0.02),
        Math.max(0, r.top / vh - 0.02),
        Math.min(1, r.right / vw + 0.02),
        Math.min(1, r.bottom / vh + 0.02),
      ];
      updateParticleEngineState({ exclusionRect: rect });
      uniforms.uExclusionBox.value.set(...rect);
    };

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
        const light = luminance > 0.55 ? 1 : 0;
        updateParticleEngineState({ lightSurface: light });
        return;
      }
      updateParticleEngineState({ lightSurface: 0 });
    };

    const syncStatsRings = () => {
      const cards = document.querySelectorAll<HTMLElement>("[data-stat-card]");
      if (!cards.length) {
        updateParticleEngineState({ statsWeight: 0 });
        return;
      }
      const vw = Math.max(1, window.innerWidth);
      const vh = Math.max(1, window.innerHeight);
      let minTop = Infinity;
      let maxBottom = -Infinity;

      cards.forEach((card, idx) => {
        if (idx >= 4) return;
        const r = card.getBoundingClientRect();
        minTop = Math.min(minTop, r.top);
        maxBottom = Math.max(maxBottom, r.bottom);
        const cxNdc = ((r.left + r.width * 0.5) / vw) * 2 - 1;
        const cyNdc = 1 - ((r.top + r.height * 0.5) / vh) * 2;
        const radiusNdc = Math.min(0.18, Math.max(0.08, (Math.min(r.width, r.height) * 0.42) / vh));
        uniforms.uStatsCenters.value[idx].set(cxNdc, cyNdc, radiusNdc);
      });

      // Smoothly ramp statsWeight 0 -> 1 while the stats cards occupy the viewport
      const enterProgress = THREE.MathUtils.clamp((vh * 1.05 - minTop) / (vh * 0.35), 0, 1);
      const exitProgress = THREE.MathUtils.clamp((maxBottom + vh * 0.05) / (vh * 0.35), 0, 1);
      const weight = Math.min(enterProgress, exitProgress);
      updateParticleEngineState({
        statsWeight: weight,
        activeSection: weight > 0.3 ? "stats-rings" : getParticleEngineState().activeSection,
      });
    };

    const syncTechNetwork = () => {
      const techSec = document.querySelector<HTMLElement>("[data-tech-section]");
      if (!techSec) {
        updateParticleEngineState({ techWeight: 0 });
        return;
      }
      const r = techSec.getBoundingClientRect();
      const vw = Math.max(1, window.innerWidth);
      const vh = Math.max(1, window.innerHeight);
      const enterProgress = THREE.MathUtils.clamp((vh * 0.95 - r.top) / (vh * 0.45), 0, 1);
      const exitProgress = THREE.MathUtils.clamp((r.bottom - vh * 0.05) / (vh * 0.45), 0, 1);
      const weight = Math.min(enterProgress, exitProgress);
      const cxNdc = ((r.left + r.width * 0.42) / vw) * 2 - 1;
      const cyNdc = 1 - ((r.top + r.height * 0.45) / vh) * 2;
      updateParticleEngineState({
        techWeight: weight,
        techCenter: [
          THREE.MathUtils.clamp(cxNdc, -0.5, 0.5),
          THREE.MathUtils.clamp(cyNdc, -0.4, 0.4),
        ],
        activeSection: weight > 0.3 ? "tech-golden-network" : getParticleEngineState().activeSection,
      });
    };

    detectSurfaceBrightness();
    syncExclusionBox();
    syncStatsRings();
    syncTechNetwork();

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

    ensureGsap();
    const scrollTrigger = ScrollTrigger.create({
      trigger: document.documentElement,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.6,
      onUpdate: (self) => {
        const p = self.progress;
        // Hero stays active while within the first ~14% of total scroll
        const heroW = Math.max(0, 1 - p / 0.14);
        updateParticleEngineState({
          scrollProgress: p,
          heroWeight: heroW,
          activeSection: heroW > 0.2 ? "hero-solar" : "product-categories",
        });
        uniforms.uProgress.value = p;
        detectSurfaceBrightness();
        syncExclusionBox();
        syncStatsRings();
        syncTechNetwork();

        if (reduced) {
          const st = getParticleEngineState();
          uniforms.uHeroWeight.value = st.heroWeight;
          uniforms.uStatsWeight.value = st.statsWeight;
          uniforms.uStatsActivated.value = st.statsActivated ? 1 : 0;
          uniforms.uTechWeight.value = st.techWeight;
          uniforms.uTechCenter.value.set(...st.techCenter);
          uniforms.uLightSurface.value = st.lightSurface;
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
      uniforms.uAspect.value = window.innerWidth / Math.max(1, window.innerHeight);
      syncExclusionBox();
      syncStatsRings();
      syncTechNetwork();
      if (reduced) {
        renderer.render(scene, camera);
      }
    };
    window.addEventListener("resize", onResize, { passive: true });

    let rafId = 0;
    const startTime = performance.now();

    if (reduced) {
      const st = getParticleEngineState();
      uniforms.uHeroWeight.value = st.heroWeight;
      uniforms.uStatsWeight.value = st.statsWeight;
      uniforms.uStatsActivated.value = st.statsActivated ? 1 : 0;
      uniforms.uTechWeight.value = st.techWeight;
      uniforms.uTechCenter.value.set(...st.techCenter);
      uniforms.uLightSurface.value = st.lightSurface;
      renderer.render(scene, camera);
    } else {
      const animate = (now: number) => {
        const st = getParticleEngineState();
        uniforms.uTime.value = (now - startTime) * 0.001;
        uniforms.uHeroWeight.value +=
          (st.heroWeight - uniforms.uHeroWeight.value) * 0.14;
        uniforms.uStatsWeight.value +=
          (st.statsWeight - uniforms.uStatsWeight.value) * 0.12;
        const targetAct = st.statsActivated ? 1 : 0;
        uniforms.uStatsActivated.value +=
          (targetAct - uniforms.uStatsActivated.value) * 0.08;
        uniforms.uTechWeight.value +=
          (st.techWeight - uniforms.uTechWeight.value) * 0.1;
        uniforms.uTechCenter.value.x +=
          (st.techCenter[0] - uniforms.uTechCenter.value.x) * 0.12;
        uniforms.uTechCenter.value.y +=
          (st.techCenter[1] - uniforms.uTechCenter.value.y) * 0.12;
        uniforms.uCardHoverWeight.value +=
          (st.cardHoverActive - uniforms.uCardHoverWeight.value) * 0.12;
        uniforms.uCardHoverRect.value.set(...st.cardHoverRect);
        uniforms.uLightSurface.value +=
          (st.lightSurface - uniforms.uLightSurface.value) * 0.14;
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
      className="pointer-events-none fixed inset-0 z-[15] h-[100dvh] w-full"
    />
  );
}
