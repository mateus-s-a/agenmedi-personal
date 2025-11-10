export class MedicoResponseDto {
  id: string;
  crm: string;
  valorConsulta: number;
  duracaoConsulta: number;
  usuarioId: string;
  especialidadeId?: string;
}
