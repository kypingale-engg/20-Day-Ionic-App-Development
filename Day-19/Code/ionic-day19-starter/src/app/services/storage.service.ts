
import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

@Injectable({
  providedIn: 'root',
})
export class StorageService {
  private readonly THEME_KEY = 'app-theme';
  private readonly SESSION_KEY = 'demo-session-active';
  private readonly CACHE_KEY = 'cached-user-data';
  private readonly TASKS_KEY = 'field-ops-tasks';

  async saveTheme(theme: string): Promise<void> {
    await Preferences.set({
      key: this.THEME_KEY,
      value: theme,
    });
  }

  async getTheme(): Promise<string> {
    const result = await Preferences.get({
      key: this.THEME_KEY,
    });

    return result.value || 'light';
  }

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

  async isSessionActive(): Promise<boolean> {
    const result = await Preferences.get({
      key: this.SESSION_KEY,
    });

    return result.value === 'true';
  }

  async clearSessionData(): Promise<void> {
    await Promise.all([
      Preferences.remove({ key: this.SESSION_KEY }),
      Preferences.remove({ key: this.CACHE_KEY }),
    ]);
  }

  // Save field-operation tasks for offline access.
  async saveTasks<T>(tasks: T[]): Promise<void> {
    await Preferences.set({
      key: this.TASKS_KEY,
      value: JSON.stringify(tasks),
    });
  }

  // Retrieve previously saved field-operation tasks.
  async getTasks<T>(): Promise<T[] | null> {
    const result = await Preferences.get({
      key: this.TASKS_KEY,
    });

    if (!result.value) {
      return null;
    }

    try {
      const parsed: unknown = JSON.parse(result.value);

      if (Array.isArray(parsed)) {
        return parsed as T[];
      }

      return null;
    } catch (error) {
      console.error('Unable to parse saved tasks:', error);
      return null;
    }
  }
}
