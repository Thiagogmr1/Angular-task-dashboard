import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { RouterLink } from '@angular/router';
import { TasksService } from '../../services/tasks.service';
import { PendingTaskCardComponent } from './components/pending-task-card/pending-task-card';
import { StatCardComponent } from './components/stat-card/stat-card';

@Component({
  selector: 'app-dashboard',
  imports: [
    RouterLink,
    MatButtonModule,
    MatProgressBarModule,
    StatCardComponent,
    PendingTaskCardComponent,
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Dashboard {
  private readonly tasksService = inject(TasksService);

  protected readonly total = this.tasksService.totalCount;
  protected readonly done = this.tasksService.completedCount;
  protected readonly pending = this.tasksService.pendingCount;
  protected readonly progress = this.tasksService.progress;
  protected readonly top3Pending = this.tasksService.topPendingTasks;

  protected onCompleteTask(id: number): void {
    this.tasksService.toggleTask(id);
  }
}
