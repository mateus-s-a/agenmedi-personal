import { Consulta, StatusConsulta } from '@prisma/client';

export type ConsultaDados = {
  medicoId: string;
  pacienteId: string;
  agendadoPorId: string;
  dataHoraInicio: Date;
  dataHoraFim: Date;
  observacoes?: string;
  status: StatusConsulta;
  hospitalId: string;
};

export abstract class ConsultaRepository {
  /**
   * Verifica se há alguma consulta existente que se sobreponha ao novo horário.
   * @param medicoId
   * @param inicio
   * @param fim
   * @returns
   */
  abstract buscarConflitoDeHorario(
    medicoId: string,
    inicio: Date,
    fim: Date,
    idConsulta?: string,
  ): Promise<Consulta | null>;

  abstract criarConsulta(data: ConsultaDados): Promise<Consulta>;

  abstract obterConsultaPorId(id: string): Promise<Consulta | null>;

  abstract obterConsultasPorMedicoId(
    medicoId: string,
  ): Promise<Consulta[] | null>;

  abstract obterConsultasPorPacienteId(
    pacienteId: string,
  ): Promise<Consulta[] | null>;

  abstract obterConsultasPorHospitalId(
    hospitalId: string,
  ): Promise<Consulta[] | null>;

  abstract atualizarConsulta(
    id: string,
    dadosAtualizados: Partial<ConsultaDados>,
  ): Promise<Consulta>;

  abstract deletarConsulta(id: string): Promise<void>;
}
