import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BadgeModule } from 'primeng/badge';
import { TaskStateService } from '../../../core/services/task-state.service';
import { OverlayBadgeModule } from 'primeng/overlaybadge';
import { TooltipModule } from 'primeng/tooltip';

@Component({
  selector: 'app-urgent-tasks-badge',
  standalone: true,
  imports: [CommonModule, BadgeModule, OverlayBadgeModule, TooltipModule],
  template: `
    <div class="urgent-badge-container" pTooltip="Tarefas Urgentes Pendentes" tooltipPosition="bottom">
      <i class="pi pi-bell text-xl"></i>
      <p-badge 
        *ngIf="taskState.urgentPendingCount() > 0"
        [value]="taskState.urgentPendingCount().toString()" 
        severity="danger" 
        styleClass="absolute-badge">
      </p-badge>
    </div>
  `,
  styles: [`
    .urgent-badge-container {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background-color: rgba(255, 255, 255, 0.1);
      cursor: pointer;
      transition: background-color 0.2s;
      
      &:hover {
        background-color: rgba(255, 255, 255, 0.2);
      }
      
      i {
        color: white;
      }
    }
    
    ::ng-deep .absolute-badge {
      position: absolute;
      top: -2px;
      right: -5px;
      font-size: 0.7rem;
      min-width: 1.2rem;
      height: 1.2rem;
      line-height: 1.2rem;
    }
  `]
})
export class UrgentTasksBadgeComponent {
  taskState = inject(TaskStateService);
}
