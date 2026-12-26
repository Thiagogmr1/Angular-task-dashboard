import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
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
    MatIconModule,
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

  protected readonly progressStatus = computed(() => {
    const total = this.total();
    const pct = this.progress();

    if (total === 0) return 'Adicione sua primeira tarefa para acompanhar o progresso.';
    if (pct === 100) return 'Excelente! Todas as tarefas foram concluídas.';
    if (pct >= 70) return 'Quase lá! Faltam poucos itens para concluir tudo.';
    if (pct >= 30) return 'Bom ritmo! Continue avançando nas próximas prioridades.';
    return 'Comece focando nas próximas tarefas listadas abaixo.';
  });

  protected onCompleteTask(id: number): void {
    this.tasksService.toggleTask(id);
  }
}
