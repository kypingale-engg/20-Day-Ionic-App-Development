
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { StorageService } from './storage.service';

export interface Task {
  id: number;
  title: string;
  description?: string;
  completed: boolean;

  // Field visit information
  visitNotes?: string;
  latitude?: number;
  longitude?: number;
  locationAccuracy?: number;
  photoDataUrl?: string;
  visitUpdatedAt?: string;
}

const DEFAULT_TASKS: Task[] = [
  {
    id: 1,
    title: 'Inspect solar panel unit',
    description: 'Check panel condition and record inspection findings.',
    completed: false,
  },
  {
    id: 2,
    title: 'Verify equipment safety',
    description: 'Review safety condition and report any issues.',
    completed: false,
  },
  {
    id: 3,
    title: 'Submit field visit report',
    description: 'Complete the visit checklist and submit evidence.',
    completed: false,
  },
];

@Injectable({
  providedIn: 'root',
})
export class AppState {
  private readonly tasksSubject = new BehaviorSubject<Task[]>([]);
  private readonly userSubject = new BehaviorSubject<string>('Krushnai');

  readonly tasks$ = this.tasksSubject.asObservable();
  readonly user$ = this.userSubject.asObservable();

  private loaded = false;
  private loadingPromise?: Promise<void>;

  constructor(private storageService: StorageService) {}

  get hasLoadedCache(): boolean {
    return this.loaded;
  }

  getTasks(): Task[] {
    return this.tasksSubject.value;
  }

  getTask(id: number): Task | undefined {
    return this.tasksSubject.value.find((task) => task.id === id);
  }

  async loadTasks(): Promise<void> {
    if (this.loaded) {
      return;
    }

    if (!this.loadingPromise) {
      this.loadingPromise = this.loadSavedTasks();
    }

    await this.loadingPromise;
  }

  private async loadSavedTasks(): Promise<void> {
    try {
      const savedTasks = await this.storageService.getTasks<Task>();
      const tasks = savedTasks ?? DEFAULT_TASKS;

      this.tasksSubject.next(tasks);

      if (savedTasks === null) {
        await this.storageService.saveTasks(tasks);
      }
    } catch (error) {
      console.error('Unable to load tasks:', error);
      this.tasksSubject.next(DEFAULT_TASKS);
    } finally {
      this.loaded = true;
    }
  }

  async addTask(title: string, description = ''): Promise<void> {
    await this.loadTasks();

    const newTask: Task = {
      id: Date.now(),
      title: title.trim(),
      description: description.trim(),
      completed: false,
    };

    const updatedTasks = [...this.tasksSubject.value, newTask];

    await this.storageService.saveTasks(updatedTasks);
    this.tasksSubject.next(updatedTasks);
  }

  async toggleTask(id: number): Promise<void> {
    await this.loadTasks();

    const updatedTasks = this.tasksSubject.value.map((task) =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task,
    );

    await this.storageService.saveTasks(updatedTasks);
    this.tasksSubject.next(updatedTasks);
  }

  async updateVisitDetails(
    id: number,
    details: Partial<
      Pick<
        Task,
        | 'visitNotes'
        | 'latitude'
        | 'longitude'
        | 'locationAccuracy'
        | 'photoDataUrl'
        | 'visitUpdatedAt'
      >
    >,
  ): Promise<void> {
    await this.loadTasks();

    const existingTask = this.getTask(id);

    if (!existingTask) {
      throw new Error('Task not found.');
    }

    const updatedTasks = this.tasksSubject.value.map((task) =>
      task.id === id
        ? { ...task, ...details }
        : task,
    );

    await this.storageService.saveTasks(updatedTasks);
    this.tasksSubject.next(updatedTasks);
  }

  updateUser(name: string): void {
    this.userSubject.next(name);
  }

  async clearTasks(): Promise<void> {
    await this.loadTasks();
    await this.storageService.saveTasks([]);
    this.tasksSubject.next([]);
  }
}
