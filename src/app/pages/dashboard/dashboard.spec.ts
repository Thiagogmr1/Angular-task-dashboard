import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { TasksService } from '../../services/tasks.service';
import { Dashboard } from './dashboard';

describe('Dashboard', () => {
  let fixture: ComponentFixture<Dashboard>;
  let tasksService: TasksService;

  beforeEach(async () => {
    localStorage.clear();

    await TestBed.configureTestingModule({
      imports: [Dashboard],
      providers: [provideRouter([])],
    }).compileComponents();

    tasksService = TestBed.inject(TasksService);
    fixture = TestBed.createComponent(Dashboard);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should reactively update progress when a task is toggled', () => {
    const firstTask = tasksService.tasks()[0];
    tasksService.toggleTask(firstTask.id);
    fixture.detectChanges();

    const progressText = fixture.nativeElement.querySelector('.progress-text')?.textContent;
    expect(progressText).toContain('33% concluído (1 de 3 tarefas)');
  });
});
