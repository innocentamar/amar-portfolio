import { AfterViewInit, Component, ElementRef, NgZone, OnDestroy, ViewChild } from '@angular/core';

@Component({
  selector: 'app-custom-cursor',
  templateUrl: './custom-cursor.component.html',
  styleUrls: ['./custom-cursor.component.css']
})
export class CustomCursorComponent implements AfterViewInit, OnDestroy {
  @ViewChild('cursorDot') cursorDot!: ElementRef<HTMLDivElement>;
  @ViewChild('cursorRing') cursorRing!: ElementRef<HTMLDivElement>;

  isPointerDevice = false;

  private mouseX = -100;
  private mouseY = -100;
  private ringX = -100;
  private ringY = -100;
  private rafId?: number;
  private cleanupListeners: (() => void)[] = [];

  constructor(private ngZone: NgZone) {
    this.isPointerDevice =
      typeof window !== 'undefined' &&
      window.matchMedia('(pointer: fine)').matches;
  }

  ngAfterViewInit(): void {
    if (!this.isPointerDevice) {
      return;
    }

    document.body.classList.add('custom-cursor-active');

    this.ngZone.runOutsideAngular(() => {
      const dot = this.cursorDot?.nativeElement;
      const ring = this.cursorRing?.nativeElement;
      if (!dot || !ring) {
        return;
      }

      const onMove = (e: MouseEvent) => {
        this.mouseX = e.clientX;
        this.mouseY = e.clientY;
        dot.style.opacity = '1';
        ring.style.opacity = '1';
        dot.style.transform = `translate3d(${this.mouseX}px, ${this.mouseY}px, 0) translate(-50%, -50%)`;

        const target = e.target as HTMLElement | null;
        const interactive = target?.closest(
          'a, button, input, textarea, select, [role="button"], .project-card, .skill-bento-card, .visitor-counter-wrapper'
        );
        if (interactive) {
          ring.classList.add('is-hovering');
        } else {
          ring.classList.remove('is-hovering');
        }
      };

      const onDown = () => ring.classList.add('is-clicking');
      const onUp = () => ring.classList.remove('is-clicking');
      const onLeave = () => {
        dot.style.opacity = '0';
        ring.style.opacity = '0';
      };

      document.addEventListener('mousemove', onMove, { passive: true });
      document.addEventListener('mousedown', onDown, { passive: true });
      document.addEventListener('mouseup', onUp, { passive: true });
      document.addEventListener('mouseleave', onLeave, { passive: true });

      this.cleanupListeners.push(
        () => document.removeEventListener('mousemove', onMove),
        () => document.removeEventListener('mousedown', onDown),
        () => document.removeEventListener('mouseup', onUp),
        () => document.removeEventListener('mouseleave', onLeave)
      );

      const animateRing = () => {
        this.ringX += (this.mouseX - this.ringX) * 0.18;
        this.ringY += (this.mouseY - this.ringY) * 0.18;
        ring.style.transform = `translate3d(${this.ringX.toFixed(1)}px, ${this.ringY.toFixed(1)}px, 0) translate(-50%, -50%)`;
        this.rafId = requestAnimationFrame(animateRing);
      };
      this.rafId = requestAnimationFrame(animateRing);
    });
  }

  ngOnDestroy(): void {
    document.body.classList.remove('custom-cursor-active');
    this.cleanupListeners.forEach((fn) => fn());
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
    }
  }
}
