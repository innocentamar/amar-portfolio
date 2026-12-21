import { Injectable } from '@angular/core';

export type ThemeMode = 'light' | 'dark';

const THEME_STORAGE_KEY = 'amar_portfolio_theme';

/**
 * Manages the Light Organic Sage and Dark Forest Sage color themes
 * with persistent localStorage state on the root document element.
 */
@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private currentTheme: ThemeMode = 'light';

  constructor() {
    this.initTheme();
  }

  get theme(): ThemeMode {
    return this.currentTheme;
  }

  get isDark(): boolean {
    return this.currentTheme === 'dark';
  }

  toggleTheme(): void {
    this.setTheme(this.isDark ? 'light' : 'dark');
  }

  setTheme(mode: ThemeMode): void {
    this.currentTheme = mode;
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-theme', mode);
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, mode);
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
  }

  private initTheme(): void {
    let initial: ThemeMode = 'light';
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'dark' || saved === 'light') {
        initial = saved;
      }
    } catch {
      initial = 'light';
    }
    this.setTheme(initial);
  }
}
