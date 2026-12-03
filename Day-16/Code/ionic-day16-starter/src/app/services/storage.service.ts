
import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

@Injectable({
  providedIn: 'root',
})
export class StorageService {
  private readonly THEME_KEY = 'app-theme';
  private readonly SESSION_KEY = 'demo-session-active';
  private readonly CACHE_KEY = 'cached-user-data';

  // Save a non-sensitive preference
  async saveTheme(theme: string): Promise<void> {
    await Preferences.set({
      key: this.THEME_KEY,
      value: theme,
    });
  }

  // Retrieve the saved preference
  async getTheme(): Promise<string> {
    const result = await Preferences.get({
      key: this.THEME_KEY,
    });

    return result.value || 'light';
  }

  // Create a demo session
  async startDemoSession(): Promise<void> {
    await Preferences.set({
      key: this.SESSION_KEY,
      value: 'true',
    });

    await Preferences.set({
      key: this.CACHE_KEY,
      value: 'Temporary demo user data',
    });
  }

  // Check whether the demo session exists
  async isSessionActive(): Promise<boolean> {
    const result = await Preferences.get({
      key: this.SESSION_KEY,
    });

    return result.value === 'true';
  }

  // Clear session-related data during logout
  async clearSessionData(): Promise<void> {
  await Promise.all([
    Preferences.remove({
      key: this.SESSION_KEY,
    }),
    Preferences.remove({
      key: this.CACHE_KEY,
    }),
  ]);
}
}
