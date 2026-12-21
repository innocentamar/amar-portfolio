import { TestBed } from '@angular/core/testing';
import { ThemeService } from './theme.service';

describe('ThemeService', () => {
  beforeEach(() => {
    localStorage.removeItem('amar_portfolio_theme');
    document.documentElement.removeAttribute('data-theme');
    TestBed.configureTestingModule({});
  });

  afterEach(() => {
    localStorage.removeItem('amar_portfolio_theme');
    document.documentElement.removeAttribute('data-theme');
  });

  it('should default to light sage theme', () => {
    const service = TestBed.inject(ThemeService);
    expect(service.theme).toBe('light');
    expect(service.isDark).toBeFalse();
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
  });

  it('should toggle to dark sage and persist in localStorage', () => {
    const service = TestBed.inject(ThemeService);
    service.toggleTheme();
    expect(service.theme).toBe('dark');
    expect(service.isDark).toBeTrue();
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    expect(localStorage.getItem('amar_portfolio_theme')).toBe('dark');
  });

  it('should restore saved dark theme on initialization', () => {
    localStorage.setItem('amar_portfolio_theme', 'dark');
    const service = TestBed.inject(ThemeService);
    expect(service.theme).toBe('dark');
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
  });
});
