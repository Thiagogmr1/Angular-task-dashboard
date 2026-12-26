import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { TasksService } from '../../services/tasks.service';
import { PendingTaskCardComponent } from './components/pending-task-card/pending-task-card';

@Component({
  selector: 'app-dashboard',
  imports: [MatProgressBarModule, PendingTaskCardComponent],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Dashboard {
  private readonly tasksService = inject(TasksService);

  protected readonly total = this.tasksService.totalCount;
  protected readonly done = this.tasksService.completedCount;
  protected readonly progress = this.tasksService.progress;
  protected readonly top3Pending = this.tasksService.topPendingTasks;
}
