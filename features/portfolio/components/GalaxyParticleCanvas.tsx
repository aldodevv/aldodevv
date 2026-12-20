"use client";

import React, { useEffect, useRef } from "react";

export interface DragRotationState {
  targetX: number;
  targetY: number;
  isDragging: boolean;
}

export interface PointerWakeState {
  nx: number;
  ny: number;
  vx: number;
  vy: number;
  active: boolean;
}

interface GalaxyParticleCanvasProps {
  scrollProgressRef: React.MutableRefObject<number>;
  replayNonce: number;
  reducedMotion: boolean;
  dragRotationRef: React.MutableRefObject<DragRotationState>;
  pointerRef: React.MutableRefObject<PointerWakeState>;
  activeRef: React.MutableRefObject<boolean>;
}

const VERTEX_SHADER = `
  attribute vec3 aSpiralPos;
  attribute vec3 aScatteredPos;
  attribute vec3 aDriftTangent;
  attribute float aOrbitProgress;
  attribute float aSize;
  attribute float aIsHero;
  attribute float aDepth;
  attribute float aSeed;
  attribute vec3 aColorCore;
  attribute vec3 aColorHalo;
  attribute vec4 aImpulse;

  uniform float uTime;
  uniform float uEntrance;
  uniform float uScroll;
  uniform float uRotX;
  uniform float uRotY;
  uniform float uAspect;
  uniform float uPixelRatio;

  varying vec3 vColorCore;
  varying vec3 vColorHalo;
  varying float vAlpha;
  varying float vIsHero;
  varying float vEnergy;

  float smooth01(float x) {
    float c = clamp(x, 0.0, 1.0);
    return c * c * (3.0 - 2.0 * c);
  }

  vec3 rotateX(vec3 p, float a) {
    float s = sin(a);
    float c = cos(a);
    return vec3(p.x, p.y * c - p.z * s, p.y * s + p.z * c);
  }

  vec3 rotateY(vec3 p, float a) {
    float s = sin(a);
    float c = cos(a);
    return vec3(p.x * c + p.z * s, p.y, -p.x * s + p.z * c);
  }

  vec3 rotateZ(vec3 p, float a) {
    float s = sin(a);
    float c = cos(a);
    return vec3(p.x * c - p.y * s, p.x * s + p.y * c, p.z);
  }

  void main() {
    vColorCore = aColorCore;
    vColorHalo = aColorHalo;
    vIsHero = aIsHero;
    vEnergy = aImpulse.w;

    // 1. Cyclic tangential drift along spiral arms with soft fade at ends
    float driftCycle = fract(uTime * 0.032 + aSeed);
    float driftFade = smoothstep(0.0, 0.14, driftCycle) * (1.0 - smoothstep(0.86, 1.0, driftCycle));
    vec3 driftedSpiral = aSpiralPos + aDriftTangent * ((driftCycle - 0.5) * 0.24);

    // 2. Traveling illumination head + decaying luminous wake along orbitProgress
    float head = fract(uTime * 0.092);
    float distBehind = fract(head - aOrbitProgress);
    float headGlow = exp(-pow(min(distBehind, 1.0 - distBehind) * 14.0, 2.0));
    float wakeGlow = exp(-distBehind * 4.2) * 0.68;
    float waveBoost = mix(0.66, 1.48, clamp(headGlow + wakeGlow, 0.0, 1.0));

    // Subtle per-star breathing twinkle
    float twinkle = 0.84 + 0.16 * sin(uTime * (1.1 + aSeed * 1.6) + aSeed * 31.4);

    // 3. Accretion -> Exhale entrance animation (uEntrance: 0..1)
    float eIn = smooth01(uEntrance / 0.42);
    float eOut = smooth01((uEntrance - 0.34) / 0.66);
    float stagger = clamp(aSeed * 0.24, 0.0, 0.24);
    float localSettle = smooth01((uEntrance - stagger) / (1.0 - stagger));

    vec3 expandedStart = aScatteredPos * 1.35 + vec3(0.0, 0.0, 1.4);
    vec3 accreteTarget = aSpiralPos * 0.14;
    vec3 stage1 = mix(expandedStart, accreteTarget, eIn);
    float twist = (1.0 - localSettle) * (1.85 + aDepth * 1.2);
    vec3 entrancePos = mix(stage1, rotateZ(driftedSpiral, twist * 0.45), eOut);

    // 4. Scroll-scrubbed dispersion into sparse deep-space starfield with depth^2 parallax
    float disperse = smoothstep(0.06, 0.58, uScroll);
    vec3 ambientFloat = vec3(
      sin(uTime * 0.18 + aSeed * 19.3) * 0.08,
      cos(uTime * 0.14 + aSeed * 27.1) * 0.08,
      0.0
    );
    vec3 dispersedPos = aScatteredPos + ambientFloat;
    dispersedPos.y += uScroll * aDepth * aDepth * 2.65;

    vec3 pos = mix(entrancePos, dispersedPos, disperse);

    // 5. Slow majestic idle rotation + resting slight tilt + user 3D drag rotation
    float idleSpinZ = uTime * 0.018 * (1.0 - disperse * 0.65);
    pos = rotateZ(pos, idleSpinZ);
    pos = rotateX(pos, -0.22 + uRotX);
    pos = rotateY(pos, uRotY);

    // 6. Apply stateful per-particle 3D scatter impulse displacement
    pos += aImpulse.xyz;

    // 7. Camera transform (low-FOV perspective matching Astra's serene depth)
    float camDist = mix(10.8, 9.6, disperse);
    vec3 viewPos = pos - vec3(0.0, 0.0, camDist);

    // Perspective projection
    float fovScale = 1.65;
    float invZ = fovScale / max(1.2, -viewPos.z);
    vec2 ndc = vec2(viewPos.x * invZ / max(0.65, uAspect), viewPos.y * invZ);

    gl_Position = vec4(ndc, clamp((-viewPos.z - 1.0) / 18.0, -0.99, 0.99), 1.0);

    // Point size scaled by depth, wave boost, kinetic energy flare, and DPR
    float depthScale = clamp(8.4 / max(1.5, -viewPos.z), 0.42, 2.2);
    float heroBoost = aIsHero > 0.5 ? mix(1.0, 1.18, headGlow) : 1.0;
    float energySize = 1.0 + aImpulse.w * 0.42;
    float sizeFactor = mix(1.0, 0.72, disperse * 0.7);
    gl_PointSize = clamp(aSize * depthScale * heroBoost * energySize * sizeFactor * uPixelRatio, 1.0, 96.0);

    // Base alpha with smooth fade-in, drift fade, kinetic flare, and scroll softness
    float entranceAlpha = smoothstep(0.0, 0.22, uEntrance);
    float driftAlpha = aOrbitProgress < 0.0 ? 0.58 : mix(0.68, 1.0, driftFade);
    float scrollAlpha = mix(1.0, 0.68, disperse);
    float farFade = smoothstep(18.0, 7.0, -viewPos.z);

    vAlpha = clamp(entranceAlpha * driftAlpha * scrollAlpha * farFade * (waveBoost * twinkle + aImpulse.w * 0.58), 0.0, 1.45);
  }
`;

