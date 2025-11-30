import { Injectable } from '@nestjs/common';
import { ConsultaDados, ConsultaRepository } from './consulta.repository';
import { PrismaService } from 'src/prisma/prisma.service';
import { Consulta } from '@prisma/client';

@Injectable()
export class PrismaConsultaRepository implements ConsultaRepository {
  constructor(private readonly prisma: PrismaService) {}

  async buscarConflitoDeHorario(
    medicoId: string,
    inicio: Date,
    fim: Date,
    idConsulta?: string,
  ): Promise<Consulta | null> {
    return this.prisma.consulta.findFirst({
      where: {
        medicoId: medicoId,
        status: 'AGENDADA', // Apenas verificamos conflito com consultas ativas

        AND: [
          { dataHoraInicio: { lt: fim } }, // O início da nova deve ser ANTES do fim da existente
          { dataHoraFim: { gt: inicio } }, // O fim da nova deve ser DEPOIS do início da existente

          { id: { not: idConsulta } }, // Exclui a própria consulta em caso de atualização
        ],
      },
    });
  }

  async criarConsulta(data: ConsultaDados): Promise<Consulta> {
    return this.prisma.consulta.create({ data });
  }

  async obterConsultaPorId(id: string): Promise<Consulta | null> {
    return this.prisma.consulta.findUnique({ where: { id } });
  }
  async obterConsultasPorMedicoId(
    medicoId: string,
  ): Promise<Consulta[] | null> {
    return this.prisma.consulta.findMany({ where: { medicoId } });
  }
  async obterConsultasPorPacienteId(
    pacienteId: string,
  ): Promise<Consulta[] | null> {
    return this.prisma.consulta.findMany({ where: { pacienteId } });
  }
  async obterConsultasPorHospitalId(
    hospitalId: string,
  ): Promise<Consulta[] | null> {
    return this.prisma.consulta.findMany({ where: { hospitalId } });
  }

  async atualizarConsulta(
    id: string,
    dadosAtualizados: Partial<ConsultaDados>,
  ): Promise<Consulta> {
    return this.prisma.consulta.update({
      where: { id },
      data: dadosAtualizados,
    });
  }

  async deletarConsulta(id: string): Promise<void> {
    await this.prisma.consulta.delete({ where: { id } });
  }
}
