import { computed, Injectable, signal } from '@angular/core';

export type ThemeMode = 'light' | 'dark';

const STORAGE_KEY = 'theme';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly _theme = signal<ThemeMode>('light');

  readonly theme = this._theme.asReadonly();
  readonly isDarkMode = computed(() => this._theme() === 'dark');

  initTheme(): void {
    const saved = this.readSavedTheme();
    const initialTheme: ThemeMode = saved ?? this.getSystemTheme();
    this.applyTheme(initialTheme, saved !== null);
  }

  toggleTheme(): void {
    const next: ThemeMode = this._theme() === 'dark' ? 'light' : 'dark';
    this.applyTheme(next, true);
  }

  private applyTheme(theme: ThemeMode, persist: boolean): void {
    this._theme.set(theme);

    if (typeof document !== 'undefined') {
      document.body.classList.toggle('dark-theme', theme === 'dark');
    }

    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, theme);
      } catch {
        // Ignore storage write errors (e.g., private browsing quota)
      }
    }
  }

  private readSavedTheme(): ThemeMode | null {
    try {
      const value = localStorage.getItem(STORAGE_KEY);
      return value === 'dark' || value === 'light' ? value : null;
    } catch {
      return null;
    }
  }

  private getSystemTheme(): ThemeMode {
    if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'light';
  }
}
