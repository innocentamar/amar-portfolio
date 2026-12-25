import {
  Directive,
  ElementRef,
  Injectable,
  Input,
  NgZone,
  OnDestroy,
  OnInit,
  Renderer2
} from '@angular/core';

interface RegisteredScrollTarget {
  el: HTMLElement;
  renderer: Renderer2;
  maxTilt: number;
  index: number;
}

/**
 * Coordinates a single rAF scroll/resize loop outside Angular's NgZone
 * to batch-read layout rects and batch-write GPU 3D perspective transforms.
 */
@Injectable({
  providedIn: 'root'
})
export class Scroll3dCoordinatorService implements OnDestroy {
  private targets = new Set<RegisteredScrollTarget>();
  private listenersAttached = false;
  private rafPending = false;
  private reducedMotion = false;

  private readonly onScrollOrResize = () => this.scheduleUpdate();

  constructor(private ngZone: NgZone) {
    this.reducedMotion =
      typeof window !== 'undefined' &&
      Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
  }

  register(target: RegisteredScrollTarget): void {
    this.targets.add(target);
    this.attachListenersIfNeeded();
    this.scheduleUpdate();
  }

  unregister(target: RegisteredScrollTarget): void {
    this.targets.delete(target);
    if (this.targets.size === 0) {
      this.detachListeners();
    }
  }

  scheduleUpdate(): void {
    if (this.rafPending || typeof requestAnimationFrame === 'undefined') {
      return;
    }
    this.rafPending = true;
    this.ngZone.runOutsideAngular(() => {
      requestAnimationFrame(() => {
        this.rafPending = false;
        this.updateAll();
      });
    });
  }

  updateAll(): void {
    if (typeof window === 'undefined' || this.targets.size === 0) {
      return;
    }

    if (this.reducedMotion) {
      for (const item of this.targets) {
        item.renderer.setStyle(item.el, 'transform', 'none');
        item.renderer.setStyle(item.el, 'opacity', '1');
      }
      return;
    }

    const vh = window.innerHeight || 800;
    const vw = window.innerWidth || 1200;
    const isCompact = vw < 768;

    // 1. Batch-read layout geometry first to prevent layout thrashing
    const measurements: { item: RegisteredScrollTarget; rect: DOMRect }[] = [];
    for (const item of this.targets) {
      if (item.el.isConnected) {
        measurements.push({ item, rect: item.el.getBoundingClientRect() });
      }
    }

    // 2. Batch-write GPU transforms and opacity
    for (const { item, rect } of measurements) {
      // Leave far off-screen cards in a neutral ready state
      if (rect.bottom < -vh * 0.4 || rect.top > vh * 1.45) {
        continue;
      }

      const cardCenter = rect.top + Math.min(rect.height, vh) * 0.5;
      const rawRatio = (cardCenter - vh * 0.5) / (vh * 0.58);
      const stagger = rawRatio > 0.12 ? (item.index % 3) * 0.065 : 0;
      const offset = rawRatio + stagger;

      const effectiveTilt = isCompact ? Math.min(item.maxTilt, 8) : item.maxTilt;

      let rotateX = 0;
      let translateY = 0;
      let scale = 1;
      let opacity = 1;

      if (offset > 0.14) {
        const t = Math.min(1, Math.max(0, (offset - 0.14) / 0.92));
        const eased = 1 - Math.pow(1 - t, 1.5);
        rotateX = Number((eased * effectiveTilt).toFixed(2));
        translateY = Number((eased * 26).toFixed(1));
        scale = Number((1 - eased * 0.065).toFixed(4));
        opacity = Number((1 - eased * 0.5).toFixed(3));
      } else if (offset < -0.28) {
        const t = Math.min(1, Math.max(0, (-0.28 - offset) / 0.85));
        rotateX = Number((-t * (effectiveTilt * 0.55)).toFixed(2));
        scale = Number((1 - t * 0.04).toFixed(4));
        opacity = Number((1 - t * 0.34).toFixed(3));
      }

      item.renderer.setStyle(
        item.el,
        'transform',
        `perspective(1100px) translate3d(0, ${translateY}px, 0) rotateX(${rotateX}deg) scale(${scale})`
      );
      item.renderer.setStyle(item.el, 'opacity', String(opacity));
    }
  }

  ngOnDestroy(): void {
    this.detachListeners();
    this.targets.clear();
  }

  private attachListenersIfNeeded(): void {
    if (this.listenersAttached || typeof window === 'undefined') {
      return;
    }
    this.listenersAttached = true;
    this.ngZone.runOutsideAngular(() => {
      window.addEventListener('scroll', this.onScrollOrResize, { passive: true });
      window.addEventListener('resize', this.onScrollOrResize, { passive: true });
    });
  }

  private detachListeners(): void {
    if (!this.listenersAttached || typeof window === 'undefined') {
      return;
    }
    this.listenersAttached = false;
    window.removeEventListener('scroll', this.onScrollOrResize);
    window.removeEventListener('resize', this.onScrollOrResize);
  }
}

/**
 * Applies smooth continuous scroll-linked 3D perspective depth to cards as they
 * traverse the viewport without interfering with inner Tilt3dDirective hover transforms.
 */
@Directive({
  selector: '[appScroll3d]'
})
export class Scroll3dDirective implements OnInit, OnDestroy {
  @Input() scroll3dMaxTilt = 13;
  @Input() scroll3dIndex = 0;

  private target?: RegisteredScrollTarget;

  constructor(
    private el: ElementRef<HTMLElement>,
    private renderer: Renderer2,
    private coordinator: Scroll3dCoordinatorService
  ) {}

  ngOnInit(): void {
    const node = this.el.nativeElement;
    this.renderer.setStyle(node, 'transform-style', 'preserve-3d');
    this.renderer.setStyle(node, 'transform-origin', 'center center');
    this.renderer.setStyle(node, 'will-change', 'transform, opacity');

    this.target = {
      el: node,
      renderer: this.renderer,
      maxTilt: this.scroll3dMaxTilt,
      index: this.scroll3dIndex
    };
    this.coordinator.register(this.target);
  }

  ngOnDestroy(): void {
    if (this.target) {
      this.coordinator.unregister(this.target);
    }
  }
}
