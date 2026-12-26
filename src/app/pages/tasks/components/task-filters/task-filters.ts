import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { TaskFilter } from '../../../../models/task.model';

interface FilterOption {
  value: TaskFilter;
  label: string;
}

@Component({
  selector: 'app-task-filters',
  imports: [MatButtonModule],
  templateUrl: './task-filters.html',
  styleUrl: './task-filters.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TaskFiltersComponent {
  readonly currentFilter = input.required<TaskFilter>();
  readonly totalCount = input(0);
  readonly pendingCount = input(0);
  readonly completedCount = input(0);

  readonly filterChange = output<TaskFilter>();

  protected readonly options: readonly FilterOption[] = [
    { value: 'all', label: 'Todas' },
    { value: 'pending', label: 'Pendentes' },
    { value: 'completed', label: 'Concluídas' },
  ];

  protected getCount(filter: TaskFilter): number {
    switch (filter) {
      case 'pending':
        return this.pendingCount();
      case 'completed':
        return this.completedCount();
      default:
        return this.totalCount();
    }
  }
}
