
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HomePage } from './home.page';
import { StorageService } from '../services/storage.service';

describe('HomePage', () => {
  let component: HomePage;
  let fixture: ComponentFixture<HomePage>;

  const storageServiceMock = {
    getTheme: vi.fn(async () => 'light'),
    isSessionActive: vi.fn(async () => false),
    saveTheme: vi.fn(async (_theme: string) => undefined),
    startDemoSession: vi.fn(async () => undefined),
    clearSessionData: vi.fn(async () => undefined),
  };

  beforeEach(async () => {
    vi.clearAllMocks();

    storageServiceMock.getTheme.mockResolvedValue('light');
    storageServiceMock.isSessionActive.mockResolvedValue(false);
    storageServiceMock.saveTheme.mockResolvedValue(undefined);
    storageServiceMock.startDemoSession.mockResolvedValue(undefined);
    storageServiceMock.clearSessionData.mockResolvedValue(undefined);

    await TestBed.configureTestingModule({
      imports: [HomePage],
      providers: [
        {
          provide: StorageService,
          useValue: storageServiceMock,
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(HomePage);
    component = fixture.componentInstance;

    fixture.detectChanges();
    await fixture.whenStable();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should create the HomePage component', () => {
    expect(component).toBeTruthy();
  });

  it('should load the saved theme and session status', () => {
    expect(component.theme).toBe('light');
    expect(component.sessionActive).toBe(false);
    expect(component.isLoading).toBe(false);
    expect(component.message).toBe('Saved data loaded successfully.');
  });

  it('should save and apply the selected theme', async () => {
    await component.saveTheme('dark');

    expect(storageServiceMock.saveTheme).toHaveBeenCalledWith('dark');
    expect(component.theme).toBe('dark');
    expect(component.message).toBe('dark theme preference saved.');
  });

  it('should display an error when saving a theme fails', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    storageServiceMock.saveTheme.mockRejectedValue(
      new Error('Storage unavailable')
    );

    await component.saveTheme('dark');

    expect(component.message).toBe('Unable to save theme preference.');
    expect(component.theme).toBe('light');
  });

  it('should start a demo session successfully', async () => {
    await component.startSession();

    expect(storageServiceMock.startDemoSession).toHaveBeenCalled();
    expect(component.sessionActive).toBe(true);
    expect(component.message).toBe('Demo session started successfully.');
  });

  it('should display an error when starting a session fails', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    storageServiceMock.startDemoSession.mockRejectedValue(
      new Error('Storage unavailable')
    );

    await component.startSession();

    expect(component.sessionActive).toBe(false);
    expect(component.message).toBe('Unable to start demo session.');
  });

  it('should log out and clear session data successfully', async () => {
    component.sessionActive = true;

    await component.logout();

    expect(storageServiceMock.clearSessionData).toHaveBeenCalled();
    expect(component.sessionActive).toBe(false);
    expect(component.message).toBe(
      'Logout successful. Session data cleared.'
    );
  });

  it('should display an error when logout fails', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    component.sessionActive = true;

    storageServiceMock.clearSessionData.mockRejectedValue(
      new Error('Storage unavailable')
    );

    await component.logout();

    expect(component.sessionActive).toBe(true);
    expect(component.message).toBe('Unable to clear session data.');
  });
});
