export type PrioridadeChamado = 'Baixa' | 'Média' | 'Alta';
export type StatusChamado = 'Aberto' | 'Em andamento' | 'Fechado';

export interface Chamado{
    id: Number;
    titulo: string;
    prioridade: PrioridadeChamado;
    status: StatusChamado;
    descricao: string;
}
