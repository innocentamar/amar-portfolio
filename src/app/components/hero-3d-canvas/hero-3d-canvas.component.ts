import {
  AfterViewInit,
  Component,
  ElementRef,
  NgZone,
  OnDestroy,
  ViewChild
} from '@angular/core';
import { ThemeService } from 'src/app/services/theme.service';

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface DriftNode extends Vec3 {
  vx: number;
  vy: number;
  vz: number;
  size: number;
}

/**
 * Renders a GPU-smooth interactive 3D wireframe polyhedron and floating
 * microservice node constellation on an HTML5 canvas outside Angular's NgZone.
 * Responds to cursor tilt, scroll depth, and Light/Dark Sage theme changes.
 */
@Component({
  selector: 'app-hero-3d-canvas',
  templateUrl: './hero-3d-canvas.component.html',
  styleUrls: ['./hero-3d-canvas.component.css']
})
export class Hero3dCanvasComponent implements AfterViewInit, OnDestroy {
  @ViewChild('meshCanvas', { static: true })
  private canvasRef!: ElementRef<HTMLCanvasElement>;

  private ctx: CanvasRenderingContext2D | null = null;
  private rafId: number | null = null;
  private observer?: IntersectionObserver;
  private resizeObserver?: ResizeObserver;

  private width = 0;
  private height = 0;
  private dpr = 1;
  private isVisible = true;
  private reducedMotion = false;

  // Smooth interpolated cursor & scroll 3D targets
  private targetMouseX = 0;
  private targetMouseY = 0;
  private currentMouseX = 0;
  private currentMouseY = 0;
  private scrollProgress = 0;

  private angleY = 0.4;
  private angleX = 0.25;
  private innerAngleY = -0.3;

  private icoVertices: Vec3[] = [];
  private icoEdges: [number, number][] = [];
  private octVertices: Vec3[] = [];
  private octEdges: [number, number][] = [];
  private driftNodes: DriftNode[] = [];

  private readonly onMouseMoveBound = (e: MouseEvent) => this.handleMouseMove(e);
  private readonly onScrollBound = () => this.handleScroll();
  private readonly onVisibilityBound = () => this.handleVisibilityChange();

  constructor(
    private ngZone: NgZone,
    private themeService: ThemeService
  ) {
    this.initGeometry();
  }

  ngAfterViewInit(): void {
    const canvas = this.canvasRef?.nativeElement;
    if (!canvas) {
      return;
    }
    this.ctx = canvas.getContext('2d');
    if (!this.ctx) {
      return;
    }

    this.reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    this.resizeCanvas();
    this.handleScroll();

    this.ngZone.runOutsideAngular(() => {
      window.addEventListener('mousemove', this.onMouseMoveBound, { passive: true });
      window.addEventListener('scroll', this.onScrollBound, { passive: true });
      document.addEventListener('visibilitychange', this.onVisibilityBound);

      if (typeof ResizeObserver !== 'undefined') {
        this.resizeObserver = new ResizeObserver(() => this.resizeCanvas());
        this.resizeObserver.observe(canvas);
      }

      if (typeof IntersectionObserver !== 'undefined') {
        this.observer = new IntersectionObserver(
          (entries) => {
            this.isVisible = entries[0]?.isIntersecting ?? true;
            if (this.isVisible && !this.reducedMotion && this.rafId === null) {
              this.startLoop();
            }
          },
          { threshold: 0.02 }
        );
        this.observer.observe(canvas);
      }

      if (this.reducedMotion) {
        this.renderFrame();
      } else {
        this.startLoop();
      }
    });
  }

  ngOnDestroy(): void {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.observer?.disconnect();
    this.resizeObserver?.disconnect();
    if (typeof window !== 'undefined') {
      window.removeEventListener('mousemove', this.onMouseMoveBound);
      window.removeEventListener('scroll', this.onScrollBound);
    }
    if (typeof document !== 'undefined') {
      document.removeEventListener('visibilitychange', this.onVisibilityBound);
    }
  }

