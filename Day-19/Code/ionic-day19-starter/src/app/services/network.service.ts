
import { Injectable, NgZone, OnDestroy } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Network } from '@capacitor/network';
import type { PluginListenerHandle } from '@capacitor/core';

@Injectable({
  providedIn: 'root',
})
export class NetworkService implements OnDestroy {
  private readonly onlineSubject = new BehaviorSubject<boolean>(
    typeof navigator !== 'undefined' ? navigator.onLine : true,
  );

  readonly online$ = this.onlineSubject.asObservable();

  private networkListener?: PluginListenerHandle;

  constructor(private ngZone: NgZone) {
    void this.initializeNetwork();
    this.listenToBrowserNetwork();
  }

  private async initializeNetwork(): Promise<void> {
    try {
      const status = await Network.getStatus();

      this.ngZone.run(() => {
        this.onlineSubject.next(status.connected);
      });

      this.networkListener = await Network.addListener(
        'networkStatusChange',
        (status) => {
          this.ngZone.run(() => {
            this.onlineSubject.next(status.connected);
          });
        },
      );
    } catch (error) {
      console.error('Native network detection unavailable:', error);
    }
  }

  private listenToBrowserNetwork(): void {
    if (typeof window === 'undefined') {
      return;
    }

    window.addEventListener('online', this.handleOnline);
    window.addEventListener('offline', this.handleOffline);
  }

  private readonly handleOnline = (): void => {
    this.ngZone.run(() => this.onlineSubject.next(true));
  };

  private readonly handleOffline = (): void => {
    this.ngZone.run(() => this.onlineSubject.next(false));
  };

  async ngOnDestroy(): Promise<void> {
    if (typeof window !== 'undefined') {
      window.removeEventListener('online', this.handleOnline);
      window.removeEventListener('offline', this.handleOffline);
    }

    await this.networkListener?.remove();
  }
}
