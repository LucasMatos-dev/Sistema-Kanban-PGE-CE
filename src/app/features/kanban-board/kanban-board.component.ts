import { Component, DestroyRef, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { KanbanColumnComponent } from './kanban-column/kanban-column.component';
import { FilterService } from '../../core/services/filter.service';
import { TaskStateService } from '../../core/services/task-state.service';
import { TaskService } from '../../core/services/task.service';
import { LogService } from '../../core/services/log.service';
import { Prioridade, StatusTarefa, Task } from '../../core/models/task.model';
import { DragDropModule, CdkDragDrop, moveItemInArray, transferArrayItem } from '@angular/cdk/drag-drop';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { DatePickerModule } from 'primeng/datepicker';
import { ButtonModule } from 'primeng/button';
import { TooltipModule } from 'primeng/tooltip';
import { MessageService } from 'primeng/api';
import { ConfirmModalComponent } from '../../shared/components/confirm-modal/confirm-modal.component';
import { TaskFormComponent } from '../task-form/task-form.component';
import { TaskDetailComponent } from '../../shared/components/task-detail/task-detail.component';

@Component({
  selector: 'app-kanban-board',
  standalone: true,
  imports: [
    CommonModule, 
    KanbanColumnComponent, 
    DragDropModule,
    FormsModule,
    InputTextModule,
    SelectModule,
    DatePickerModule,
    ButtonModule,
    TooltipModule,
    ConfirmModalComponent,
    TaskFormComponent,
    TaskDetailComponent
  ],
  templateUrl: './kanban-board.component.html',
  styleUrls: ['./kanban-board.component.scss']
})
export class KanbanBoardComponent implements OnInit {
  filterService = inject(FilterService);
  taskState = inject(TaskStateService);
  apiTaskService = inject(TaskService);
  messageService = inject(MessageService);
  logService = inject(LogService);
  private destroyRef = inject(DestroyRef);

  // Enum access for template
  statusList = Object.values(StatusTarefa);
  
  // Filter variables
  searchTerm = '';
  selectedPriority: Prioridade | null = null;
  selectedDateRange: Date[] | null = null;

  priorityOptions = [
    { label: 'Todas as Prioridades', value: null },
    ...Object.values(Prioridade).map(p => ({ label: p, value: p }))
  ];

  // Component state for Modals
  isFormVisible = false;
  editingTask: Task | null = null;
  isConfirmVisible = false;
  taskToDelete: Task | null = null;
  isDetailVisible = false;
  viewingTask: Task | null = null;

  // Local derived state for UI columns
  tasksByStatus: Record<string, Task[]> = {};

  ngOnInit() {
    this.loadTasks();

    // Subscribe to filtered tasks from FilterService
    this.filterService.filteredTasks$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(tasks => {
      const grouped: Record<string, Task[]> = {};
      this.statusList.forEach(s => grouped[s] = []);
      
      tasks.forEach(task => {
        if (grouped[task.status]) {
          grouped[task.status].push(task);
        }
      });
      
      this.tasksByStatus = grouped;
    });
  }

  loadTasks() {
    this.apiTaskService.getAll().subscribe({
      next: (tasks) => {
        this.taskState.setTasks(tasks);
        this.logService.info(`Carregadas ${tasks.length} tarefas da API`);
      },
      error: (err) => {
        this.logService.error('Falha ao carregar tarefas', err);
      }
    });
  }

  // --- FILTERS ---
  onSearchChange() {
    this.filterService.updateFilters({ searchTerm: this.searchTerm });
  }

  onPriorityChange(event: any) {
    this.filterService.updateFilters({ prioridade: this.selectedPriority });
  }

  onDateRangeChange(event: any) {
    this.filterService.updateFilters({ dataRange: this.selectedDateRange });
  }

  clearFilters() {
    this.searchTerm = '';
    this.selectedPriority = null;
    this.selectedDateRange = null;
    this.filterService.updateFilters({ searchTerm: '', prioridade: null, dataRange: null });
  }

  // --- VIEW DETAIL ---
  openTaskDetail(task: Task) {
    this.viewingTask = task;
    this.isDetailVisible = true;
  }

  // --- CRUD ACTIONS ---
  openNewTask() {
    this.editingTask = null;
    this.isFormVisible = true;
  }

  openEditTask(task: Task) {
    this.editingTask = { ...task };
    this.isFormVisible = true;
  }

  onSaveTask(task: Task) {
    if (task.id) {
      this.apiTaskService.update(task).subscribe({
        next: () => {
          this.taskState.updateTask(task);
          this.messageService.add({severity: 'success', summary: 'Sucesso', detail: 'Tarefa atualizada'});
          this.logService.info(`Tarefa [ID: ${task.id}] "${task.titulo}" atualizada`);
        },
        error: (err) => {
          this.logService.error(`Falha ao atualizar tarefa [ID: ${task.id}]`, err);
        }
      });
    } else {
      this.apiTaskService.create(task).subscribe({
        next: (newTask) => {
          this.taskState.addTask(newTask);
          this.messageService.add({severity: 'success', summary: 'Sucesso', detail: 'Tarefa criada'});
          this.logService.info(`Tarefa [ID: ${newTask.id}] "${newTask.titulo}" criada`);
        },
        error: (err) => {
          this.logService.error('Falha ao criar tarefa', err);
        }
      });
    }
  }

  requestDeleteTask(task: Task) {
    this.taskToDelete = task;
    this.isConfirmVisible = true;
  }

  confirmDelete() {
    if (this.taskToDelete && this.taskToDelete.id) {
      const id = this.taskToDelete.id;
      const titulo = this.taskToDelete.titulo;
      this.apiTaskService.delete(id).subscribe({
        next: () => {
          this.taskState.removeTask(id);
          this.messageService.add({severity: 'success', summary: 'Sucesso', detail: 'Tarefa removida'});
          this.logService.info(`Tarefa [ID: ${id}] "${titulo}" excluída`);
        },
        error: (err) => {
          this.logService.error(`Falha ao excluir tarefa [ID: ${id}]`, err);
        }
      });
    }
  }

  quickMoveToCompleted(task: Task) {
    const updatedTask = { ...task, status: StatusTarefa.CONCLUIDO };
    // Optimistic: update state immediately
    this.taskState.updateTask(updatedTask);
    
    this.apiTaskService.update(updatedTask).subscribe({
      next: () => {
        this.messageService.add({severity: 'success', summary: 'Sucesso', detail: 'Tarefa concluída'});
        this.logService.info(`Tarefa [ID: ${task.id}] movida de '${task.status}' para 'Concluído'`);
      },
      error: (err) => {
        this.logService.error(`Falha ao concluir tarefa [ID: ${task.id}]`, err);
        this.loadTasks(); // rollback
      }
    });
  }

  // --- DRAG & DROP ---
  onDrop(event: CdkDragDrop<Task[]>, targetStatus: StatusTarefa) {
    if (event.previousContainer === event.container) {
      // Reorder within same column
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
    } else {
      // 1. Immediately move the card visually (no flicker)
      transferArrayItem(
        event.previousContainer.data,
        event.container.data,
        event.previousIndex,
        event.currentIndex
      );

      // 2. Get the moved task and update its status in the local data
      const task = event.container.data[event.currentIndex];
      const previousStatus = task.status;
      const updatedTask = { ...task, status: targetStatus };
      event.container.data[event.currentIndex] = updatedTask;

      // 3. Optimistic update: sync state immediately (no re-render flicker)
      this.taskState.updateTask(updatedTask);

      // 4. Persist to API in background
      this.apiTaskService.update(updatedTask).subscribe({
        next: () => {
          this.messageService.add({severity: 'info', summary: 'Movida', detail: `Tarefa movida para ${targetStatus}`});
          this.logService.info(`Tarefa [ID: ${task.id}] movida de '${previousStatus}' para '${targetStatus}'`);
        },
        error: () => {
          // Rollback on error
          this.loadTasks();
        }
      });
    }
  }
}
