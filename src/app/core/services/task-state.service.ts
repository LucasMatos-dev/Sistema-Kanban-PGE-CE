import { Injectable, computed, effect, signal } from '@angular/core';
import { Prioridade, StatusTarefa, Task } from '../models/task.model';
import { LogService } from './log.service';

@Injectable({
  providedIn: 'root'
})
export class TaskStateService {
  // Writable Signal for the raw list of tasks
  private _tasks = signal<Task[]>([]);
  
  // Expose read-only signal to components
  readonly tasks = this._tasks.asReadonly();

  // Computed: Contagem de tarefas urgentes pendentes
  readonly urgentPendingCount = computed(() =>
    this._tasks().filter(t =>
      t.prioridade === Prioridade.URGENTE &&
      t.status !== StatusTarefa.CONCLUIDO
    ).length
  );


  constructor(private logService: LogService) {
    // Effect: registra log sempre que o contador de urgentes mudar
    effect(() => {
      const count = this.urgentPendingCount();
      this.logService.info(`[TaskState] Tarefas urgentes pendentes: ${count}`);
    });
  }

  // Mutators
  setTasks(tasks: Task[]) {
    this._tasks.set(tasks);
  }

  addTask(task: Task) {
    this._tasks.update(tasks => [...tasks, task]);
  }

  updateTask(updatedTask: Task) {
    this._tasks.update(tasks => 
      tasks.map(t => t.id === updatedTask.id ? updatedTask : t)
    );
  }

  removeTask(id: string) {
    this._tasks.update(tasks => tasks.filter(t => t.id !== id));
  }
}
