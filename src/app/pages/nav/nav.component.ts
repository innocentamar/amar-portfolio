import { Component } from '@angular/core';
import { LangCode } from 'src/app/data/translations';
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

  constructor(public i18n: TranslationService) {}

  switchLang(code: LangCode): void {
    this.i18n.setLanguage(code);
  }
}
