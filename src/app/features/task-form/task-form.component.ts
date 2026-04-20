import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Prioridade, StatusTarefa, Task } from '../../core/models/task.model';
import { futureDateValidator } from '../../shared/validators/future-date.validator';
import { forbiddenWordsValidator } from '../../shared/validators/forbidden-words.validator';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { TextareaModule } from 'primeng/textarea';
import { SelectModule } from 'primeng/select';
import { DatePickerModule } from 'primeng/datepicker';
import { ChipsModule } from 'primeng/chips';
import { DialogModule } from 'primeng/dialog';
import { ForbiddenWordsDirective } from '../../shared/directives/forbidden-words.directive';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [
    CommonModule, 
    ReactiveFormsModule, 
    ButtonModule,
    InputTextModule,
    TextareaModule,
    SelectModule,
    DatePickerModule,
    ChipsModule,
    DialogModule,
    ForbiddenWordsDirective
  ],
  templateUrl: './task-form.component.html',
  styleUrls: ['./task-form.component.scss']
})
export class TaskFormComponent implements OnInit {
  @Input() visible = false;
  @Input() taskToEdit: Task | null = null;
  
  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() save = new EventEmitter<Task>();

  taskForm!: FormGroup;
  forbiddenWords = ['bug', 'problema'];

  // Options for PrimeNG Select
  priorityOptions = [
    { label: Prioridade.BAIXA, value: Prioridade.BAIXA },
    { label: Prioridade.MEDIA, value: Prioridade.MEDIA },
    { label: Prioridade.ALTA, value: Prioridade.ALTA },
    { label: Prioridade.URGENTE, value: Prioridade.URGENTE }
  ];

  statusOptions = [
    { label: StatusTarefa.A_FAZER, value: StatusTarefa.A_FAZER },
    { label: StatusTarefa.EM_ANDAMENTO, value: StatusTarefa.EM_ANDAMENTO },
    { label: StatusTarefa.TESTANDO, value: StatusTarefa.TESTANDO },
    { label: StatusTarefa.CONCLUIDO, value: StatusTarefa.CONCLUIDO }
  ];

  constructor(private fb: FormBuilder) {}

  ngOnInit() {
    this.initForm();
    if (this.taskToEdit) {
      this.populateForm(this.taskToEdit);
    }
  }

  ngOnChanges() {
    if (this.visible && this.taskForm) {
      if (this.taskToEdit) {
        this.populateForm(this.taskToEdit);
      } else {
        this.taskForm.reset({ status: StatusTarefa.A_FAZER });
      }
    }
  }

  private initForm() {
    this.taskForm = this.fb.group({
      titulo: ['', [
        Validators.required, 
        Validators.minLength(5), 
        Validators.maxLength(80),
        forbiddenWordsValidator(this.forbiddenWords)
      ]],
      descricao: [''],
      dataEntrega: [null, [futureDateValidator()]],
      prioridade: [null, [Validators.required]],
      tags: [[]],
      status: [StatusTarefa.A_FAZER, [Validators.required]]
    });

    // Reactive requirement: If Urgente, dataEntrega must be required
    this.taskForm.get('prioridade')?.valueChanges.subscribe(value => {
      const dataControl = this.taskForm.get('dataEntrega');
      if (value === Prioridade.URGENTE) {
        dataControl?.setValidators([Validators.required, futureDateValidator()]);
      } else {
        dataControl?.setValidators([futureDateValidator()]);
      }
      dataControl?.updateValueAndValidity();
    });

    // Tags max length 5 check
    this.taskForm.get('tags')?.valueChanges.subscribe((tags: string[]) => {
      if (tags && tags.length > 5) {
        this.taskForm.get('tags')?.setValue(tags.slice(0, 5), { emitEvent: false });
      }
    });
  }

  private populateForm(task: Task) {
    this.taskForm.patchValue({
      titulo: task.titulo,
      descricao: task.descricao || '',
      dataEntrega: task.dataEntrega ? new Date(task.dataEntrega) : null,
      prioridade: task.prioridade,
      tags: task.tags || [],
      status: task.status
    });
  }

  // Field getters for validation in template
  get f() { return this.taskForm.controls; }

  onHide() {
    this.visible = false;
    this.visibleChange.emit(this.visible);
    this.taskForm.reset({ status: StatusTarefa.A_FAZER });
    this.taskToEdit = null;
  }

  onSubmit() {
    if (this.taskForm.valid) {
      const formValue = this.taskForm.value;
      const taskData: Task = {
        ...formValue,
        id: this.taskToEdit?.id,
        dataEntrega: formValue.dataEntrega ? (formValue.dataEntrega as Date).toISOString() : null
      };

      this.save.emit(taskData);
      this.onHide();
    } else {
      Object.keys(this.taskForm.controls).forEach(key => {
        const control = this.taskForm.get(key);
        control?.markAsTouched();
      });
    }
  }
}
