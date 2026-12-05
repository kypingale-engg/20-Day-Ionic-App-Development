
import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';

import {
  IonContent,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButton,
  IonIcon,
  IonCard,
  IonCardContent,
  IonCheckbox,
  IonSpinner,
  IonText,
} from '@ionic/angular';

import { AppState, Task } from '../services/app-state';
import { NetworkService } from '../services/network.service';

@Component({
  selector: 'app-tasks',
  templateUrl: './tasks.page.html',
  styleUrls: ['./tasks.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonContent,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButton,
    IonIcon,
    IonCard,
    IonCardContent,
    IonCheckbox,
    IonSpinner,
    IonText,
  ],
})
export class TasksPage implements OnInit, OnDestroy {
  tasks: Task[] = [];
  isOnline = true;
  isLoading = true;
  errorMessage = '';

  private tasksSubscription?: Subscription;
  private networkSubscription?: Subscription;

  constructor(
    private router: Router,
    public appState: AppState,
    private changeDetector: ChangeDetectorRef,
    private networkService: NetworkService,
  ) {}

  async ngOnInit(): Promise<void> {
    this.tasksSubscription = this.appState.tasks$.subscribe((tasks) => {
      this.tasks = tasks;
    });

    this.networkSubscription = this.networkService.online$.subscribe(
      (online) => {
        this.isOnline = online;
      },
    );

    console.log('[Tasks] Starting task initialization');

try {
  await this.appState.loadTasks();
  console.log('[Tasks] Task initialization completed');
} catch (error) {
  console.error('[Tasks] Initialization failed:', error);
  this.errorMessage = 'Unable to load saved tasks. Please try again.';
} finally {
  console.log('[Tasks] Loading finished');
  this.isLoading = false;
  this.changeDetector.detectChanges();
}
  }

  ngOnDestroy(): void {
    this.tasksSubscription?.unsubscribe();
    this.networkSubscription?.unsubscribe();
  }

  get completedCount(): number {
    return this.tasks.filter((task) => task.completed).length;
  }

  openTask(task: Task): void {
    this.router.navigate(['/task-detail', task.id]);
  }

  async toggleTask(id: number): Promise<void> {
    this.errorMessage = '';

    try {
      await this.appState.toggleTask(id);
    } catch (error) {
      console.error('Unable to update task:', error);
      this.errorMessage = 'Could not save the task update. Please try again.';
    }
  }

  addTask(): void {
    this.router.navigate(['/add-task']);
  }

  logout(): void {
    this.router.navigate(['/login']);
  }
}
