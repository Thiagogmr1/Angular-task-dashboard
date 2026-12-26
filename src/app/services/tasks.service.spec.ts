import { TestBed } from '@angular/core/testing';
import { TasksService } from './tasks.service';

describe('TasksService', () => {
  let service: TasksService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(TasksService);
  });

  it('should load default tasks when storage is empty', () => {
    expect(service.totalCount()).toBe(3);
    expect(service.completedCount()).toBe(0);
    expect(service.progress()).toBe(0);
  });

  it('should fallback to defaults if localStorage contains corrupted JSON', () => {
    TestBed.resetTestingModule();
    localStorage.setItem('tasks', '{invalid-json');
    TestBed.configureTestingModule({});

    const freshService = TestBed.inject(TasksService);
    expect(freshService.totalCount()).toBe(3);
  });

  it('should trim title and ignore blank tasks', () => {
    service.addTask('   ');
    expect(service.totalCount()).toBe(3);

    service.addTask('  Nova tarefa  ');
    expect(service.totalCount()).toBe(4);
    expect(service.tasks()[3].title).toBe('Nova tarefa');
  });

  it('should assign unique sequential IDs even on rapid additions', () => {
    service.addTask('Tarefa A');
    service.addTask('Tarefa B');

    const ids = service.tasks().map((t) => t.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('should toggle and delete tasks and persist to localStorage', () => {
    const id = service.tasks()[0].id;
    service.toggleTask(id);
    expect(service.completedCount()).toBe(1);

    service.deleteTask(id);
    expect(service.totalCount()).toBe(2);

    const persisted = JSON.parse(localStorage.getItem('tasks') ?? '[]');
    expect(persisted.length).toBe(2);
  });
});
