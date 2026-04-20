import { TestBed } from '@angular/core/testing';
import { TaskStateService } from './task-state.service';
import { Prioridade, StatusTarefa, Task } from '../models/task.model';
import { LogService } from './log.service';

describe('TaskStateService', () => {
  let service: TaskStateService;
  let logSpy: jasmine.SpyObj<LogService>;

  beforeEach(() => {
    const spy = jasmine.createSpyObj('LogService', ['info', 'warn', 'error', 'getLogs']);
    
    TestBed.configureTestingModule({
      providers: [
        TaskStateService,
        { provide: LogService, useValue: spy }
      ]
    });
    service = TestBed.inject(TaskStateService);
    logSpy = TestBed.inject(LogService) as jasmine.SpyObj<LogService>;
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should initialize with empty tasks', () => {
    expect(service.tasks().length).toBe(0);
  });

  it('should set tasks correctly', () => {
    const defaultTasks: Task[] = [
      { id: '1', titulo: 'T1', prioridade: Prioridade.BAIXA, status: StatusTarefa.A_FAZER }
    ];
    service.setTasks(defaultTasks);
    expect(service.tasks()).toEqual(defaultTasks);
  });

  describe('Signal derived state: urgentPendingCount', () => {
    it('should correctly calculate urgent tasks that are not complete', () => {
      // 1 Urgente (A fazer), 1 Urgente (Concluido), 1 Alta (A Fazer) -> total: 1
      const tasks: Task[] = [
        { id: '1', titulo: 'T1', prioridade: Prioridade.URGENTE, status: StatusTarefa.A_FAZER },
        { id: '2', titulo: 'T2', prioridade: Prioridade.URGENTE, status: StatusTarefa.CONCLUIDO },
        { id: '3', titulo: 'T3', prioridade: Prioridade.ALTA, status: StatusTarefa.EM_ANDAMENTO }
      ];
      
      service.setTasks(tasks);
      
      // As computed signals evaluate lazily, accessing it triggers the logic
      expect(service.urgentPendingCount()).toBe(1);
    });

    it('should update automatically when a task is updated', () => {
      const task: Task = { id: '1', titulo: 'T1', prioridade: Prioridade.URGENTE, status: StatusTarefa.A_FAZER };
      service.setTasks([task]);
      
      expect(service.urgentPendingCount()).toBe(1);

      // Now complete it
      const updatedTask = { ...task, status: StatusTarefa.CONCLUIDO };
      service.updateTask(updatedTask);

      expect(service.urgentPendingCount()).toBe(0); // Should react to the signal update
    });
  });
});
