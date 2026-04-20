export interface Task {
  id?: string;
  titulo: string;
  descricao?: string;
  dataEntrega?: string | null; // ISO Date string
  prioridade: Prioridade;
  tags?: string[];
  status: StatusTarefa;
}

export enum Prioridade {
  BAIXA = 'Baixa',
  MEDIA = 'Média',
  ALTA = 'Alta',
  URGENTE = 'Urgente'
}

export enum StatusTarefa {
  A_FAZER = 'A Fazer',
  EM_ANDAMENTO = 'Em Andamento',
  TESTANDO = 'Testando',
  CONCLUIDO = 'Concluído'
}
