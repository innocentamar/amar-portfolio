import { Component } from '@angular/core';
import { LangCode } from 'src/app/data/translations';
import { TelemetryService } from 'src/app/services/telemetry.service';
import { ThemeService } from 'src/app/services/theme.service';
import { TranslationService } from 'src/app/services/translation.service';

@Component({
  selector: 'app-nav',
  templateUrl: './nav.component.html',
  styleUrls: ['./nav.component.css']
})
export class NavComponent {
  languages: { code: LangCode; label: string }[] = [
    { code: 'en', label: 'EN' },
    { code: 'de', label: 'DE' },
    { code: 'hi', label: 'HI' }
  ];

  constructor(
    public i18n: TranslationService,
    public themeService: ThemeService,
    public telemetryService: TelemetryService
  ) {}

  switchLang(code: LangCode): void {
    this.i18n.setLanguage(code);
  }

  toggleTheme(): void {
    this.themeService.toggleTheme();
  }

  openTelemetry(): void {
    this.telemetryService.open();
  }
}
