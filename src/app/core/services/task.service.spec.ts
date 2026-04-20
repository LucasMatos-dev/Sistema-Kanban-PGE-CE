import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { TaskService } from './task.service';
import { Prioridade, StatusTarefa, Task } from '../models/task.model';

describe('TaskService', () => {
  let service: TaskService;
  let httpMock: HttpTestingController;

  const mockTasks: Task[] = [
    { id: '1', titulo: 'Task 1', prioridade: Prioridade.BAIXA, status: StatusTarefa.A_FAZER },
    { id: '2', titulo: 'Task 2', prioridade: Prioridade.ALTA, status: StatusTarefa.EM_ANDAMENTO }
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        TaskService,
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(TaskService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify(); // Verifies no pending requests
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should get all tasks', () => {
    service.getAll().subscribe(tasks => {
      expect(tasks.length).toBe(2);
      expect(tasks).toEqual(mockTasks);
    });

    const req = httpMock.expectOne('/api/tarefas');
    expect(req.request.method).toBe('GET');
    req.flush(mockTasks);
  });

  it('should create a task', () => {
    const newTask: Task = { titulo: 'New', prioridade: Prioridade.MEDIA, status: StatusTarefa.A_FAZER };
    
    service.create(newTask).subscribe(task => {
      expect(task).toEqual({ ...newTask, id: '3' });
    });

    const req = httpMock.expectOne('/api/tarefas');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(newTask);
    req.flush({ ...newTask, id: '3' });
  });

  it('should update a task', () => {
    const updatedTask: Task = { id: '1', titulo: 'Updated', prioridade: Prioridade.BAIXA, status: StatusTarefa.TESTANDO };

    service.update(updatedTask).subscribe(task => {
      expect(task.titulo).toBe('Updated');
    });

    const req = httpMock.expectOne('/api/tarefas/1');
    expect(req.request.method).toBe('PUT');
    req.flush(updatedTask);
  });

  it('should delete a task', () => {
    service.delete('1').subscribe(res => {
      expect(res).toBeNull();
    });

    const req = httpMock.expectOne('/api/tarefas/1');
    expect(req.request.method).toBe('DELETE');
    req.flush(null); // DELETE response
  });
});
