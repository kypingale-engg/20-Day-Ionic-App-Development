
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { TitleCasePipe } from '@angular/common';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  IonCard,
  IonCardContent,
} from '@ionic/angular';

import { StorageService } from '../services/storage.service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButton,
    IonCard,
    IonCardContent,
    TitleCasePipe,
  ],
})
export class HomePage implements OnInit {
  theme = 'light';
  sessionActive = false;
  isLoading = true;
  message = 'Loading saved data...';

  constructor(
    private storageService: StorageService,
    private cdr: ChangeDetectorRef
  ) {}

  async ngOnInit() {
    await this.loadSavedData();
  }

  applyTheme() {
    document.documentElement.classList.toggle(
      'ion-palette-dark',
      this.theme === 'dark'
    );
  }

  async loadSavedData() {
    const startTime = performance.now();

    try {
      this.theme = await this.storageService.getTheme();
      this.sessionActive = await this.storageService.isSessionActive();

      this.applyTheme();
      this.message = 'Saved data loaded successfully.';
    } catch (error) {
      this.message = 'Unable to load saved data.';
      console.error(error);
    } finally {
      this.isLoading = false;

      const duration = performance.now() - startTime;

      console.log(
        `[Day 16] Initial storage load: ${duration.toFixed(2)} ms`
      );

      this.cdr.markForCheck();
    }
  }

  async saveTheme(selectedTheme: string) {
    try {
      await this.storageService.saveTheme(selectedTheme);

      this.theme = selectedTheme;
      this.applyTheme();
      this.message = `${selectedTheme} theme preference saved.`;
    } catch (error) {
      this.message = 'Unable to save theme preference.';
      console.error(error);
    } finally {
      this.cdr.markForCheck();
    }
  }

  async startSession() {
    try {
      await this.storageService.startDemoSession();

      this.sessionActive = true;
      this.message = 'Demo session started successfully.';
    } catch (error) {
      this.message = 'Unable to start demo session.';
      console.error(error);
    } finally {
      this.cdr.markForCheck();
    }
  }

  async logout() {
    const startTime = performance.now();

    try {
      await this.storageService.clearSessionData();

      this.sessionActive = false;
      this.message = 'Logout successful. Session data cleared.';
    } catch (error) {
      this.message = 'Unable to clear session data.';
      console.error(error);
    } finally {
      const duration = performance.now() - startTime;

      console.log(
        `[Day 16] Logout duration: ${duration.toFixed(2)} ms`
      );

      this.cdr.markForCheck();
    }
  }
}