const FRAGMENT_SHADER = `
  precision mediump float;

  varying vec3 vColorCore;
  varying vec3 vColorHalo;
  varying float vAlpha;
  varying float vIsHero;
  varying float vEnergy;

  void main() {
    vec2 uv = gl_PointCoord * 2.0 - 1.0;
    float r2 = dot(uv, uv);
    if (r2 > 1.0) discard;

    float r = sqrt(r2);

    // Smooth analytic Gaussian core + tight halo (zero square/diamond clipping)
    float core = exp(-r2 * 22.0);
    float mid = exp(-r2 * 8.5) * 0.48;
    float halo = exp(-r2 * 4.8) * 0.22;

    float radialMask = smoothstep(0.96, 0.28, r);
    float intensity = (core + mid + halo) * radialMask;
    vec3 color = mix(vColorHalo, vColorCore, clamp(core * 1.45 + mid * 0.45, 0.0, 1.0));

    // Crisp 4-point optical cross diffraction spikes for bright hero stars
    if (vIsHero > 0.5) {
      float ax = abs(uv.x);
      float ay = abs(uv.y);
      float spikeH = exp(-ay * 30.0) * exp(-ax * 3.8) * smoothstep(0.96, 0.22, ax);
      float spikeV = exp(-ax * 30.0) * exp(-ay * 3.8) * smoothstep(0.96, 0.22, ay);
      float spikes = (spikeH + spikeV) * 0.78 * radialMask;
      color += mix(vColorHalo, vec3(1.0), 0.5) * spikes;
      intensity += spikes * 0.9;
    }

    // Brighten disturbed particles subtly toward pure white as they scatter
    color = mix(color, vec3(1.0), clamp(vEnergy * 0.34, 0.0, 0.42));

    float alpha = clamp(intensity * vAlpha, 0.0, 1.0);
    gl_FragColor = vec4(color * alpha, alpha);
  }
`;

