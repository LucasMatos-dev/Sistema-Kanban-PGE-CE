import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task } from '../../../core/models/task.model';
import { Tag } from 'primeng/tag';
import { ButtonModule } from 'primeng/button';
import { TooltipModule } from 'primeng/tooltip';
import { getPrioritySeverity, isOverdue } from '../../utils/priority.utils';

@Component({
  selector: 'app-task-card',
  standalone: true,
  imports: [CommonModule, Tag, ButtonModule, TooltipModule],
  template: `
    <div class="task-card" (click)="view.emit(task)">
      <div class="card-top">
        <h4 class="card-title">{{ task.titulo }}</h4>
        <p-tag [value]="task.prioridade" [severity]="getPrioritySeverity(task.prioridade)" class="priority-tag"></p-tag>
      </div>

      <p class="card-desc" *ngIf="task.descricao">{{ getShortDescription(task.descricao) }}</p>

      <div class="card-tags" *ngIf="task.tags && task.tags.length > 0">
        <span class="tag-chip" *ngFor="let tag of task.tags">{{ tag }}</span>
      </div>

      <div class="card-footer">
        <div class="date-info">
          <i class="pi pi-calendar"></i>
          <span [class.overdue]="isOverdue(task.dataEntrega)">
            {{ task.dataEntrega ? (task.dataEntrega | date:'dd/MM/yyyy') : 'Sem prazo' }}
          </span>
        </div>
        <div class="card-actions" (click)="$event.stopPropagation()">
          <button class="action-btn edit" pTooltip="Editar" (click)="edit.emit(task)">
            <i class="pi pi-pencil"></i>
          </button>
          <button *ngIf="task.status !== 'Concluído'" class="action-btn complete" pTooltip="Concluir" (click)="moveToCompleted.emit(task)">
            <i class="pi pi-check"></i>
          </button>
          <button class="action-btn remove" pTooltip="Excluir" (click)="delete.emit(task)">
            <i class="pi pi-trash"></i>
          </button>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['./task-card.component.scss']
})
export class TaskCardComponent {
  @Input({ required: true }) task!: Task;
  @Output() edit = new EventEmitter<Task>();
  @Output() delete = new EventEmitter<Task>();
  @Output() view = new EventEmitter<Task>();
  @Output() moveToCompleted = new EventEmitter<Task>();

  // Delegando para funções utilitárias compartilhadas
  getPrioritySeverity = getPrioritySeverity;

  isOverdue(dateString?: string | null): boolean {
    return isOverdue(dateString, this.task.status);
  }

  getShortDescription(desc: string): string {
    return desc.length > 80 ? desc.substring(0, 80) + '...' : desc;
  }
}
