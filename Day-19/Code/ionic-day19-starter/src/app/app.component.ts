import { Component } from '@angular/core';
import { IonApp, IonRouterOutlet } from '@ionic/angular';
import { addIcons } from 'ionicons';
 
import {
  addOutline,
  checkmarkDoneOutline,
  chevronForwardOutline,
  clipboardOutline,
  cloudDoneOutline,
  cloudOfflineOutline,
} from 'ionicons/icons';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [IonApp, IonRouterOutlet],
})
export class AppComponent {
  constructor() {
    addIcons({
      'add-outline': addOutline,
      'checkmark-done-outline': checkmarkDoneOutline,
      'clipboard-outline': clipboardOutline,
      'cloud-done-outline': cloudDoneOutline,
      'cloud-offline-outline': cloudOfflineOutline,
      'chevron-forward-outline': chevronForwardOutline
    });
  }
}