import { SMOKE } from "./config";

type Particle = {
  x: number; y: number; vx: number; vy: number;
  r: number; life: number; max: number; hue: number;
};

export class SmokeEngine {
  private ctx: CanvasRenderingContext2D;
  private tmp = document.createElement("canvas");
  private tctx = this.tmp.getContext("2d")!;
  private parts: Particle[] = [];
  private raf = 0;
  private frame = 0;
  private mx: number | null = null;
  private my: number | null = null;
  private px: number | null = null;
  private py: number | null = null;
  private inside = false;
  private burstAt: [number, number] | null = null;
  level = 0;

  constructor(private canvas: HTMLCanvasElement) {
    this.ctx = canvas.getContext("2d")!;
  }

  pointer(x: number, y: number) { this.mx = x; this.my = y; this.inside = true; }
  leave() { this.inside = false; this.px = this.py = null; }
  click(x: number, y: number) {
    this.level = (this.level + 1) % SMOKE.levels.length;
    this.burstAt = [x, y];
    return this.level;
  }

  start() { if (!this.raf) this.raf = requestAnimationFrame(this.tick); }
  stop() { cancelAnimationFrame(this.raf); this.raf = 0; }

  private resize() {
    const S = SMOKE.scale;
    const w = Math.max(1, Math.ceil(this.canvas.clientWidth / S));
    const h = Math.max(1, Math.ceil(this.canvas.clientHeight / S));
    if (this.canvas.width !== w || this.canvas.height !== h) {
      this.canvas.width = this.tmp.width = w;
      this.canvas.height = this.tmp.height = h;
    }
    return { w, h };
  }

  private spawn(p: Omit<Particle, "life">) { this.parts.push({ ...p, life: 0 }); }

  private tick = () => {
    const { ctx, tctx, parts } = this;
    const { w, h } = this.resize();
    const S = SMOKE.scale;
    const t = ++this.frame * 0.016;
    const L = SMOKE.levels[this.level];

    // 1. Rastro persistente: ondula en franjas y se apaga lento
    tctx.clearRect(0, 0, w, h);
    tctx.drawImage(this.canvas, 0, 0);
    ctx.globalCompositeOperation = "source-over";
    ctx.clearRect(0, 0, w, h);
    ctx.globalAlpha = SMOKE.fade;
    const bh = Math.ceil(h / SMOKE.bands);
    for (let i = 0; i < SMOKE.bands; i++) {
      const y = i * bh;
      const off = Math.sin(y * 0.05 + t * 1.3) * 0.45 + Math.sin(y * 0.013 - t * 0.7) * 0.3;
      ctx.drawImage(this.tmp, 0, y, w, bh, off, y - 0.25, w, bh);
    }
    ctx.globalAlpha = 1;

    // 2. Emitir partículas a lo largo del movimiento
    if (this.inside && this.mx !== null && this.my !== null) {
      const x = this.mx / S, y = this.my / S;
      const px = this.px ?? x, py = this.py ?? y;
      const dx = x - px, dy = y - py;
      const d = Math.hypot(dx, dy);
      const n = Math.min(14, Math.ceil(d / 2.2));
      for (let i = 0; i < n; i++) {
        const f = (i + Math.random()) / n;
        const j = (Math.random() - 0.5) * 6;
        this.spawn({
          x: px + dx * f + j * (-dy / (d || 1)),
          y: py + dy * f + j * (dx / (d || 1)),
          vx: dx * 0.18 + (Math.random() - 0.5) * 0.9,
          vy: dy * 0.18 + (Math.random() - 0.5) * 0.9,
          r: 5 + Math.random() * 7,
          max: 110 + Math.random() * 90,
          hue: SMOKE.hueMin + Math.random() * SMOKE.hueRange,
        });
      }
      if (d < 0.5 && Math.random() < 0.5) {
        this.spawn({ x, y, vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4, r: 6, max: 90, hue: 205 });
      }
      this.px = x; this.py = y;
    }

    // 3. Estallido al hacer clic
    if (this.burstAt) {
      const [bx, by] = [this.burstAt[0] / S, this.burstAt[1] / S];
      for (let q = 0; q < 26; q++) {
        const a = (q / 26) * Math.PI * 2;
        const sp = 0.8 + Math.random() * 1.4;
        this.spawn({
          x: bx, y: by, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
          r: 6 + Math.random() * 6, max: 120 + Math.random() * 60,
          hue: SMOKE.hueMin - 5 + Math.random() * (SMOKE.hueRange + 5),
        });
      }
      this.burstAt = null;
    }
    if (parts.length > SMOKE.maxParticles) parts.splice(0, parts.length - SMOKE.maxParticles);

    // 4. Mover con un campo de remolinos y dibujar
    ctx.globalCompositeOperation = "lighter";
    for (let k = parts.length - 1; k >= 0; k--) {
      const p = parts[k];
      if (++p.life > p.max) { parts.splice(k, 1); continue; }
      const ang = Math.sin(p.x * 0.045 + t) * Math.cos(p.y * 0.05 - t * 0.8) * 0.09;
      const cs = Math.cos(ang), sn = Math.sin(ang);
      const nvx = p.vx * cs - p.vy * sn, nvy = p.vx * sn + p.vy * cs;
      p.vx = nvx * 0.975; p.vy = nvy * 0.975 - 0.006;
      p.x += p.vx; p.y += p.vy; p.r += 0.07;

      const a = 1 - p.life / p.max;
      const al = 0.055 * L * a * a;
      const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
      g.addColorStop(0, `hsla(${p.hue - 15},100%,${70 + 8 * (L - 1)}%,${al * 1.6})`);
      g.addColorStop(0.45, `hsla(${p.hue},95%,55%,${al})`);
      g.addColorStop(1, `hsla(${p.hue + 15},90%,40%,0)`);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }

    this.raf = requestAnimationFrame(this.tick);
  };
}
