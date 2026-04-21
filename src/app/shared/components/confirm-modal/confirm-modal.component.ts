import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DialogModule } from 'primeng/dialog';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-confirm-modal',
  standalone: true,
  imports: [CommonModule, DialogModule, ButtonModule],
  template: `
    <p-dialog
      [header]="title"
      [(visible)]="visible"
      [modal]="true"
      [style]="{ width: '400px' }"
      [draggable]="false"
      [resizable]="false"
      (onHide)="onHide()">

      <div class="confirm-content">
        <i class="pi pi-exclamation-triangle warn-icon"></i>
        <span style="white-space: pre-line">{{ message }}</span>
      </div>

      <ng-template pTemplate="footer">
        <p-button
          [label]="cancelLabel"
          severity="secondary"
          [text]="true"
          icon="pi pi-times"
          (onClick)="onCancel()">
        </p-button>
        <p-button
          [label]="confirmLabel"
          severity="danger"
          icon="pi pi-check"
          (onClick)="onConfirm()">
        </p-button>
      </ng-template>
    </p-dialog>
  `,
  styles: [`
    .confirm-content {
      display: flex;
      align-items: center;
      gap: 1rem;
      font-size: 1.05rem;
      padding: 0.75rem 0;
    }

    .warn-icon {
      font-size: 2rem;
      color: #f59e0b;
      flex-shrink: 0;
    }
  `]
})
export class ConfirmModalComponent {
  @Input() visible = false;
  @Input() title = 'Confirmar Ação';
  @Input() message = 'Tem certeza que deseja realizar esta ação?';
  @Input() confirmLabel = 'Confirmar';
  @Input() cancelLabel = 'Cancelar';

  @Output() confirm = new EventEmitter<void>();
  @Output() cancel = new EventEmitter<void>();
  @Output() visibleChange = new EventEmitter<boolean>();

  onConfirm() {
    this.visible = false;
    this.visibleChange.emit(this.visible);
    this.confirm.emit();
  }

  onCancel() {
    this.visible = false;
    this.visibleChange.emit(this.visible);
    this.cancel.emit();
  }

  onHide() {
    this.visibleChange.emit(this.visible);
    this.cancel.emit();
  }
}
