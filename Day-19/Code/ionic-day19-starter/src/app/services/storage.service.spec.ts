import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Preferences } from '@capacitor/preferences';
import { StorageService } from './storage.service';

vi.mock('@capacitor/preferences', () => ({
  Preferences: {
    set: vi.fn(),
    get: vi.fn(),
    remove: vi.fn(),
  },
}));

describe('StorageService', () => {
  let service: StorageService;

  beforeEach(() => {
    vi.clearAllMocks();
    service = new StorageService();

    vi.mocked(Preferences.set).mockResolvedValue();
    vi.mocked(Preferences.get).mockResolvedValue({ value: null });
    vi.mocked(Preferences.remove).mockResolvedValue();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should save the selected theme', async () => {
    await service.saveTheme('dark');

    expect(Preferences.set).toHaveBeenCalledWith({
      key: 'app-theme',
      value: 'dark',
    });
  });

  it('should retrieve the saved theme', async () => {
    vi.mocked(Preferences.get).mockResolvedValue({ value: 'dark' });

    const theme = await service.getTheme();

    expect(theme).toBe('dark');
    expect(Preferences.get).toHaveBeenCalledWith({
      key: 'app-theme',
    });
  });

  it('should return light when no theme is saved', async () => {
    const theme = await service.getTheme();

    expect(theme).toBe('light');
  });

  it('should start a demo session and save temporary data', async () => {
    await service.startDemoSession();

    expect(Preferences.set).toHaveBeenNthCalledWith(1, {
      key: 'demo-session-active',
      value: 'true',
    });

    expect(Preferences.set).toHaveBeenNthCalledWith(2, {
      key: 'cached-user-data',
      value: 'Temporary demo user data',
    });
  });

  it('should return true when a session is active', async () => {
    vi.mocked(Preferences.get).mockResolvedValue({ value: 'true' });

    const result = await service.isSessionActive();

    expect(result).toBe(true);
  });

  it('should return false when no session is active', async () => {
    const result = await service.isSessionActive();

    expect(result).toBe(false);
  });

  it('should remove session and cached data during logout', async () => {
    await service.clearSessionData();

    expect(Preferences.remove).toHaveBeenCalledTimes(2);
    expect(Preferences.remove).toHaveBeenCalledWith({
      key: 'demo-session-active',
    });
    expect(Preferences.remove).toHaveBeenCalledWith({
      key: 'cached-user-data',
    });
  });

  it('should propagate storage errors when saving a theme', async () => {
    vi.mocked(Preferences.set).mockRejectedValue(
      new Error('Storage unavailable')
    );

    await expect(service.saveTheme('dark')).rejects.toThrow(
      'Storage unavailable'
    );
  });
});
