import { Injectable, BadRequestException } from '@nestjs/common';
import { CreateAgendaConfigDto } from './dto/create-agenda-config.dto';
import { UpdateAgendaConfigDto } from './dto/update-agenda-config.dto';
import { AgendaRepository } from './repositories/agenda.repository';

@Injectable()
export class AgendaService {
  constructor(private readonly agendaRepository: AgendaRepository) {}

  /**
   * @param inicio Horário HH:mm
   * @param fim Horário HH:mm
   * @returns boolean
   */
  private isValidTimeRange(inicio: string, fim: string): boolean {
    const timeToMinutes = (time: string) => {
      const [hours, minutes] = time.split(':').map(Number);
      return hours * 60 + minutes;
    };
    return timeToMinutes(fim) > timeToMinutes(inicio);
  }

  async create(createAgendaDto: CreateAgendaConfigDto) {
    if (
      !this.isValidTimeRange(
        createAgendaDto.horarioInicio,
        createAgendaDto.horarioFim,
      )
    ) {
      throw new BadRequestException(
        'O horário de fim deve ser posterior ao horário de início.',
      );
    }

    if (createAgendaDto.almocoInicio && createAgendaDto.almocoFim) {
      if (
        !this.isValidTimeRange(
          createAgendaDto.almocoInicio,
          createAgendaDto.almocoFim,
        )
      ) {
        throw new BadRequestException(
          'O horário de fim do almoço deve ser posterior ao início.',
        );
      }
    }

    return this.agendaRepository.criarConfig(createAgendaDto);
  }

  // --- Métodos de Leitura/Atualização ---

  async findAllByMedico(medicoId: string) {
    return this.agendaRepository.buscarTodasConfigPorMedico(medicoId);
  }

  async buscarPorMedicoEDia(medicoId: string, diaSemana: string) {
    return this.agendaRepository.buscarConfigPorMedicoDia(
      medicoId,
      diaSemana as any,
    );
  }

  async update(id: string, updateAgendaDto: UpdateAgendaConfigDto) {
    if (updateAgendaDto.horarioInicio && updateAgendaDto.horarioFim) {
      if (
        !this.isValidTimeRange(
          updateAgendaDto.horarioInicio,
          updateAgendaDto.horarioFim,
        )
      ) {
        throw new BadRequestException(
          'O novo horário de fim deve ser posterior ao novo horário de início.',
        );
      }
    }
    return this.agendaRepository.atualizarConfig(id, updateAgendaDto);
  }

  async remove(id: string) {
    await this.agendaRepository.removerConfig(id);
  }
}
