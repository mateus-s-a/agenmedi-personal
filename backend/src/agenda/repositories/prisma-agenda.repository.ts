import { Injectable, ConflictException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { AgendaRepository, AgendaConfigData } from './agenda.repository';
import { AgendaConfig, DiaSemana } from '@prisma/client';

@Injectable()
export class PrismaAgendaRepository implements AgendaRepository {
  constructor(private readonly prisma: PrismaService) {}

  async criarConfig(data: AgendaConfigData): Promise<AgendaConfig> {
    // 1. Verificar se já existe uma configuração para este médico neste dia
    const existente = await this.buscarConfigPorMedicoDia(
      data.medicoId,
      data.diaSemana,
    );

    if (existente) {
      throw new ConflictException(
        `O médico já tem um horário configurado para ${data.diaSemana}.`,
      );
    }

    // 2. Criar
    return this.prisma.agendaConfig.create({ data });
  }

  async buscarConfigPorMedicoDia(
    medicoId: string,
    diaSemana: DiaSemana,
  ): Promise<AgendaConfig | null> {
    return this.prisma.agendaConfig.findFirst({
      where: {
        medicoId,
        diaSemana: diaSemana,
      },
    });
  }

  async buscarTodasConfigPorMedico(medicoId: string): Promise<AgendaConfig[]> {
    return this.prisma.agendaConfig.findMany({
      where: { medicoId },
    });
  }

  async atualizarConfig(
    id: string,
    data: Partial<AgendaConfigData>,
  ): Promise<AgendaConfig> {
    return this.prisma.agendaConfig.update({
      where: { id },
      data,
    });
  }

  async removerConfig(id: string): Promise<void> {
    await this.prisma.agendaConfig.delete({ where: { id } });
  }
}
