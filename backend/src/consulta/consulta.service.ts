import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateConsultaDto } from './dto/consulta.dto';
import {
  ConsultaDados,
  ConsultaRepository,
} from './repositories/consulta.repository';
import { UsuarioRepository } from 'src/usuario/repositories/usuario.repository';
import { DiaSemana, Medico, StatusConsulta } from '@prisma/client';
import { PacienteRepository } from 'src/paciente/repositories/paciente.repository';
import { AgendaService } from 'src/agenda/agenda.service';

@Injectable()
export class ConsultaService {
  constructor(
    private readonly consultaRepository: ConsultaRepository,
    private readonly agendaService: AgendaService,
    private readonly usuarioRepository: UsuarioRepository,
    private readonly pacienteRepository: PacienteRepository,
  ) {}

  private mapDiaSemana(diaIngles: string): DiaSemana {
    const map = {
      SUNDAY: 'DOMINGO',
      MONDAY: 'SEGUNDA',
      TUESDAY: 'TERCA',
      WEDNESDAY: 'QUARTA',
      THURSDAY: 'QUINTA',
      FRIDAY: 'SEXTA',
      SATURDAY: 'SABADO',
    };
    return map[diaIngles] as DiaSemana;
  }

  /**
   * Converte o horário de início (string) e a duração (minutos) para um objeto Date de fim.
   * @param inicio Date
   * @param duracaoMinutos number
   * @returns Date
   */
  private calcularHorarioFim(inicio: Date, duracaoMinutos: number): Date {
    const fim = new Date(inicio.getTime() + duracaoMinutos * 60000);
    return fim;
  }

  async criarConsulta(
    consultaData: CreateConsultaDto,
    agendadoPorId: string,
    hospitalId: string,
  ) {
    const {
      medicoId,
      pacienteId,
      dataHoraInicio: dataHoraInicioString,
      observacoes,
    } = consultaData;

    const medicoComDetalhes =
      await this.usuarioRepository.buscarMedicoPorIdComDetalhes(medicoId);

    if (!medicoComDetalhes || medicoComDetalhes.usuario.cargo !== 'MEDICO') {
      throw new NotFoundException('Médico não encontrado ou inválido.');
    }

    const duracaoMinutos = (medicoComDetalhes as Medico).duracaoConsulta || 30; // 30 minutos como fallback

    const dataHoraInicio = new Date(dataHoraInicioString);
    const dataHoraFim = this.calcularHorarioFim(dataHoraInicio, duracaoMinutos);

    const nomeDiaIngles = dataHoraInicio
      .toLocaleString('en-US', { weekday: 'long' })
      .toUpperCase(); //

    const diaSemana = this.mapDiaSemana(nomeDiaIngles);

    const agendaConfig = await this.agendaService.buscarPorMedicoEDia(
      medicoId,
      diaSemana,
    );

    if (!agendaConfig) {
      throw new BadRequestException(
        `O médico não possui horário de trabalho configurado para ${diaSemana}.`,
      );
    }

    const consultaConflito =
      await this.consultaRepository.buscarConflitoDeHorario(
        medicoId,
        dataHoraInicio,
        dataHoraFim,
      );

    if (consultaConflito) {
      throw new BadRequestException(
        'Já existe uma consulta agendada que se sobrepõe a este horário.',
      );
    }

    const paciente = await this.pacienteRepository.buscarPorId(pacienteId);
    if (!paciente) {
      throw new NotFoundException('Paciente não encontrado.');
    }

    const novaConsulta = await this.consultaRepository.criarConsulta({
      medicoId,
      pacienteId,
      agendadoPorId,
      dataHoraInicio,
      dataHoraFim,
      observacoes,
      status: StatusConsulta.AGENDADA,
      hospitalId,
    });

    return { consulta: novaConsulta };
  }

  async obterConsultaPorId(id: string) {
    return this.consultaRepository.obterConsultaPorId(id);
  }

  async obterConsultasPorMedicoId(medicoId: string) {
    return this.consultaRepository.obterConsultasPorMedicoId(medicoId);
  }

  async obterConsultasPorPacienteId(pacienteId: string) {
    return this.consultaRepository.obterConsultasPorPacienteId(pacienteId);
  }

  async obterConsultasPorHospitalId(hospitalId: string) {
    return this.consultaRepository.obterConsultasPorHospitalId(hospitalId);
  }

  async atualizarConsulta(
    id: string,
    hospitalId: string,
    dadosAtualizados: Partial<ConsultaDados>,
  ) {
    const consultaExistente =
      await this.consultaRepository.obterConsultaPorId(id);

    if (!consultaExistente) {
      throw new NotFoundException('Consulta não encontrada.');
    }
    if (consultaExistente.hospitalId !== hospitalId) {
      throw new ForbiddenException(
        'Acesso negado. Consulta pertence a outra unidade.',
      );
    }

    if (dadosAtualizados.medicoId || dadosAtualizados.pacienteId) {
      throw new BadRequestException(
        'Médico ou paciente não podem ser alterados após agendamento.',
      );
    }

    if (
      consultaExistente.status === 'REALIZADA' &&
      dadosAtualizados.status === 'AGENDADA'
    ) {
      throw new BadRequestException(
        'Não é possível reverter uma consulta realizada.',
      );
    }

    if (dadosAtualizados.dataHoraInicio) {
      const medicoComDetalhes =
        await this.usuarioRepository.buscarMedicoPorIdComDetalhes(
          consultaExistente.medicoId,
        );

      const duracaoMinutos =
        (medicoComDetalhes as Medico).duracaoConsulta || 30;

      const novaDataHoraInicio = new Date(dadosAtualizados.dataHoraInicio);
      const novaDataHoraFim = this.calcularHorarioFim(
        novaDataHoraInicio,
        duracaoMinutos,
      );
      const novoDiaSemanaNome = novaDataHoraInicio
        .toLocaleString('en-US', { weekday: 'long' })
        .toUpperCase();
      const novoDiaSemanaEnum = this.mapDiaSemana(novoDiaSemanaNome);

      const agendaConfig = await this.agendaService.buscarPorMedicoEDia(
        consultaExistente.medicoId,
        novoDiaSemanaEnum,
      );

      if (!agendaConfig) {
        throw new BadRequestException(
          `O médico não possui horário de trabalho configurado para ${novoDiaSemanaEnum}.`,
        );
      }

      const consultaConflito =
        await this.consultaRepository.buscarConflitoDeHorario(
          consultaExistente.medicoId,
          novaDataHoraInicio,
          novaDataHoraFim,
          id,
        );

      if (consultaConflito) {
        throw new BadRequestException(
          'O novo horário se sobrepõe a uma consulta já agendada.',
        );
      }

      dadosAtualizados.dataHoraFim = novaDataHoraFim;
      dadosAtualizados.dataHoraInicio = novaDataHoraInicio;
    }

    return this.consultaRepository.atualizarConsulta(id, dadosAtualizados);
  }

  async deletarConsulta(id: string) {
    return this.consultaRepository.deletarConsulta(id);
  }
}
