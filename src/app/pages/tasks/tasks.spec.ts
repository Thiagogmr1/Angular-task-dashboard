import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TasksService } from '../../services/tasks.service';
import { Tasks } from './tasks';

describe('Tasks', () => {
  let fixture: ComponentFixture<Tasks>;
  let tasksService: TasksService;

  beforeEach(async () => {
    localStorage.clear();

    await TestBed.configureTestingModule({
      imports: [Tasks],
    }).compileComponents();

    tasksService = TestBed.inject(TasksService);
    fixture = TestBed.createComponent(Tasks);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render all initial tasks', () => {
    const items = fixture.nativeElement.querySelectorAll('app-task-item');
    expect(items.length).toBe(3);
  });

  it('should filter tasks by status', () => {
    const firstTask = tasksService.tasks()[0];
    tasksService.toggleTask(firstTask.id);
    fixture.detectChanges();

    const filterButtons = Array.from(
      fixture.nativeElement.querySelectorAll('app-task-filters button'),
    ) as HTMLButtonElement[];

    filterButtons[2].click(); // Concluídas
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('app-task-item').length).toBe(1);

    filterButtons[1].click(); // Pendentes
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('app-task-item').length).toBe(2);
  });
});
