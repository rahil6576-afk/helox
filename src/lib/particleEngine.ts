import * as THREE from "three";

export type ParticleSectionId =
  | "hero-solar"
  | "trusted-network"
  | "product-categories"
  | "stats-rings"
  | "tech-golden-network"
  | "arch-home"
  | "product-orbits"
  | "india-map"
  | "energy-horizon";

export interface ParticleEngineState {
  activeSection: ParticleSectionId;
  scrollProgress: number;
  heroWeight: number;
  statsWeight: number;
  statsActivated: boolean;
  techWeight: number;
  techCenter: [number, number];
  cardHoverActive: number;
  /** NDC [left, bottom, right, top] of hovered category/product card */
  cardHoverRect: [number, number, number, number];
  lightSurface: number;
  /** Normalized screen-space exclusion rect [minX, minY, maxX, maxY] in 0..1 */
  exclusionRect: [number, number, number, number];
}

const engineState: ParticleEngineState = {
  activeSection: "hero-solar",
  scrollProgress: 0,
  heroWeight: 1,
  statsWeight: 0,
  statsActivated: false,
  techWeight: 0,
  techCenter: [0, 0],
  cardHoverActive: 0,
  cardHoverRect: [-0.2, -0.2, 0.2, 0.2],
  lightSurface: 0,
  exclusionRect: [0.22, 0.28, 0.78, 0.68],
};

export function getParticleEngineState(): ParticleEngineState {
  return engineState;
}

export function updateParticleEngineState(partial: Partial<ParticleEngineState>) {
  Object.assign(engineState, partial);
}

/** Deterministic PRNG so formations are reproducible across renders */
export function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export interface EngineGeometryAttributes {
  posHero: Float32Array;
  posGeo: Float32Array;
  posWave: Float32Array;
  posAmbient: Float32Array;
  posTech: Float32Array;
  seeds: Float32Array;
  sizes: Float32Array;
  streamLane: Float32Array;
  streamOffset: Float32Array;
  /** vec4(cardIdx 0..3, ringLayer 0=primary/1=orbital, baseAngle, speedDir) */
  statsMeta: Float32Array;
  /** vec4(branchT 0..1, isGold 0/1, pulseOffset, branchType 0=node/1=filament) */
  techMeta: Float32Array;
}

/**
 * Generates formation buffers for the centralized particle engine.
 * Phase 1: Hero Solar Energy Generation (sunlight descent -> panel-row electric flow)
 * + smooth downstream morph targets.
 */
