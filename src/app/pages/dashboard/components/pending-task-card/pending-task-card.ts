import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Task } from '../../../../models/task.model';

@Component({
  selector: 'app-pending-task-card',
  imports: [MatButtonModule, MatIconModule, MatTooltipModule],
  templateUrl: './pending-task-card.html',
  styleUrl: './pending-task-card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PendingTaskCardComponent {
  readonly task = input.required<Task>();
  readonly rank = input.required<number>();
  readonly complete = output<number>();
}
