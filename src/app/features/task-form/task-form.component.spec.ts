import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TaskFormComponent } from './task-form.component';
import { ReactiveFormsModule } from '@angular/forms';
import { Prioridade, StatusTarefa } from '../../core/models/task.model';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';

describe('TaskFormComponent', () => {
  let component: TaskFormComponent;
  let fixture: ComponentFixture<TaskFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskFormComponent, ReactiveFormsModule, NoopAnimationsModule]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(TaskFormComponent);
    component = fixture.componentInstance;
    component.visible = true; // Make it visible to trigger change detection cleanly if needed
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize form with default values', () => {
    expect(component.taskForm).toBeDefined();
    expect(component.taskForm.get('status')?.value).toBe(StatusTarefa.A_FAZER);
    expect(component.taskForm.get('titulo')?.valid).toBeFalse(); // Required
  });

  describe('Conditional Validation: Prioridade Urgente -> DataEntrega Obrigatório', () => {
    it('should NOT require dataEntrega when priority is Alta', () => {
      const prioridadeCtrl = component.taskForm.get('prioridade');
      const dataEntregaCtrl = component.taskForm.get('dataEntrega');

      prioridadeCtrl?.setValue(Prioridade.ALTA);
      
      expect(dataEntregaCtrl?.hasError('required')).toBeFalse();
    });

    it('should require dataEntrega when priority is Urgente', () => {
      const prioridadeCtrl = component.taskForm.get('prioridade');
      const dataEntregaCtrl = component.taskForm.get('dataEntrega');

      prioridadeCtrl?.setValue(Prioridade.URGENTE);

      expect(dataEntregaCtrl?.hasError('required')).toBeTrue();
    });
  });

  describe('Custom Validation: Future Date', () => {
    it('should invalidate past dates', () => {
      const dataEntregaCtrl = component.taskForm.get('dataEntrega');
      const pastDate = new Date();
      pastDate.setDate(pastDate.getDate() - 1); // Yesterday

      dataEntregaCtrl?.setValue(pastDate);

      expect(dataEntregaCtrl?.hasError('pastDate')).toBeTrue();
    });

    it('should validate future dates', () => {
      const dataEntregaCtrl = component.taskForm.get('dataEntrega');
      const futureDate = new Date();
      futureDate.setDate(futureDate.getDate() + 1); // Tomorrow

      dataEntregaCtrl?.setValue(futureDate);

      expect(dataEntregaCtrl?.errors).toBeNull();
    });
  });

  describe('Custom Validation: Forbidden Words', () => {
    it('should invalidate title with forbidden word "bug"', () => {
      const tituloCtrl = component.taskForm.get('titulo');
      
      tituloCtrl?.setValue('Encontramos um bug no sistema');
      
      expect(tituloCtrl?.hasError('forbiddenWord')).toBeTrue();
      expect(tituloCtrl?.errors?.['forbiddenWord'].found).toBe('bug');
    });

    it('should validate title without forbidden words', () => {
      const tituloCtrl = component.taskForm.get('titulo');
      
      tituloCtrl?.setValue('Criar nova feature incrível');
      
      expect(tituloCtrl?.hasError('forbiddenWord')).toBeFalse();
    });
  });
});
