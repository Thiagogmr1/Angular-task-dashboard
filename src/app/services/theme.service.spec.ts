import { TestBed } from '@angular/core/testing';
import { ThemeService } from './theme.service';

describe('ThemeService', () => {
  let service: ThemeService;

  beforeEach(() => {
    localStorage.clear();
    document.body.classList.remove('dark-theme');
    TestBed.configureTestingModule({});
    service = TestBed.inject(ThemeService);
  });

  it('should initialize in light mode by default and toggle to dark mode', () => {
    service.initTheme();
    expect(service.theme()).toBe('light');
    expect(service.isDarkMode()).toBe(false);
    expect(document.body.classList.contains('dark-theme')).toBe(false);

    service.toggleTheme();
    expect(service.theme()).toBe('dark');
    expect(service.isDarkMode()).toBe(true);
    expect(document.body.classList.contains('dark-theme')).toBe(true);
    expect(localStorage.getItem('theme')).toBe('dark');
  });

  it('should restore saved dark theme on init', () => {
    localStorage.setItem('theme', 'dark');
    service.initTheme();

    expect(service.isDarkMode()).toBe(true);
    expect(document.body.classList.contains('dark-theme')).toBe(true);
  });
});
