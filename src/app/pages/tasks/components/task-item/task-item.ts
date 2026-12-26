import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatIconModule } from '@angular/material/icon';
import { Task } from '../../../../models/task.model';

@Component({
  selector: 'app-task-item',
  imports: [MatCardModule, MatCheckboxModule, MatButtonModule, MatIconModule],
  templateUrl: './task-item.html',
  styleUrl: './task-item.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TaskItemComponent {
  readonly task = input.required<Task>();

  readonly toggle = output<number>();
  readonly remove = output<number>();
}