  private initGeometry(): void {
    // Golden ratio icosahedron (12 vertices, 30 edges)
    const phi = (1 + Math.sqrt(5)) / 2;
    const rawIco: Vec3[] = [
      { x: -1, y: phi, z: 0 },
      { x: 1, y: phi, z: 0 },
      { x: -1, y: -phi, z: 0 },
      { x: 1, y: -phi, z: 0 },
      { x: 0, y: -1, z: phi },
      { x: 0, y: 1, z: phi },
      { x: 0, y: -1, z: -phi },
      { x: 0, y: 1, z: -phi },
      { x: phi, y: 0, z: -1 },
      { x: phi, y: 0, z: 1 },
      { x: -phi, y: 0, z: -1 },
      { x: -phi, y: 0, z: 1 }
    ];
    this.icoVertices = rawIco.map((v) => this.normalize(v));
    this.icoEdges = this.connectByDistance(this.icoVertices, 1.15);

    // Inner counter-rotating octahedron (6 vertices, 12 edges)
    this.octVertices = [
      { x: 0, y: 1, z: 0 },
      { x: 0, y: -1, z: 0 },
      { x: 1, y: 0, z: 0 },
      { x: -1, y: 0, z: 0 },
      { x: 0, y: 0, z: 1 },
      { x: 0, y: 0, z: -1 }
    ];
    this.octEdges = this.connectByDistance(this.octVertices, 1.5);

    // Ambient floating 3D network nodes
    this.driftNodes = Array.from({ length: 30 }, (_, i) => ({
      x: (Math.sin(i * 1.7) * 0.9 + (Math.random() - 0.5) * 0.8),
      y: (Math.cos(i * 2.3) * 0.65 + (Math.random() - 0.5) * 0.4),
      z: (Math.random() - 0.5) * 1.3,
      vx: (Math.random() - 0.5) * 0.0014,
      vy: (Math.random() - 0.5) * 0.0014,
      vz: (Math.random() - 0.5) * 0.0012,
      size: 1.8 + (i % 3) * 0.9
    }));
  }

  private normalize(v: Vec3): Vec3 {
    const len = Math.hypot(v.x, v.y, v.z) || 1;
    return { x: v.x / len, y: v.y / len, z: v.z / len };
  }

  private connectByDistance(verts: Vec3[], maxDist: number): [number, number][] {
    const edges: [number, number][] = [];
    for (let i = 0; i < verts.length; i++) {
      for (let j = i + 1; j < verts.length; j++) {
        const d = Math.hypot(
          verts[i].x - verts[j].x,
          verts[i].y - verts[j].y,
          verts[i].z - verts[j].z
        );
        if (d <= maxDist) {
          edges.push([i, j]);
        }
      }
    }
    return edges;
  }

  private resizeCanvas(): void {
    const canvas = this.canvasRef?.nativeElement;
    if (!canvas) {
      return;
    }
    const rect = canvas.getBoundingClientRect();
    this.width = Math.max(1, Math.floor(rect.width));
    this.height = Math.max(1, Math.floor(rect.height));
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = this.width * this.dpr;
    canvas.height = this.height * this.dpr;
  }

  private handleMouseMove(e: MouseEvent): void {
    if (!this.width || !this.height) {
      return;
    }
    this.targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    this.targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  }

  private handleScroll(): void {
    const y = window.scrollY || 0;
    this.scrollProgress = Math.min(1.2, y / Math.max(500, window.innerHeight));
  }

  private handleVisibilityChange(): void {
    if (document.hidden && this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    } else if (!document.hidden && this.isVisible && !this.reducedMotion && this.rafId === null) {
      this.startLoop();
    }
  }

  private startLoop(): void {
    const tick = () => {
      if (!this.isVisible || document.hidden) {
        this.rafId = null;
        return;
      }

      // Smooth lerp toward mouse and apply continuous slow rotation
      this.currentMouseX += (this.targetMouseX - this.currentMouseX) * 0.06;
      this.currentMouseY += (this.targetMouseY - this.currentMouseY) * 0.06;
      this.angleY += 0.0032;
      this.angleX += 0.0011;
      this.innerAngleY -= 0.0045;

      this.stepDriftNodes();
      this.renderFrame();
      this.rafId = requestAnimationFrame(tick);
    };

    this.rafId = requestAnimationFrame(tick);
  }

  private stepDriftNodes(): void {
    for (const n of this.driftNodes) {
      n.x += n.vx;
      n.y += n.vy;
      n.z += n.vz;
      if (n.x > 1.15 || n.x < -1.15) n.vx *= -1;
      if (n.y > 0.85 || n.y < -0.85) n.vy *= -1;
      if (n.z > 0.75 || n.z < -0.75) n.vz *= -1;
    }
  }

  private rotate3d(v: Vec3, ax: number, ay: number): Vec3 {
    const cosY = Math.cos(ay);
    const sinY = Math.sin(ay);
    const x1 = v.x * cosY - v.z * sinY;
    const z1 = v.x * sinY + v.z * cosY;

    const cosX = Math.cos(ax);
    const sinX = Math.sin(ax);
    const y2 = v.y * cosX - z1 * sinX;
    const z2 = v.y * sinX + z1 * cosX;

    return { x: x1, y: y2, z: z2 };
  }

