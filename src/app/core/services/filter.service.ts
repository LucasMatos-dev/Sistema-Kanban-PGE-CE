import { Injectable, inject } from '@angular/core';
import { BehaviorSubject, Observable, combineLatest, map } from 'rxjs';
import { Prioridade, StatusTarefa, Task } from '../models/task.model';
import { TaskStateService } from './task-state.service';
import { toObservable } from '@angular/core/rxjs-interop';

export interface TaskFilters {
  searchTerm: string;
  prioridade: Prioridade | null;
  dataRange: Date[] | null;
}

@Injectable({
  providedIn: 'root'
})
export class FilterService {
  private filtersSubject = new BehaviorSubject<TaskFilters>({
    searchTerm: '',
    prioridade: null,
    dataRange: null
  });

  public filters$ = this.filtersSubject.asObservable();
  
  private taskState = inject(TaskStateService);

  // Transform the signal to observable for combineLatest
  private tasks$ = toObservable(this.taskState.tasks);

  // Deriva a lista filtrada aplicando todos os critérios
  public filteredTasks$: Observable<Task[]> = combineLatest([
    this.tasks$,
    this.filters$
  ]).pipe(
    map(([tasks, filters]) => this.applyFilters(tasks, filters))
  );

  updateFilters(partialFilters: Partial<TaskFilters>) {
    this.filtersSubject.next({
      ...this.filtersSubject.value,
      ...partialFilters
    });
  }

  private applyFilters(tasks: Task[], filters: TaskFilters): Task[] {
    return tasks.filter(task => {
      // Filter by Search (Title or Tags)
      if (filters.searchTerm) {
        const term = filters.searchTerm.toLowerCase();
        const titleMatch = task.titulo.toLowerCase().includes(term);
        const tagsMatch = task.tags?.some(tag => tag.toLowerCase().includes(term));
        if (!titleMatch && !tagsMatch) return false;
      }

      // Filter by Priority
      if (filters.prioridade && task.prioridade !== filters.prioridade) {
        return false;
      }

      // Filter by Date Range (if selected)
      if (filters.dataRange && filters.dataRange.length === 2 && filters.dataRange[0] !== null && filters.dataRange[1] !== null) {
        if (!task.dataEntrega) return false; // Hide tasks without date if filter applies
        const taskDate = new Date(task.dataEntrega);
        taskDate.setHours(0,0,0,0);
        
        const start = filters.dataRange[0];
        const end = filters.dataRange[1];

        if (taskDate < start || taskDate > end) return false;
      }

      return true;
    });
  }
}
