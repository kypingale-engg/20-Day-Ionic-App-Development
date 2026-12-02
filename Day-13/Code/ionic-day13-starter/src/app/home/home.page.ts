
import { Component, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Capacitor } from '@capacitor/core';
import { Geolocation } from '@capacitor/geolocation';

import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  IonCard,
  IonCardContent,
  IonInput,
  IonSpinner,
} from '@ionic/angular';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButton,
    IonCard,
    IonCardContent,
    IonInput,
    IonSpinner,
  ],
})
export class HomePage {
  constructor(private cdr: ChangeDetectorRef) {}

  isLoading = false;

  status = 'Not requested';
  message = 'Your location will only be accessed when you tap the button.';

  errorMessage = '';
  showFallback = false;

  latitude: number | null = null;
  longitude: number | null = null;
  accuracy: number | null = null;

  manualLocation = '';
  savedManualLocation = '';

  async checkLocation() {
    console.log('Location button clicked');

    this.isLoading = true;
    this.status = 'Requesting';
    this.message = 'Requesting your current location...';

    this.errorMessage = '';
    this.showFallback = false;

    this.latitude = null;
    this.longitude = null;
    this.accuracy = null;

    this.cdr.detectChanges();

    try {
      let position: {
        coords: {
          latitude: number;
          longitude: number;
          accuracy: number;
        };
      };

      if (Capacitor.isNativePlatform()) {
        console.log('Running on native platform');

        let permission = await Geolocation.checkPermissions();

        if (permission.location !== 'granted') {
          permission = await Geolocation.requestPermissions();
        }

        if (permission.location !== 'granted') {
          throw {
            code: 'PERMISSION_DENIED',
            message: 'Location permission was not granted.',
          };
        }

        position = await Geolocation.getCurrentPosition({
          enableHighAccuracy: false,
          timeout: 15000,
          maximumAge: 0,
        });
      } else {
        console.log('Running in browser');

        position = await new Promise<GeolocationPosition>(
          (resolve, reject) => {
            if (!navigator.geolocation) {
              reject(
                new Error('Geolocation is not supported by this browser.')
              );
              return;
            }

            navigator.geolocation.getCurrentPosition(
              resolve,
              reject,
              {
                enableHighAccuracy: false,
                timeout: 15000,
                maximumAge: 0,
              }
            );
          }
        );
      }

      console.log('Location received:', position.coords);

      this.latitude = position.coords.latitude;
      this.longitude = position.coords.longitude;
      this.accuracy = position.coords.accuracy;

      this.status = 'Granted';
      this.message = 'Your location was retrieved successfully.';

      this.cdr.detectChanges();

    } catch (error: unknown) {
      console.error('LOCATION ERROR:', error);

      const geoError = error as {
        code?: number | string;
        message?: string;
      };

      this.status = 'Error';

      if (
        geoError.code === 1 ||
        geoError.code === 'PERMISSION_DENIED' ||
        geoError.code === 'OS-PLUG-GLOC-0003'
      ) {
        this.status = 'Denied';
        this.errorMessage =
          'Location permission was denied. Check your browser or device settings.';

      } else if (geoError.code === 2) {
        this.status = 'Unavailable';
        this.errorMessage =
          'Your location is unavailable. Check your device location services.';

      } else if (geoError.code === 3) {
        this.status = 'Timeout';
        this.errorMessage =
          'The location request timed out. Please try again.';

      } else {
        this.errorMessage =
          geoError.message || 'Unable to retrieve your location.';
      }

      this.message = 'We could not retrieve your location.';
      this.showFallback = true;

      this.cdr.detectChanges();

    } finally {
      this.isLoading = false;
      this.cdr.detectChanges();

      console.log('Location request finished');
    }
  }

  saveManualLocation() {
    const location = this.manualLocation.trim();

    if (location.length > 0) {
      this.savedManualLocation = location;
    }
  }
}