  private renderFrame(): void {
    const ctx = this.ctx;
    if (!ctx || !this.width || !this.height) {
      return;
    }

    ctx.save();
    ctx.scale(this.dpr, this.dpr);
    ctx.clearRect(0, 0, this.width, this.height);

    const isDark = this.themeService.isDark;
    const edgeRgb = isDark ? '153, 188, 133' : '74, 111, 61';
    const coreRgb = isDark ? '182, 216, 164' : '45, 74, 41';
    const haloRgb = isDark ? '143, 185, 122' : '153, 188, 133';

    // 1. Ambient 3D microservice node constellation across full hero width
    const fieldCenterX = this.width * 0.5;
    const fieldCenterY = this.height * 0.5;
    const fieldRx = this.currentMouseY * 0.22 + this.scrollProgress * 0.35;
    const fieldRy = this.currentMouseX * 0.28 + this.scrollProgress * 0.5;

    const projectedDrift = this.driftNodes.map((n) => {
      const r = this.rotate3d(n, fieldRx, fieldRy);
      const scale = 2.6 / (2.6 + r.z);
      return {
        sx: fieldCenterX + r.x * (this.width * 0.44) * scale,
        sy: fieldCenterY + r.y * (this.height * 0.44) * scale,
        z: r.z,
        scale,
        size: n.size
      };
    });

    const maxLinkDist = Math.min(this.width, 1200) * 0.16;
    ctx.lineWidth = 1;
    for (let i = 0; i < projectedDrift.length; i++) {
      const a = projectedDrift[i];
      for (let j = i + 1; j < projectedDrift.length; j++) {
        const b = projectedDrift[j];
        const dist = Math.hypot(a.sx - b.sx, a.sy - b.sy);
        if (dist < maxLinkDist) {
          const alpha = (1 - dist / maxLinkDist) * (isDark ? 0.26 : 0.2);
          ctx.strokeStyle = `rgba(${edgeRgb}, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(a.sx, a.sy);
          ctx.lineTo(b.sx, b.sy);
          ctx.stroke();
        }
      }

      const nodeAlpha = Math.max(0.18, Math.min(0.65, 0.48 - a.z * 0.25));
      ctx.fillStyle = `rgba(${haloRgb}, ${nodeAlpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(a.sx, a.sy, a.size * a.scale, 0, Math.PI * 2);
      ctx.fill();
    }

    // 2. Centerpiece 3D Wireframe Icosahedron + Inner Octahedron
    // Sits cleanly behind the right hero orbital stage on desktop, subtly centered on mobile
    const isDesktop = this.width >= 992;
    const polyCx = isDesktop ? this.width * 0.74 : this.width * 0.5;
    const polyCy = (isDesktop ? this.height * 0.5 : this.height * 0.72) + this.scrollProgress * 46;
    const radius = Math.min(this.width, this.height) * (isDesktop ? 0.37 : 0.28) * (1 + this.scrollProgress * 0.14);

    const rotX = this.angleX + this.currentMouseY * 0.45 + this.scrollProgress * 1.4;
    const rotY = this.angleY + this.currentMouseX * 0.65 + this.scrollProgress * 1.8;

    const projIco = this.icoVertices.map((v) => {
      const r = this.rotate3d(v, rotX, rotY);
      const p = 3.2 / (3.2 - r.z);
      return {
        sx: polyCx + r.x * radius * p,
        sy: polyCy + r.y * radius * p,
        z: r.z,
        p
      };
    });

    // Draw outer icosahedron wireframe edges with depth-based alpha
    ctx.lineWidth = 1.35;
    for (const [i, j] of this.icoEdges) {
      const a = projIco[i];
      const b = projIco[j];
      const avgZ = (a.z + b.z) * 0.5;
      const alpha = Math.max(0.12, Math.min(0.55, 0.32 + avgZ * 0.2));
      ctx.strokeStyle = `rgba(${edgeRgb}, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.moveTo(a.sx, a.sy);
      ctx.lineTo(b.sx, b.sy);
      ctx.stroke();
    }

    // Draw icosahedron vertices
    for (const v of projIco) {
      const alpha = Math.max(0.22, Math.min(0.85, 0.5 + v.z * 0.3));
      ctx.fillStyle = `rgba(${coreRgb}, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(v.sx, v.sy, 2.7 * v.p, 0, Math.PI * 2);
      ctx.fill();
    }

    // Inner counter-rotating octahedron
    const innerRadius = radius * 0.52;
    const projOct = this.octVertices.map((v) => {
      const r = this.rotate3d(v, -rotX * 0.9, this.innerAngleY + this.currentMouseX * 0.5 - this.scrollProgress);
      const p = 3.2 / (3.2 - r.z);
      return {
        sx: polyCx + r.x * innerRadius * p,
        sy: polyCy + r.y * innerRadius * p,
        z: r.z
      };
    });

    ctx.lineWidth = 1.1;
    for (const [i, j] of this.octEdges) {
      const a = projOct[i];
      const b = projOct[j];
      const alpha = Math.max(0.12, Math.min(0.45, 0.26 + ((a.z + b.z) * 0.5) * 0.16));
      ctx.strokeStyle = `rgba(${haloRgb}, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.moveTo(a.sx, a.sy);
      ctx.lineTo(b.sx, b.sy);
      ctx.stroke();
    }

    ctx.restore();
  }
}
