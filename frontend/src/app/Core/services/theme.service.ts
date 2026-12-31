import { Injectable, effect, signal } from '@angular/core';

export type ThemeMode = 'light' | 'dark';

const STORAGE_KEY = 'safedrive_theme';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  readonly theme = signal<ThemeMode>(this.readInitialTheme());

  constructor() {
    effect(() => {
      const current = this.theme();
      if (typeof window === 'undefined') return;

      window.localStorage.setItem(STORAGE_KEY, current);
      const root = document.documentElement;
      root.setAttribute('data-theme', current);
      root.setAttribute('data-bs-theme', current);
      root.classList.toggle('dark-theme', current === 'dark');
    });
  }

  toggle(): void {
    this.theme.update((mode) => (mode === 'light' ? 'dark' : 'light'));
  }

  private readInitialTheme(): ThemeMode {
    if (typeof window === 'undefined') return 'light';

    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;

    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
}
