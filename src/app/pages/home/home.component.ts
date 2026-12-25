import {
  AfterViewInit,
  Component,
  ElementRef,
  HostListener,
  NgZone,
  OnDestroy,
  OnInit,
  ViewChild
} from '@angular/core';
import { skip, Subscription } from 'rxjs';
import { GithubService, GitHubRepo } from 'src/app/services/github.service';
import { TelemetryService } from 'src/app/services/telemetry.service';
import { TranslationService } from 'src/app/services/translation.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('typedElement') typedElement!: ElementRef<HTMLElement>;

  apiOnline = 'checking';
  apiLatencyMs: number | null = null;
  experienceCount = 0;
  latencyCount = 0;
  uptimeCount = 0;
  apiCount = 0;

  repos: GitHubRepo[] = [];
  heroScrollTransform = 'translateY(0px) rotateX(0deg)';

  private langSub?: Subscription;
  private statsInterval?: ReturnType<typeof setInterval>;
  private typingTimer?: ReturnType<typeof setTimeout>;
  private typingDestroyed = false;

  constructor(
    private telemetryService: TelemetryService,
    private githubService: GithubService,
    private ngZone: NgZone,
    public i18n: TranslationService
  ) {}

  ngOnInit(): void {
    this.checkAPI();
    this.githubService.getRepos().subscribe((data) => {
      this.repos = data;
    });
  }

  ngAfterViewInit(): void {
    this.startSmoothTypewriter();
    this.langSub = this.i18n.lang$.pipe(skip(1)).subscribe(() => {
      this.startSmoothTypewriter();
    });
    this.animateCounters();
  }

  /**
   * Runs a lag-free typewriter loop outside Angular's NgZone using direct DOM textContent updates.
   */
  private startSmoothTypewriter(): void {
    if (this.typingTimer) {
      clearTimeout(this.typingTimer);
      this.typingTimer = undefined;
    }
    this.typingDestroyed = false;

    const el = this.typedElement?.nativeElement;
    if (!el) {
      return;
    }

    const strings = this.i18n.t.hero.roles;
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    this.ngZone.runOutsideAngular(() => {
      const tick = () => {
        if (this.typingDestroyed) {
          return;
        }
        const current = strings[roleIndex] || '';

        if (!isDeleting) {
          charIndex++;
          el.textContent = current.slice(0, charIndex);

          if (charIndex >= current.length) {
            isDeleting = true;
            this.typingTimer = setTimeout(tick, 1400);
            return;
          }
          this.typingTimer = setTimeout(tick, 52);
        } else {
          charIndex--;
          el.textContent = current.slice(0, charIndex);

          if (charIndex <= 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % strings.length;
            this.typingTimer = setTimeout(tick, 220);
            return;
          }
          this.typingTimer = setTimeout(tick, 28);
        }
      };

      el.textContent = '';
      this.typingTimer = setTimeout(tick, 120);
    });
  }

  private animateCounters(): void {
    const expTarget = 3.5;
    const latTarget = 75;
    const upTarget = 99.9;
    const apiTarget = 40;
    let step = 0;
    const totalSteps = 30;

    this.statsInterval = setInterval(() => {
      step++;
      const progress = Math.min(step / totalSteps, 1);
      this.experienceCount = Number((expTarget * progress).toFixed(1));
      this.latencyCount = Math.round(latTarget * progress);
      this.uptimeCount = Number((upTarget * progress).toFixed(1));
      this.apiCount = Math.round(apiTarget * progress);

      if (step >= totalSteps && this.statsInterval) {
        clearInterval(this.statsInterval);
      }
    }, 35);
  }

  @HostListener('window:scroll')
  onScroll(): void {
    const y = Math.min(window.scrollY || 0, 450);
    const shift = (y * 0.1).toFixed(1);
    const tilt = Math.min(y * 0.035, 14).toFixed(2);
    this.heroScrollTransform = `translateY(${shift}px) rotateX(${tilt}deg)`;
  }

  printSummary(): void {
    window.print();
  }

  checkAPI(): void {
    this.telemetryService.fetchHealthTelemetry().subscribe({
      next: (snapshot) => {
        this.apiOnline = snapshot.status === 'Online' ? 'true' : 'false';
        this.apiLatencyMs = snapshot.clientRttMs ?? null;
      },
      error: () => {
        this.apiOnline = 'false';
      }
    });
  }

  openTelemetryDrawer(): void {
    this.telemetryService.open();
  }

  ngOnDestroy(): void {
    this.typingDestroyed = true;
    if (this.typingTimer) {
      clearTimeout(this.typingTimer);
    }
    this.langSub?.unsubscribe();
    if (this.statsInterval) {
      clearInterval(this.statsInterval);
    }
  }
}
