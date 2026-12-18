import { Directive, ElementRef, HostListener, Input, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appTilt3d]'
})
export class Tilt3dDirective {
  @Input() tiltMax = 8;

  constructor(private el: ElementRef<HTMLElement>, private renderer: Renderer2) {
    this.renderer.setStyle(this.el.nativeElement, 'transform-style', 'preserve-3d');
    this.renderer.setStyle(this.el.nativeElement, 'transition', 'transform 0.25s ease-out');
  }

  @HostListener('mousemove', ['$event'])
  onMouseMove(event: MouseEvent): void {
    const rect = this.el.nativeElement.getBoundingClientRect();
    if (!rect.width || !rect.height) {
      return;
    }
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    const rotateY = (x * this.tiltMax * 2).toFixed(2);
    const rotateX = (-y * this.tiltMax * 2).toFixed(2);

    this.renderer.setStyle(
      this.el.nativeElement,
      'transform',
      `perspective(950px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(6px)`
    );
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    this.renderer.setStyle(
      this.el.nativeElement,
      'transform',
      'perspective(950px) rotateX(0deg) rotateY(0deg) translateZ(0)'
    );
  }
}
