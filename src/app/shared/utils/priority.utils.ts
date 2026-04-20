import { Prioridade } from '../../core/models/task.model';

/**
 * Mapeia a prioridade da tarefa para o severity do PrimeNG Tag.
 */
export function getPrioritySeverity(priority: string): 'success' | 'info' | 'warn' | 'danger' | 'secondary' {
  switch (priority) {
    case Prioridade.BAIXA: return 'success';
    case Prioridade.MEDIA: return 'info';
    case Prioridade.ALTA: return 'warn';
    case Prioridade.URGENTE: return 'danger';
    default: return 'secondary';
  }
}

/**
 * Verifica se a data de entrega da tarefa já passou.
 */
export function isOverdue(dateString?: string | null, status?: string): boolean {
  if (!dateString) return false;
  const date = new Date(dateString);
  date.setHours(0, 0, 0, 0);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return date < today && status !== 'Concluído';
}
