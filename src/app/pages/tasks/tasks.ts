import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { TaskFilter } from '../../models/task.model';
import { TasksService } from '../../services/tasks.service';
import { TaskFiltersComponent } from './components/task-filters/task-filters';
import { TaskFormComponent } from './components/task-form/task-form';
import { TaskItemComponent } from './components/task-item/task-item';

@Component({
  selector: 'app-tasks',
  imports: [MatIconModule, TaskFormComponent, TaskFiltersComponent, TaskItemComponent],
  templateUrl: './tasks.html',
  styleUrl: './tasks.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Tasks {
  private readonly tasksService = inject(TasksService);

  protected readonly currentFilter = signal<TaskFilter>('all');

  protected readonly totalCount = this.tasksService.totalCount;
  protected readonly completedCount = this.tasksService.completedCount;
  protected readonly pendingCount = this.tasksService.pendingCount;
  protected readonly progress = this.tasksService.progress;

  protected readonly filteredTasks = computed(() => {
    const tasks = this.tasksService.tasks();
    const filter = this.currentFilter();

    if (filter === 'pending') {
      return tasks.filter((task) => !task.done);
    }

    if (filter === 'completed') {
      return tasks.filter((task) => task.done);
    }

    return tasks;
  });

  protected readonly emptyMessage = computed(() => {
    switch (this.currentFilter()) {
      case 'pending':
        return 'Nenhuma tarefa pendente no momento.';
      case 'completed':
        return 'Nenhuma tarefa concluída ainda.';
      default:
        return 'Nenhuma tarefa cadastrada. Adicione a primeira acima!';
    }
  });

  protected onAddTask(title: string): void {
    this.tasksService.addTask(title);
  }

  protected onToggleTask(id: number): void {
    this.tasksService.toggleTask(id);
  }

  protected onDeleteTask(id: number): void {
    this.tasksService.deleteTask(id);
  }

  protected onFilterChange(filter: TaskFilter): void {
    this.currentFilter.set(filter);
  }
}
