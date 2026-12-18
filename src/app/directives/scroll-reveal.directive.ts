import { Directive, ElementRef, Input, OnDestroy, OnInit, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appScrollReveal]'
})
export class ScrollRevealDirective implements OnInit, OnDestroy {
  @Input() revealDelay = 0;
  private observer?: IntersectionObserver;

  constructor(private el: ElementRef<HTMLElement>, private renderer: Renderer2) {}

  ngOnInit(): void {
    const node = this.el.nativeElement;

    // Keep elements crisp and flat by default if IntersectionObserver isn't triggered or already visible
    if (typeof IntersectionObserver === 'undefined') {
      return;
    }

    const rect = node.getBoundingClientRect();
    const alreadyInView = rect.top < window.innerHeight * 0.95;
    if (alreadyInView) {
      return;
    }

    this.renderer.addClass(node, 'reveal-pending');
    if (this.revealDelay > 0) {
      this.renderer.setStyle(node, 'transition-delay', `${Math.min(this.revealDelay, 180)}ms`);
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            this.renderer.removeClass(node, 'reveal-pending');
            this.renderer.addClass(node, 'reveal-entered');
            this.observer?.unobserve(node);
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -20px 0px' }
    );

    this.observer.observe(node);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
