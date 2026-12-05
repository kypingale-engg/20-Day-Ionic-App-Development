
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Capacitor } from '@capacitor/core';

import {
  IonContent,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButton,
  IonCard,
  IonCardContent,
  IonText,
  IonTextarea,
  IonImg,
  IonSpinner,
} from '@ionic/angular';

import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { Geolocation } from '@capacitor/geolocation';

import { AppState, Task } from '../services/app-state';

@Component({
  selector: 'app-task-detail',
  templateUrl: './task-detail.page.html',
  styleUrls: ['./task-detail.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButton,
    IonCard,
    IonCardContent,
    IonText,
    IonTextarea,
    IonImg,
    IonSpinner,
  ],
})
export class TaskDetailPage implements OnInit {
  task?: Task;

  isLoading = true;
  isSaving = false;
  isGettingLocation = false;
  isCapturingPhoto = false;

  visitNotes = '';
  latitude: number | null = null;
  longitude: number | null = null;
  locationAccuracy: number | null = null;
  photoDataUrl: string | null = null;

  errorMessage = '';
  successMessage = '';
  locationMessage = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private appState: AppState,
    private changeDetector: ChangeDetectorRef,
  ) {}

  async ngOnInit(): Promise<void> {
    console.log('[TaskDetail] Starting initialization');

    try {
      await this.appState.loadTasks();

      const taskId = Number(this.route.snapshot.paramMap.get('id'));

      if (!Number.isSafeInteger(taskId) || taskId <= 0) {
        this.errorMessage = 'Invalid task ID.';
        return;
      }

      this.task = this.appState.getTask(taskId);

      if (!this.task) {
        this.errorMessage = 'Task not found.';
        return;
      }

      this.visitNotes = this.task.visitNotes ?? '';
      this.latitude = this.task.latitude ?? null;
      this.longitude = this.task.longitude ?? null;
      this.locationAccuracy = this.task.locationAccuracy ?? null;
      this.photoDataUrl = this.task.photoDataUrl ?? null;

      console.log('[TaskDetail] Task loaded:', this.task.title);
    } catch (error) {
      console.error('[TaskDetail] Unable to load task details:', error);
      this.errorMessage = 'Unable to load task details.';
    } finally {
      console.log('[TaskDetail] Loading finished');
      this.isLoading = false;
      this.changeDetector.detectChanges();
    }
  }

  async captureLocation(): Promise<void> {
    if (this.isGettingLocation) {
      return;
    }

    this.errorMessage = '';
    this.locationMessage = '';
    this.isGettingLocation = true;

    try {
      if (Capacitor.isNativePlatform()) {
        let permission = await Geolocation.checkPermissions();

        if (
          permission.location !== 'granted' &&
          permission.coarseLocation !== 'granted'
        ) {
          permission = await Geolocation.requestPermissions();
        }

        if (
          permission.location !== 'granted' &&
          permission.coarseLocation !== 'granted'
        ) {
          throw new Error('Location permission was not granted.');
        }
      }

      const position = await Geolocation.getCurrentPosition({
        enableHighAccuracy: false,
        timeout: 15000,
        maximumAge: 60000,
      });

      this.latitude = position.coords.latitude;
      this.longitude = position.coords.longitude;
      this.locationAccuracy = position.coords.accuracy;

      this.locationMessage = 'Location captured successfully.';
    } catch (error) {
      console.error('Location capture failed:', error);

      this.errorMessage =
        error instanceof Error
          ? error.message
          : 'Unable to capture location. Check your device settings and try again.';
    } finally {
      this.isGettingLocation = false;
      this.changeDetector.detectChanges();
    }
  }

  async capturePhoto(): Promise<void> {
    if (this.isCapturingPhoto) {
      return;
    }

    this.errorMessage = '';
    this.isCapturingPhoto = true;

    try {
      const photo = await Camera.getPhoto({
        quality: 60,
        width: 1280,
        height: 1280,
        allowEditing: false,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Prompt,
      });

      if (!photo.dataUrl) {
        throw new Error('No photo data was returned.');
      }

      this.photoDataUrl = photo.dataUrl;
      this.successMessage = 'Photo evidence captured successfully.';
    } catch (error) {
      console.error('Photo capture failed:', error);

      this.errorMessage =
        error instanceof Error
          ? error.message
          : 'Unable to capture photo. Please try again.';
    } finally {
      this.isCapturingPhoto = false;
      this.changeDetector.detectChanges();
    }
  }

  async saveVisitReport(): Promise<void> {
    if (!this.task || this.isSaving) {
      return;
    }

    this.errorMessage = '';
    this.successMessage = '';
    this.isSaving = true;

    try {
      const details: Partial<
        Pick<
          Task,
          | 'visitNotes'
          | 'latitude'
          | 'longitude'
          | 'locationAccuracy'
          | 'photoDataUrl'
          | 'visitUpdatedAt'
        >
      > = {
        visitNotes: this.visitNotes.trim(),
        visitUpdatedAt: new Date().toISOString(),
      };

      if (this.latitude !== null && this.longitude !== null) {
        details.latitude = this.latitude;
        details.longitude = this.longitude;
        details.locationAccuracy = this.locationAccuracy ?? undefined;
      }

      if (this.photoDataUrl) {
        details.photoDataUrl = this.photoDataUrl;
      }

      await this.appState.updateVisitDetails(this.task.id, details);

      this.task = this.appState.getTask(this.task.id);
      this.successMessage = 'Field visit report saved on this device.';
    } catch (error) {
      console.error('Unable to save visit report:', error);
      this.errorMessage = 'Unable to save the report. Please try again.';
    } finally {
      this.isSaving = false;
      this.changeDetector.detectChanges();
    }
  }

  goBack(): void {
    this.router.navigate(['/tasks']);
  }
}