export function buildEngineAttributes(count: number): EngineGeometryAttributes {
  const rand = mulberry32(4219);

  const posHero = new Float32Array(count * 3);
  const posGeo = new Float32Array(count * 3);
  const posWave = new Float32Array(count * 3);
  const posAmbient = new Float32Array(count * 3);
  const posTech = new Float32Array(count * 3);
  const seeds = new Float32Array(count);
  const sizes = new Float32Array(count);
  const streamLane = new Float32Array(count);
  const streamOffset = new Float32Array(count);
  const statsMeta = new Float32Array(count * 4);
  const techMeta = new Float32Array(count * 4);

  const ico = new THREE.IcosahedronGeometry(3.2, 1);
  const edgeGeo = new THREE.EdgesGeometry(ico, 1);
  const edgePos = edgeGeo.attributes.position.array as Float32Array;
  const edgeSegmentCount = Math.max(1, Math.floor(edgePos.length / 6));

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    const s = rand();
    seeds[i] = s;
    sizes[i] = 0.55 + rand() * 0.9;
    streamOffset[i] = rand();

    // ---------------------------------------------------------
    // 1. HERO SOLAR ENERGY GENERATION
    //    Half of particles act as warm-gold sunlight descending
    //    onto the solar panel array; the other half flow as
    //    electric-blue energy along angled panel row corridors.
    // ---------------------------------------------------------
    const isSunlightRay = i % 2 === 0;
    streamLane[i] = isSunlightRay ? 0.0 : 1.0;

    if (isSunlightRay) {
      // Upper-left to panel-plane diagonal sunlight rays
      const raySpread = (rand() - 0.5) * 10.5;
      const rayDepth = (rand() - 0.5) * 3.8;
      const rayHeight = 0.6 + rand() * 3.8;
      posHero[i3] = raySpread;
      posHero[i3 + 1] = rayHeight;
      posHero[i3 + 2] = rayDepth;
    } else {
      // Angled solar panel row corridors (perspective grid on lower-mid plane)
      const rowIdx = i % 8;
      const rowNorm = (rowIdx / 7) * 2 - 1; // -1..1
      const alongRow = (rand() - 0.5) * 11.5;
      const perspectiveSlope = -0.18;
      posHero[i3] = alongRow;
      posHero[i3 + 1] = -0.55 + rowNorm * 1.45 + alongRow * perspectiveSlope;
      posHero[i3 + 2] = rowNorm * 2.4 + (rand() - 0.5) * 0.45;
    }

    // ---------------------------------------------------------
    // 2. GEOMETRIC / DISTRIBUTION TRANSITION FORMATION
    // ---------------------------------------------------------
    const segIdx = i % edgeSegmentCount;
    const tEdge = rand();
    const sIdx = segIdx * 6;
    const jitter = (rand() - 0.5) * 0.06;
    posGeo[i3] = THREE.MathUtils.lerp(edgePos[sIdx], edgePos[sIdx + 3], tEdge) + jitter;
    posGeo[i3 + 1] =
      THREE.MathUtils.lerp(edgePos[sIdx + 1], edgePos[sIdx + 4], tEdge) + jitter;
    posGeo[i3 + 2] =
      THREE.MathUtils.lerp(edgePos[sIdx + 2], edgePos[sIdx + 5], tEdge) + jitter;

    // ---------------------------------------------------------
    // 3. HARMONIC ENERGY WAVEFORM FIELD
    // ---------------------------------------------------------
    const cols = Math.ceil(Math.sqrt(count));
    const gx = ((i % cols) / cols - 0.5) * 9.5;
    const gz = (Math.floor(i / cols) / cols - 0.5) * 7.5;
    const gy =
      Math.sin(gx * 0.95) * Math.cos(gz * 0.95) * 1.35 +
      Math.sin(gx * 0.45 + gz * 0.6) * 0.55;
    posWave[i3] = gx;
    posWave[i3 + 1] = gy;
    posWave[i3 + 2] = gz;

    // ---------------------------------------------------------
    // 4. RESTRAINED AMBIENT STARFIELD (NON-OBSTRUCTIVE)
    // ---------------------------------------------------------
    posAmbient[i3] = (rand() - 0.5) * 11.5;
    posAmbient[i3 + 1] = (rand() - 0.5) * 7.8;
    posAmbient[i3 + 2] = (rand() - 0.5) * 4.2;

    // ---------------------------------------------------------
    // 5. STATISTICS DUAL CIRCULAR RINGS METADATA
    // ---------------------------------------------------------
    const i4 = i * 4;
    statsMeta[i4] = i % 4; // card index 0..3
    statsMeta[i4 + 1] = rand() < 0.68 ? 0.0 : 1.0; // primary ring vs faint outer orbital
    statsMeta[i4 + 2] = rand() * Math.PI * 2.0; // initial angle
    statsMeta[i4 + 3] = (rand() < 0.5 ? 1.0 : -1.0) * (0.14 + rand() * 0.16); // angular speed

    // ---------------------------------------------------------
    // 6. TECHNOLOGY SECTION: GOLDEN + ELECTRIC-BLUE BRANCHING NETWORK
    //    Central glowing node + 10 organic primary branches + forks
    // ---------------------------------------------------------
    if (i % 16 === 0) {
      // Central glowing energy node cluster
      const rCore = Math.pow(rand(), 1.6) * 0.42;
      const theta = rand() * Math.PI * 2.0;
      const phi = Math.acos(2 * rand() - 1);
      posTech[i3] = rCore * Math.sin(phi) * Math.cos(theta);
      posTech[i3 + 1] = rCore * Math.sin(phi) * Math.sin(theta);
      posTech[i3 + 2] = rCore * Math.cos(phi);
      techMeta[i4] = 0.0;
      techMeta[i4 + 1] = rand() < 0.72 ? 1.0 : 0.0; // mostly golden core
      techMeta[i4 + 2] = rand();
      techMeta[i4 + 3] = 0.0; // central node
    } else {
      const branchCount = 10;
      const bIdx = i % branchCount;
      const baseAngle = (bIdx / branchCount) * Math.PI * 2.0 + (bIdx % 2 === 0 ? 0.12 : -0.1);
      const t = Math.pow(rand(), 0.85); // distance 0..1 along branch
      const isFork = rand() > 0.58 && t > 0.32;
      const forkAngle = isFork
        ? baseAngle + (rand() < 0.5 ? 1 : -1) * (0.34 + 0.25 * (t - 0.32))
        : baseAngle;
      const curveWave = Math.sin(t * 5.2 + bIdx * 1.3) * 0.24 * t;
      const angle = forkAngle + curveWave;
      const maxRadius = 4.6 + (bIdx % 3) * 0.45;
      const radius = 0.28 + t * maxRadius;
      const thickness = (rand() - 0.5) * (0.045 + t * 0.06);

      posTech[i3] = Math.cos(angle) * radius + thickness;
      posTech[i3 + 1] = Math.sin(angle) * radius * 0.78 + thickness;
      posTech[i3 + 2] = Math.sin(t * 3.14 + bIdx) * 1.15 + (rand() - 0.5) * 0.18;

      techMeta[i4] = t;
      techMeta[i4 + 1] = (bIdx + (isFork ? 1 : 0)) % 2 === 0 ? 1.0 : 0.0; // alternating gold & electric blue
      techMeta[i4 + 2] = rand();
      techMeta[i4 + 3] = 1.0; // filament
    }
  }

  ico.dispose();
  edgeGeo.dispose();

  return {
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
  };
}
