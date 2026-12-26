import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Task } from '../../../../models/task.model';

@Component({
  selector: 'app-pending-task-card',
  templateUrl: './pending-task-card.html',
  styleUrl: './pending-task-card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PendingTaskCardComponent {
  readonly task = input.required<Task>();
  readonly rank = input.required<number>();
}
