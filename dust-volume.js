/*
 * DustVolume — reusable diffuse volumetric debris-belt renderer.
 *
 * UMD module.  Browser: window.DustVolume.  Node/CommonJS: require("./dust-volume").
 * The renderer precomputes a seeded 3D particle cloud for every belt, accumulates
 * additive soft sprites in a half-resolution layer, and composites that layer
 * through a zoom-soft blur. This gives a continuous, low-opacity glow rather
 * than distinct grains, while keeping the full-resolution frame cheap.
 *
 *   const dust = new DustVolume(belts, { seed: 7 });
 *   dust.fadeIn(performance.now(), 1800);
 *   dust.draw(ctx, (x, y, z) => ({ x: px, y: py }), { now, zoom, width, height });
 *   dust.fadeOut(performance.now(), 650);
 *
 * Belt fields: radius, halfWidth, halfHeight, inclination, node, [argument],
 * color, [density], [particles], [spriteSize]; or a uniform annulus supplied
 * with innerRadius and outerRadius.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.DustVolume = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const TAU = Math.PI * 2;
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function gaussian(rand) {
    let u = 0;
    let v = 0;
    while (u === 0) u = rand();
    while (v === 0) v = rand();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(TAU * v);
  }

  function parseHex(hex) {
    let h = String(hex || "#ffffff").replace("#", "");
    if (h.length === 3) h = h.split("").map((c) => c + c).join("");
    const n = parseInt(h, 16);
    return Number.isNaN(n) ? [235, 235, 235] : [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  function makeSprite(color) {
    if (typeof document === "undefined") return null;
    const size = 64;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const g = canvas.getContext("2d");
    const [r, gr, b] = parseHex(color);
    const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grad.addColorStop(0, `rgba(${r}, ${gr}, ${b}, 0.95)`);
    grad.addColorStop(0.22, `rgba(${r}, ${gr}, ${b}, 0.56)`);
    grad.addColorStop(0.5, `rgba(${r}, ${gr}, ${b}, 0.17)`);
    grad.addColorStop(0.78, `rgba(${r}, ${gr}, ${b}, 0.035)`);
    grad.addColorStop(1, `rgba(${r}, ${gr}, ${b}, 0)`);
    g.fillStyle = grad;
    g.fillRect(0, 0, size, size);
    return canvas;
  }

  // Rotate a disk-plane point by argument, inclination and ascending node into
  // the sky frame: x north, y east, z toward Earth.
  function toSky(belt, xd, yd, h) {
    const arg = (belt.argument || 0) * Math.PI / 180;
    const ca = Math.cos(arg);
    const sa = Math.sin(arg);
    const xr = xd * ca - yd * sa;
    const yr = xd * sa + yd * ca;
    const inc = (belt.inclination || 0) * Math.PI / 180;
    const node = (belt.node || 0) * Math.PI / 180;
    const ci = Math.cos(inc);
    const si = Math.sin(inc);
    const co = Math.cos(node);
    const so = Math.sin(node);
    const x = xr * co - yr * so * ci + h * so * si;
    const y = xr * so + yr * co * ci - h * co * si;
    const zAway = yr * si + h * ci;
    return [x, y, -zAway];
  }

  class DustVolume {
    constructor(belts, options = {}) {
      this.seed = options.seed || 20261224;
      this.layerScale = options.layerScale || 0.5;
      this.population = (belts || []).map((belt, index) => this._makePopulation(belt, index));
      this.fade = { from: 0, to: 0, start: 0, duration: 0 };
      this._layer = null;
      this._layerCtx = null;
    }

    _makePopulation(belt, index) {
      const rand = mulberry32(this.seed + index * 7919);
      const count = belt.particles || Math.round(2600 * Math.sqrt(Math.max(0.25, belt.radius / 20)));
      const radialSigma = (belt.radialSigma != null ? belt.radialSigma : belt.halfWidth * 0.55);
      const verticalSigma = (belt.verticalSigma != null ? belt.verticalSigma : belt.halfHeight * 0.55);
      const particles = new Array(count);
      for (let i = 0; i < count; i += 1) {
        const phi = rand() * TAU;
        const h = gaussian(rand) * verticalSigma;
        let r;
        let halo = 1;
        if (belt.innerRadius != null && belt.outerRadius != null) {
          r = belt.innerRadius + (belt.outerRadius - belt.innerRadius) * Math.sqrt(rand());
        } else {
          // A small sparse halo population gives soft, dust-like edges.
          halo = rand() < 0.14 ? 1.7 : 1;
          r = Math.max(0, belt.radius + gaussian(rand) * radialSigma * halo);
        }
        particles[i] = toSky(belt, r * Math.cos(phi), r * Math.sin(phi), h * halo);
      }
      return { belt, particles, sprite: makeSprite(belt.color), index };
    }

    opacity(now) {
      const f = this.fade;
      if (!f.duration) return f.to;
      const t = clamp((now - f.start) / f.duration, 0, 1);
      const e = t * t * (3 - 2 * t);
      return f.from + (f.to - f.from) * e;
    }

    fadeIn(now, duration = 1800) {
      this.fade = { from: this.opacity(now), to: 1, start: now, duration };
      return this;
    }

    fadeOut(now, duration = 650) {
      this.fade = { from: this.opacity(now), to: 0, start: now, duration };
      return this;
    }

    _ensureLayer(width, height) {
      const lw = Math.max(1, Math.round(width * this.layerScale));
      const lh = Math.max(1, Math.round(height * this.layerScale));
      if (!this._layer) {
        this._layer = document.createElement("canvas");
        this._layerCtx = this._layer.getContext("2d");
      }
      if (this._layer.width !== lw || this._layer.height !== lh) {
        this._layer.width = lw;
        this._layer.height = lh;
      }
      return this._layer;
    }

    draw(ctx, project, { now, zoom = 1, width = 0, height = 0 }) {
      const fade = this.opacity(now);
      if (fade <= 0.001) return;
      if (typeof document === "undefined") return;
      // Fixed-pixel sprites: dense/defined when zoomed out, sparse/diffuse in.
      const sizeScale = clamp(0.9 + 0.28 * Math.log2(Math.max(0.5, zoom)), 0.8, 1.7);
      const layer = this._ensureLayer(width, height);
      const lc = this._layerCtx;
      const s = this.layerScale;
      lc.setTransform(1, 0, 0, 1, 0, 0);
      lc.globalAlpha = 1;
      lc.globalCompositeOperation = "source-over";
      lc.clearRect(0, 0, layer.width, layer.height);
      lc.globalCompositeOperation = "lighter";
      for (const pop of this.population) {
        const belt = pop.belt;
        if (!pop.sprite || !pop.particles.length) continue;
        lc.globalAlpha = fade * (belt.density != null ? belt.density : 1) * 0.065;
        const baseRadius = belt.radius != null ? belt.radius : (belt.innerRadius + belt.outerRadius) / 2;
        const baseSize = belt.spriteSize || clamp(12 + baseRadius * 0.08, 11, 20);
        const size = baseSize * sizeScale;
        const scaledSize = size * s;
        const half = scaledSize / 2;
        for (let i = 0; i < pop.particles.length; i += 1) {
          const p = pop.particles[i];
          const q = project(p[0], p[1], p[2]);
          const x = q.x * s;
          const y = q.y * s;
          if (x + half < 0 || x - half > layer.width || y + half < 0 || y - half > layer.height) continue;
          lc.drawImage(pop.sprite, x - half, y - half, scaledSize, scaledSize);
        }
      }
      lc.globalAlpha = 1;
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const blur = clamp(4.2 * Math.pow(Math.max(0.5, zoom), 0.35), 3.5, 8);
      if ("filter" in ctx) ctx.filter = `blur(${blur}px)`;
      ctx.drawImage(layer, 0, 0, width, height);
      ctx.restore();
    }
  }

  return DustVolume;
});
