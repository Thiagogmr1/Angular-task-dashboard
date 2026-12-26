import { computed, Injectable, signal } from '@angular/core';
import { Task } from '../models/task.model';

const STORAGE_KEY = 'tasks';

const DEFAULT_TASKS: Task[] = [
  { id: 1, title: 'Estudar Angular', done: false },
  { id: 2, title: 'Criar dashboard', done: false },
  { id: 3, title: 'Subir projeto no GitHub', done: false },
];

@Injectable({ providedIn: 'root' })
export class TasksService {
  private readonly _tasks = signal<Task[]>(this.loadFromStorage());

  readonly tasks = this._tasks.asReadonly();
  readonly totalCount = computed(() => this._tasks().length);
  readonly completedCount = computed(() => this._tasks().filter((t) => t.done).length);
  readonly pendingCount = computed(() => this._tasks().filter((t) => !t.done).length);
  readonly progress = computed(() => {
    const total = this.totalCount();
    return total === 0 ? 0 : Math.round((this.completedCount() / total) * 100);
  });
  readonly topPendingTasks = computed(() =>
    this._tasks()
      .filter((t) => !t.done)
      .slice(0, 3),
  );

  addTask(title: string): void {
    const trimmed = title.trim();
    if (!trimmed) return;

    this._tasks.update((current) => {
      const nextId = current.reduce((maxId, task) => Math.max(maxId, task.id), 0) + 1;
      return [...current, { id: nextId, title: trimmed, done: false }];
    });

    this.saveToStorage();
  }

  toggleTask(id: number): void {
    let changed = false;

    this._tasks.update((current) =>
      current.map((task) => {
        if (task.id !== id) return task;
        changed = true;
        return { ...task, done: !task.done };
      }),
    );

    if (changed) {
      this.saveToStorage();
    }
  }

  deleteTask(id: number): void {
    const previousLength = this._tasks().length;
    this._tasks.update((current) => current.filter((task) => task.id !== id));

    if (this._tasks().length !== previousLength) {
      this.saveToStorage();
    }
  }

  private loadFromStorage(): Task[] {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored !== null) {
        const parsed: unknown = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.every(this.isValidTask)) {
          return parsed;
        }
      }
    } catch {
      // Fallback to default tasks when localStorage is unavailable or corrupted
    }

    const defaults = DEFAULT_TASKS.map((task) => ({ ...task }));
    this.persistTasks(defaults);
    return defaults;
  }

  private isValidTask(item: unknown): item is Task {
    if (typeof item !== 'object' || item === null) return false;
    const candidate = item as Record<string, unknown>;
    return (
      typeof candidate['id'] === 'number' &&
      typeof candidate['title'] === 'string' &&
      typeof candidate['done'] === 'boolean'
    );
  }

  private saveToStorage(): void {
    this.persistTasks(this._tasks());
  }

  private persistTasks(tasks: Task[]): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      // Ignore storage write errors
    }
  }
}
