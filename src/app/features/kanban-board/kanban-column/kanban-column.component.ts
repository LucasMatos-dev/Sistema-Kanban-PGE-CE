import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StatusTarefa, Task } from '../../../core/models/task.model';
import { TaskCardComponent } from '../../../shared/components/task-card/task-card.component';
import { CdkDragDrop, DragDropModule } from '@angular/cdk/drag-drop';

@Component({
  selector: 'app-kanban-column',
  standalone: true,
  imports: [CommonModule, TaskCardComponent, DragDropModule],
  template: `
    <div class="kanban-column" [attr.data-status]="status">
      <div class="column-header">
        <div class="header-left">
          <span class="status-dot"></span>
          <h3>{{ status }}</h3>
        </div>
        <span class="task-count">{{ tasks.length }}</span>
      </div>
      
      <div 
        class="task-list"
        cdkDropList
        [cdkDropListData]="tasks"
        (cdkDropListDropped)="onDrop($event)">
        
        <app-task-card 
          *ngFor="let task of tasks" 
          cdkDrag
          [task]="task"
          (view)="view.emit($event)"
          (edit)="edit.emit($event)"
          (delete)="delete.emit($event)"
          (moveToCompleted)="moveToCompleted.emit($event)">
        </app-task-card>
        
        <div class="empty-state" *ngIf="tasks.length === 0">
          <i class="pi pi-inbox"></i>
          <span>Nenhuma tarefa</span>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['./kanban-column.component.scss']
})
export class KanbanColumnComponent {
  @Input({ required: true }) status!: StatusTarefa;
  @Input({ required: true }) tasks: Task[] = [];
  
  @Output() taskDropped = new EventEmitter<CdkDragDrop<Task[]>>();
  @Output() view = new EventEmitter<Task>();
  @Output() edit = new EventEmitter<Task>();
  @Output() delete = new EventEmitter<Task>();
  @Output() moveToCompleted = new EventEmitter<Task>();

  onDrop(event: CdkDragDrop<Task[]>) {
    this.taskDropped.emit(event);
  }
}