function createSeededRandom(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function gaussianRand(rand: () => number): number {
  const u1 = Math.max(1e-6, rand());
  const u2 = rand();
  return Math.sqrt(-2.0 * Math.log(u1)) * Math.cos(2.0 * Math.PI * u2);
}

function clampVal(v: number, min: number, max: number): number {
  return v < min ? min : v > max ? max : v;
}

function smoothstepVal(edge0: number, edge1: number, x: number): number {
  const t = clampVal((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function pickStarColors(rand: () => number, coreBiasWhite = false): {
  core: [number, number, number];
  halo: [number, number, number];
} {
  const roll = rand();
  if (coreBiasWhite && roll < 0.68) {
    return { core: [1.0, 1.0, 1.0], halo: [0.835, 0.929, 1.0] };
  }
  if (roll < 0.45) {
    return { core: [0.902, 0.98, 1.0], halo: [0.31, 0.729, 1.0] };
  }
  if (roll < 0.8) {
    return { core: [1.0, 1.0, 1.0], halo: [0.8, 0.875, 1.0] };
  }
  return { core: [1.0, 0.985, 0.96], halo: [1.0, 0.725, 0.537] };
}

interface GalaxyBuffers {
  count: number;
  spiralPos: Float32Array;
  scatteredPos: Float32Array;
  driftTangent: Float32Array;
  orbitProgress: Float32Array;
  size: Float32Array;
  isHero: Float32Array;
  depth: Float32Array;
  seed: Float32Array;
  colorCore: Float32Array;
  colorHalo: Float32Array;
  invMass: Float32Array;
  chaosX: Float32Array;
  chaosY: Float32Array;
  chaosZ: Float32Array;
  dragRate: Float32Array;
  reformRate: Float32Array;
}

function buildGalaxyData(): GalaxyBuffers {
  const rand = createSeededRandom(202606);
  const coreCount = 650;
  const armCount = 4200;
  const fieldCount = 650;
  const total = coreCount + armCount + fieldCount;

  const spiralPos = new Float32Array(total * 3);
  const scatteredPos = new Float32Array(total * 3);
  const driftTangent = new Float32Array(total * 3);
  const orbitProgress = new Float32Array(total);
  const size = new Float32Array(total);
  const isHero = new Float32Array(total);
  const depth = new Float32Array(total);
  const seed = new Float32Array(total);
  const colorCore = new Float32Array(total * 3);
  const colorHalo = new Float32Array(total * 3);
  const invMass = new Float32Array(total);
  const chaosX = new Float32Array(total);
  const chaosY = new Float32Array(total);
  const chaosZ = new Float32Array(total);
  const dragRate = new Float32Array(total);
  const reformRate = new Float32Array(total);

  let idx = 0;

  const writeStar = (
    sx: number,
    sy: number,
    sz: number,
    scx: number,
    scy: number,
    scz: number,
    tx: number,
    ty: number,
    tz: number,
    orbit: number,
    starSize: number,
    heroFlag: number,
    starDepth: number,
    cCore: [number, number, number],
    cHalo: [number, number, number]
  ) => {
    const i3 = idx * 3;
    spiralPos[i3] = sx;
    spiralPos[i3 + 1] = sy;
    spiralPos[i3 + 2] = sz;

    scatteredPos[i3] = scx;
    scatteredPos[i3 + 1] = scy;
    scatteredPos[i3 + 2] = scz;

    driftTangent[i3] = tx;
    driftTangent[i3 + 1] = ty;
    driftTangent[i3 + 2] = tz;

    const s = rand();
    orbitProgress[idx] = orbit;
    size[idx] = starSize;
    isHero[idx] = heroFlag;
    depth[idx] = starDepth;
    seed[idx] = s;

    colorCore[i3] = cCore[0];
    colorCore[i3 + 1] = cCore[1];
    colorCore[i3 + 2] = cCore[2];

    colorHalo[i3] = cHalo[0];
    colorHalo[i3 + 1] = cHalo[1];
    colorHalo[i3 + 2] = cHalo[2];

    // Mass-weighted inertia: micro-dust scatters wildly, hero stars glide with stately mass
    if (heroFlag > 0.5) {
      invMass[idx] = 0.45 + rand() * 0.25;
    } else if (starSize > 3.8) {
      invMass[idx] = 0.9 + rand() * 0.3;
    } else {
      invMass[idx] = 1.45 + rand() * 0.45;
    }

    // Random 3D chaotic unit vector so touched stars break apart unpredictably
    const phi = rand() * Math.PI * 2;
    const cz = rand() * 2 - 1;
    const cr = Math.sqrt(Math.max(0, 1 - cz * cz));
    chaosX[idx] = Math.cos(phi) * cr;
    chaosY[idx] = Math.sin(phi) * cr;
    chaosZ[idx] = cz;

    dragRate[idx] = 1.75 + s * 1.15;
    reformRate[idx] = 0.34 + rand() * 0.34;
    idx++;
  };

  // 1. Dense blazing white nucleus
  for (let i = 0; i < coreCount; i++) {
    const r = Math.pow(rand(), 2.2) * 0.62;
    const angle = rand() * Math.PI * 2;
    const sx = Math.cos(angle) * r;
    const sy = Math.sin(angle) * r * 0.94;
    const sz = gaussianRand(rand) * 0.14;

    const scAngle = rand() * Math.PI * 2;
    const scRad = 1.6 + rand() * 5.8;
    const scx = Math.cos(scAngle) * scRad * 1.45;
    const scy = Math.sin(scAngle) * scRad * 0.95;
    const scz = -2.0 + rand() * 3.8;

    const tx = -Math.sin(angle);
    const ty = Math.cos(angle);
    const heroRoll = rand();
    const isH = heroRoll > 0.965 ? 1 : 0;
    const starSize = isH ? 18 + rand() * 20 : 2.0 + Math.pow(rand(), 2.1) * 6.5;
    const colors = pickStarColors(rand, true);

    writeStar(sx, sy, sz, scx, scy, scz, tx, ty, 0, angle / (Math.PI * 2), starSize, isH, 0.35 + rand() * 0.55, colors.core, colors.halo);
  }

  // 2. Four crisply sculpted logarithmic spiral ribbons (high contrast negative space between arms)
  const arms = 4;
  for (let i = 0; i < armCount; i++) {
    const arm = i % arms;
    const isSweepingArm = arm === 0;
    const t = Math.pow(rand(), 0.9);
    const maxRadius = isSweepingArm ? 4.45 : 3.5;
    const r = 0.24 + t * maxRadius;

    const turns = isSweepingArm ? 1.48 : 1.32;
    const baseAngle = (arm / arms) * Math.PI * 2 + 0.42;
    const theta = baseAngle + t * Math.PI * 2 * turns;

    const isSpine = rand() < 0.68;
    const spread = isSpine ? 0.024 + t * 0.085 : 0.06 + t * 0.21;
    const offsetX = gaussianRand(rand) * spread;
    const offsetY = gaussianRand(rand) * spread;
    const offsetZ = gaussianRand(rand) * (0.045 + (1.0 - t * 0.5) * 0.16);

    let sx = Math.cos(theta) * r + offsetX;
    let sy = Math.sin(theta) * r * 0.92 + offsetY;
    const sz = offsetZ + Math.sin(theta * 2.0) * 0.16 * t;

    if (isSweepingArm && t > 0.58) {
      const tail = (t - 0.58) / 0.42;
      sy += tail * tail * 0.9;
      sx -= tail * 0.42;
    }

    const scx = (rand() - 0.5) * 16.0;
    const scy = (rand() - 0.5) * 10.6;
    const scz = -4.2 + rand() * 5.8;

    const tx = -Math.sin(theta);
    const ty = Math.cos(theta);

    const sizeRoll = rand();
    let starSize = 1.6 + rand() * 2.0;
    let heroFlag = 0;
    if (sizeRoll > 0.962) {
      starSize = 16 + rand() * 22;
      heroFlag = 1;
    } else if (sizeRoll > 0.78) {
      starSize = 3.8 + rand() * 4.8;
    }

    const edgeDim = t > 0.82 ? 0.78 : 1.0;
    const colors = pickStarColors(rand, t < 0.25);

    writeStar(
      sx,
      sy,
      sz,
      scx,
      scy,
      scz,
      tx,
      ty,
      0,
      (theta / (Math.PI * 2)) % 1,
      starSize * edgeDim,
      heroFlag,
      0.22 + rand() * 0.78,
      colors.core,
      colors.halo
    );
  }

  // 3. Sparse deep-space background starfield
  for (let i = 0; i < fieldCount; i++) {
    const sx = (rand() - 0.5) * 17.5;
    const sy = (rand() - 0.5) * 11.0;
    const sz = -4.8 + rand() * 4.5;

    const scx = sx * (0.95 + rand() * 0.25);
    const scy = sy * (0.95 + rand() * 0.25);
    const scz = sz;

    const sizeRoll = rand();
    const isH = sizeRoll > 0.97 ? 1 : 0;
    const starSize = isH ? 13 + rand() * 14 : 1.3 + rand() * 2.6;
    const colors = pickStarColors(rand, false);

    writeStar(sx, sy, sz, scx, scy, scz, 0, 0, 0, -1, starSize, isH, 0.2 + rand() * 0.75, colors.core, colors.halo);
  }

  return {
    count: total,
    spiralPos,
    scatteredPos,
    driftTangent,
    orbitProgress,
    size,
    isHero,
    depth,
    seed,
    colorCore,
    colorHalo,
    invMass,
    chaosX,
    chaosY,
    chaosZ,
    dragRate,
    reformRate,
  };
}

function compileShader(gl: WebGLRenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function draw2DFallback(canvas: HTMLCanvasElement, data: GalaxyBuffers) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = canvas.clientWidth || window.innerWidth;
  const h = canvas.clientHeight || window.innerHeight;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, w, h);

  const scale = Math.min(w, h) * 0.135;
  for (let i = 0; i < data.count; i++) {
    const i3 = i * 3;
    const x = w * 0.5 + data.spiralPos[i3] * scale;
    const y = h * 0.5 - data.spiralPos[i3 + 1] * scale;
    const r = Math.min(2.6, data.size[i] * 0.35);
    const cr = Math.round(data.colorCore[i3] * 255);
    const cg = Math.round(data.colorCore[i3 + 1] * 255);
    const cb = Math.round(data.colorCore[i3 + 2] * 255);
    ctx.fillStyle = `rgba(${cr},${cg},${cb},0.72)`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
}

export default function GalaxyParticleCanvas({
  scrollProgressRef,
  replayNonce,
  reducedMotion,
  dragRotationRef,
  pointerRef,
  activeRef,
}: GalaxyParticleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const entranceStartRef = useRef<number>(0);
  const resetPhysicsRef = useRef<boolean>(false);

  // Trigger entrance replay and clear scattered physics state when nonce increments
  useEffect(() => {
    entranceStartRef.current = performance.now();
    resetPhysicsRef.current = true;
  }, [replayNonce]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const data = buildGalaxyData();
    const gl =
      canvas.getContext("webgl", { alpha: true, antialias: true, powerPreference: "high-performance" }) ||
      (canvas.getContext("experimental-webgl", { alpha: true }) as WebGLRenderingContext | null);

    if (!gl) {
      draw2DFallback(canvas, data);
      return;
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) {
      draw2DFallback(canvas, data);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      draw2DFallback(canvas, data);
      return;
    }
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      draw2DFallback(canvas, data);
      return;
    }

    gl.useProgram(program);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
    gl.disable(gl.DEPTH_TEST);

    const createdBuffers: WebGLBuffer[] = [];
    const bindStaticAttr = (name: string, arr: Float32Array, itemSize: number) => {
      const loc = gl.getAttribLocation(program, name);
      if (loc === -1) return;
      const buf = gl.createBuffer();
      if (!buf) return;
      createdBuffers.push(buf);
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, arr, gl.STATIC_DRAW);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, itemSize, gl.FLOAT, false, 0, 0);
    };

    bindStaticAttr("aSpiralPos", data.spiralPos, 3);
    bindStaticAttr("aScatteredPos", data.scatteredPos, 3);
    bindStaticAttr("aDriftTangent", data.driftTangent, 3);
    bindStaticAttr("aOrbitProgress", data.orbitProgress, 1);
    bindStaticAttr("aSize", data.size, 1);
    bindStaticAttr("aIsHero", data.isHero, 1);
    bindStaticAttr("aDepth", data.depth, 1);
    bindStaticAttr("aSeed", data.seed, 1);
    bindStaticAttr("aColorCore", data.colorCore, 3);
    bindStaticAttr("aColorHalo", data.colorHalo, 3);

    // Pre-allocated zero-GC per-particle physics state
    const count = data.count;
    const dispX = new Float32Array(count);
    const dispY = new Float32Array(count);
    const dispZ = new Float32Array(count);
    const velX = new Float32Array(count);
    const velY = new Float32Array(count);
    const velZ = new Float32Array(count);
    const energy = new Float32Array(count);
    const impulseData = new Float32Array(count * 4);

    const impulseLoc = gl.getAttribLocation(program, "aImpulse");
    const impulseBuf = gl.createBuffer();
    if (impulseBuf && impulseLoc !== -1) {
      createdBuffers.push(impulseBuf);
      gl.bindBuffer(gl.ARRAY_BUFFER, impulseBuf);
      gl.bufferData(gl.ARRAY_BUFFER, impulseData, gl.DYNAMIC_DRAW);
      gl.enableVertexAttribArray(impulseLoc);
      gl.vertexAttribPointer(impulseLoc, 4, gl.FLOAT, false, 0, 0);
    }

    const uniforms = {
      uTime: gl.getUniformLocation(program, "uTime"),
      uEntrance: gl.getUniformLocation(program, "uEntrance"),
      uScroll: gl.getUniformLocation(program, "uScroll"),
      uRotX: gl.getUniformLocation(program, "uRotX"),
      uRotY: gl.getUniformLocation(program, "uRotY"),
      uAspect: gl.getUniformLocation(program, "uAspect"),
      uPixelRatio: gl.getUniformLocation(program, "uPixelRatio"),
    };

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let aspect = 1;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth || window.innerWidth;
      const h = canvas.clientHeight || window.innerHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      aspect = w / Math.max(1, h);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    resize();
    window.addEventListener("resize", resize);

    entranceStartRef.current = performance.now();
    let currentRotX = 0;
    let currentRotY = 0;
    let currentScroll = scrollProgressRef.current;
    let prevPtrActive = false;
    let prevPtrNx = 0;
    let prevPtrNy = 0;
    let lastTime = performance.now();
    let elapsed = 0;
    let rafId = 0;

    const spiralPos = data.spiralPos;
    const scatteredPos = data.scatteredPos;
    const invMass = data.invMass;
    const chaosX = data.chaosX;
    const chaosY = data.chaosY;
    const chaosZ = data.chaosZ;
    const dragRate = data.dragRate;
    const reformRate = data.reformRate;

    const BRUSH_RADIUS = 0.25;
    const BRUSH_RADIUS_SQ = BRUSH_RADIUS * BRUSH_RADIUS;
    const FOV_SCALE = 1.65;

    const renderFrame = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      if (resetPhysicsRef.current) {
        dispX.fill(0);
        dispY.fill(0);
        dispZ.fill(0);
        velX.fill(0);
        velY.fill(0);
        velZ.fill(0);
        energy.fill(0);
        impulseData.fill(0);
        prevPtrActive = false;
        resetPhysicsRef.current = false;
      }

      if (activeRef.current || reducedMotion) {
        if (!reducedMotion) elapsed += dt;

        const entrance = reducedMotion
          ? 1.0
          : Math.min(1.0, (now - entranceStartRef.current) / 2400);

        // Elastic spring-back damping matching Astra (14 dragging / 5.5 returning)
        const drag = dragRotationRef.current;
        if (!drag.isDragging) {
          drag.targetX *= Math.exp(-5.5 * dt);
          drag.targetY *= Math.exp(-5.5 * dt);
        }
        const damp = 1.0 - Math.exp(-(drag.isDragging ? 14.0 : 5.5) * dt);
        currentRotX += (drag.targetX - currentRotX) * damp;
        currentRotY += (drag.targetY - currentRotY) * damp;

        // Smooth scroll interpolation
        const sDamp = 1.0 - Math.exp(-10.0 * dt);
        currentScroll += (scrollProgressRef.current - currentScroll) * sDamp;

        const disperse = smoothstepVal(0.06, 0.58, currentScroll);
        const camDist = 10.8 + (9.6 - 10.8) * disperse;
        const safeAspect = Math.max(0.65, aspect);

        // Precompute exact 3D rotation scalars matching VERTEX_SHADER
        const idleSpinZ = elapsed * 0.018 * (1.0 - disperse * 0.65);
        const rotXAngle = -0.22 + currentRotX;
        const rotYAngle = currentRotY;
        const cosZ = Math.cos(idleSpinZ);
        const sinZ = Math.sin(idleSpinZ);
        const cosX = Math.cos(rotXAngle);
        const sinX = Math.sin(rotXAngle);
        const cosY = Math.cos(rotYAngle);
        const sinY = Math.sin(rotYAngle);

        const ptr = pointerRef.current;
        const canCollide = !reducedMotion && ptr.active && !drag.isDragging && entrance > 0.55;

        let ax0 = 0;
        let ay0 = 0;
        let ax1 = 0;
        let ay1 = 0;
        let segDx = 0;
        let segDy = 0;
        let segLenSq = 0;
        let mvx = 0;
        let mvy = 0;
        let cursorSpeed = 0;

        if (canCollide) {
          ax1 = ptr.nx * safeAspect;
          ay1 = ptr.ny;
          if (prevPtrActive) {
            ax0 = prevPtrNx * safeAspect;
            ay0 = prevPtrNy;
          } else {
            ax0 = ax1;
            ay0 = ay1;
          }
          segDx = ax1 - ax0;
          segDy = ay1 - ay0;
          segLenSq = segDx * segDx + segDy * segDy;
          mvx = segDx;
          mvy = segDy;
          cursorSpeed = Math.sqrt(segLenSq);
          prevPtrNx = ptr.nx;
          prevPtrNy = ptr.ny;
          prevPtrActive = true;
        } else {
          prevPtrActive = false;
        }

        // Per-particle collision + stateful scatter integration (zero allocations)
        let anyDirty = false;
        if (!reducedMotion) {
          const energyDecay = Math.exp(-1.55 * dt);
          const radialPower = (1.8 + cursorSpeed * 9.5) * dt * 28.0;
          const chaosPower = 0.8 + cursorSpeed * 7.2;
          const wakeBoost = Math.min(1.0, 0.35 + cursorSpeed * 5.0);

          for (let i = 0; i < count; i++) {
            const dx = dispX[i];
            const dy = dispY[i];
            const dz = dispZ[i];
            let vx = velX[i];
            let vy = velY[i];
            let vz = velZ[i];
            let en = energy[i];

            if (canCollide) {
              const i3 = i * 3;
              // Base interpolated 3D position matching shader (spiral -> scattered)
              const bx = spiralPos[i3] + (scatteredPos[i3] - spiralPos[i3]) * disperse;
              const by = spiralPos[i3 + 1] + (scatteredPos[i3 + 1] - spiralPos[i3 + 1]) * disperse;
              const bz = spiralPos[i3 + 2] + (scatteredPos[i3 + 2] - spiralPos[i3 + 2]) * disperse;

              // rotateZ
              const zx = bx * cosZ - by * sinZ;
              const zy = bx * sinZ + by * cosZ;
              const zz = bz;

              // rotateX
              const xx = zx;
              const xy = zy * cosX - zz * sinX;
              const xz = zy * sinX + zz * cosX;

              // rotateY
              const px = xx * cosY + xz * sinY + dx;
              const py = xy + dy;
              const pz = -xx * sinY + xz * cosY + dz;

              const negZ = camDist - pz;
              if (negZ > 1.2) {
                const invZ = FOV_SCALE / negZ;
                const sx = px * invZ;
                const sy = py * invZ;

                // Closest point on cursor stroke segment in aspect-corrected NDC
                let tSeg = 0;
                if (segLenSq > 1e-8) {
                  tSeg = ((sx - ax0) * segDx + (sy - ay0) * segDy) / segLenSq;
                  if (tSeg < 0) tSeg = 0;
                  else if (tSeg > 1) tSeg = 1;
                }
                const cpx = ax0 + segDx * tSeg;
                const cpy = ay0 + segDy * tSeg;
                const rx = sx - cpx;
                const ry = sy - cpy;
                const distSq = rx * rx + ry * ry;

                if (distSq < BRUSH_RADIUS_SQ) {
                  const dist = Math.sqrt(distSq);
                  const falloff = 1.0 - dist / BRUSH_RADIUS;
                  const w = falloff * falloff;
                  const m = invMass[i] * w;

                  let outX = chaosX[i];
                  let outY = chaosY[i];
                  if (dist > 1e-4) {
                    outX = rx / dist;
                    outY = ry / dist;
                  }

                  // 1. Directional wake shear along cursor stroke
                  vx += mvx * 13.5 * m;
                  vy += mvy * 13.5 * m;

                  // 2. Outward radial burst parting the spiral arm
                  vx += outX * radialPower * m;
                  vy += outY * radialPower * m;

                  // 3. Per-particle 3D chaotic breakaway scatter
                  vx += chaosX[i] * chaosPower * m * dt * 16.0;
                  vy += chaosY[i] * chaosPower * m * dt * 16.0;
                  vz += chaosZ[i] * chaosPower * m * dt * 14.0;

                  en = Math.min(1.0, en + w * wakeBoost);
                }
              }
            }

            if (
              en > 1e-4 ||
              Math.abs(vx) + Math.abs(vy) + Math.abs(vz) + Math.abs(dx) + Math.abs(dy) + Math.abs(dz) > 1e-4
            ) {
              // Subtle swirl/curl during flight for organic dust dispersion
              const curlX = -vy * 0.35 * dt;
              const curlY = vx * 0.35 * dt;
              vx += curlX;
              vy += curlY;

              // Integrate displacement
              let ndx = dx + vx * dt;
              let ndy = dy + vy * dt;
              let ndz = dz + vz * dt;

              // Clamp max scatter radius so stars remain nicely framed
              ndx = clampVal(ndx, -3.8, 3.8);
              ndy = clampVal(ndy, -3.8, 3.8);
              ndz = clampVal(ndz, -3.8, 3.8);

              // Per-particle fluid drag & gentle elastic reform back into spiral
              const dDrag = Math.exp(-dragRate[i] * dt);
              const dReform = Math.exp(-reformRate[i] * dt);
              vx *= dDrag;
              vy *= dDrag;
              vz *= dDrag;
              ndx *= dReform;
              ndy *= dReform;
              ndz *= dReform;
              en *= energyDecay;

              dispX[i] = ndx;
              dispY[i] = ndy;
              dispZ[i] = ndz;
              velX[i] = vx;
              velY[i] = vy;
              velZ[i] = vz;
              energy[i] = en;

              const i4 = i * 4;
              impulseData[i4] = ndx;
              impulseData[i4 + 1] = ndy;
              impulseData[i4 + 2] = ndz;
              impulseData[i4 + 3] = en;
              anyDirty = true;
            }
          }
        }

        if (anyDirty && impulseBuf && impulseLoc !== -1) {
          gl.bindBuffer(gl.ARRAY_BUFFER, impulseBuf);
          gl.bufferSubData(gl.ARRAY_BUFFER, 0, impulseData);
        }

        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);

        gl.uniform1f(uniforms.uTime, elapsed);
        gl.uniform1f(uniforms.uEntrance, entrance);
        gl.uniform1f(uniforms.uScroll, currentScroll);
        gl.uniform1f(uniforms.uRotX, currentRotX);
        gl.uniform1f(uniforms.uRotY, currentRotY);
        gl.uniform1f(uniforms.uAspect, aspect);
        gl.uniform1f(uniforms.uPixelRatio, dpr);

        gl.drawArrays(gl.POINTS, 0, count);
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      createdBuffers.forEach((b) => gl.deleteBuffer(b));
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [activeRef, dragRotationRef, pointerRef, reducedMotion, scrollProgressRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="block w-full h-full"
    />
  );
}
