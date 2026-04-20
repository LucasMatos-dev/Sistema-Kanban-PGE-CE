import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task } from '../../../core/models/task.model';
import { DialogModule } from 'primeng/dialog';
import { Tag } from 'primeng/tag';
import { ButtonModule } from 'primeng/button';
import { getPrioritySeverity, isOverdue } from '../../utils/priority.utils';

@Component({
  selector: 'app-task-detail',
  standalone: true,
  imports: [CommonModule, DialogModule, Tag, ButtonModule],
  template: `
    <p-dialog 
      [header]="task?.titulo || ''" 
      [(visible)]="visible" 
      [modal]="true" 
      [style]="{ width: '600px', 'max-width': '92vw' }"
      [draggable]="false"
      [resizable]="false"
      (onHide)="onHide()">
      
      <div class="detail-content" *ngIf="task">
        <!-- Priority & Status Row -->
        <div class="meta-row">
          <div class="meta-item">
            <span class="meta-label">Prioridade</span>
            <p-tag [value]="task.prioridade" [severity]="getPrioritySeverity(task.prioridade)"></p-tag>
          </div>
          <div class="meta-item">
            <span class="meta-label">Status</span>
            <span class="status-badge">{{ task.status }}</span>
          </div>
          <div class="meta-item" *ngIf="task.dataEntrega">
            <span class="meta-label">Prazo</span>
            <span class="date-value" [class.overdue]="isOverdue()">
              <i class="pi pi-calendar"></i>
              {{ task.dataEntrega | date:'dd/MM/yyyy' }}
            </span>
          </div>
        </div>

        <!-- Description -->
        <div class="description-section" *ngIf="task.descricao">
          <h4>Descrição</h4>
          <p>{{ task.descricao }}</p>
        </div>
        <div class="description-section empty" *ngIf="!task.descricao">
          <h4>Descrição</h4>
          <p class="no-desc">Nenhuma descrição adicionada.</p>
        </div>

        <!-- Tags -->
        <div class="tags-section" *ngIf="task.tags && task.tags.length > 0">
          <h4>Tags</h4>
          <div class="tags-list">
            <span class="tag-chip" *ngFor="let tag of task.tags">{{ tag }}</span>
          </div>
        </div>
      </div>

      <ng-template pTemplate="footer">
        <div class="detail-footer">
          <p-button label="Editar" icon="pi pi-pencil" severity="secondary" [outlined]="true" (onClick)="onEdit()"></p-button>
          <p-button *ngIf="task && task.status !== 'Concluído'" label="Concluir" icon="pi pi-check" severity="success" (onClick)="onComplete()"></p-button>
        </div>
      </ng-template>
    </p-dialog>
  `,
  styles: [`
    .detail-content {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
      padding-top: 0.5rem;
    }

    .meta-row {
      display: flex;
      flex-wrap: wrap;
      gap: 1.5rem;
    }

    .meta-item {
      display: flex;
      flex-direction: column;
      gap: 0.35rem;
    }

    .meta-label {
      font-size: 0.75rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      color: #a0aec0;
    }

    .status-badge {
      display: inline-block;
      padding: 4px 12px;
      background: #ecfdf5;
      color: #038C3E;
      border-radius: 6px;
      font-size: 0.85rem;
      font-weight: 600;
    }

    .date-value {
      display: flex;
      align-items: center;
      gap: 0.3rem;
      font-size: 0.9rem;
      color: #5f6b7a;

      i { font-size: 0.85rem; }

      &.overdue {
        color: #dc2626;
        font-weight: 700;
      }
    }

    .description-section {
      h4 {
        margin: 0 0 0.5rem 0;
        font-size: 0.85rem;
        font-weight: 600;
        color: #a0aec0;
        text-transform: uppercase;
        letter-spacing: 0.5px;
      }

      p {
        margin: 0;
        font-size: 0.95rem;
        line-height: 1.7;
        color: #2d3748;
        white-space: pre-wrap;
        word-break: break-word;
      }

      .no-desc {
        color: #a0aec0;
        font-style: italic;
      }
    }

    .tags-section {
      h4 {
        margin: 0 0 0.5rem 0;
        font-size: 0.85rem;
        font-weight: 600;
        color: #a0aec0;
        text-transform: uppercase;
        letter-spacing: 0.5px;
      }
    }

    .tags-list {
      display: flex;
      flex-wrap: wrap;
      gap: 0.4rem;
    }

    .tag-chip {
      display: inline-block;
      padding: 4px 10px;
      background: #ecfdf5;
      color: #047857;
      border-radius: 5px;
      font-size: 0.8rem;
      font-weight: 600;
    }

    .detail-footer {
      display: flex;
      justify-content: flex-end;
      gap: 0.5rem;
    }
  `]
})
export class TaskDetailComponent {
  @Input() visible = false;
  @Input() task: Task | null = null;

  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() edit = new EventEmitter<Task>();
  @Output() complete = new EventEmitter<Task>();

  onHide() {
    this.visible = false;
    this.visibleChange.emit(false);
  }

  onEdit() {
    if (this.task) {
      this.onHide();
      this.edit.emit(this.task);
    }
  }

  onComplete() {
    if (this.task) {
      this.onHide();
      this.complete.emit(this.task);
    }
  }

  // Delegando para funções utilitárias compartilhadas
  getPrioritySeverity = getPrioritySeverity;

  isOverdue(): boolean {
    return isOverdue(this.task?.dataEntrega, this.task?.status);
  }
}
