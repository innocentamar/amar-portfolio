import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { LangCode, PortfolioTranslation, TRANSLATIONS } from '../data/translations';

@Injectable({
  providedIn: 'root'
})
export class TranslationService {
  private readonly storageKey = 'amar_portfolio_lang';
  private langSubject: BehaviorSubject<LangCode>;

  lang$;

  constructor() {
    const saved = (localStorage.getItem(this.storageKey) as LangCode | null) || 'en';
    const initial: LangCode = saved === 'de' || saved === 'hi' ? saved : 'en';
    this.langSubject = new BehaviorSubject<LangCode>(initial);
    this.lang$ = this.langSubject.asObservable();
    document.documentElement.lang = initial;
  }

  get currentLang(): LangCode {
    return this.langSubject.value;
  }

  get t(): PortfolioTranslation {
    return TRANSLATIONS[this.langSubject.value];
  }

  setLanguage(lang: LangCode): void {
    this.langSubject.next(lang);
    localStorage.setItem(this.storageKey, lang);
    document.documentElement.lang = lang;
  }
}
