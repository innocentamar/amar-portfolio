import { Component, HostListener, NgZone, OnInit } from '@angular/core';
import { VisitorService } from './services/visitor.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'Amar Sharma — Full Stack .NET & Angular Engineer';
  showScrollTop = false;
  scrollProgress = 0;

  constructor(private visitorService: VisitorService, private ngZone: NgZone) {}

  ngOnInit(): void {
    this.visitorService.initLiveCounter();
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    const scrollTop = window.scrollY || 0;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    this.showScrollTop = scrollTop > 360;
    this.scrollProgress = docHeight > 0 ? Math.min(100, Math.round((scrollTop / docHeight) * 100)) : 0;
  }

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
