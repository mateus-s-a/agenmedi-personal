import { Injectable } from '@nestjs/common';
import { PacienteParaCriar, PacienteRepository } from './paciente.repository';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreatePacienteDto } from '../dto/paciente.dto';
import { Paciente } from '@prisma/client';

@Injectable()
export class PrismaPacienteRepository implements PacienteRepository {
  constructor(private readonly prisma: PrismaService) {}

  async criarPaciente(pacienteData: CreatePacienteDto): Promise<Paciente> {
    return this.prisma.paciente.create({ data: pacienteData });
  }

  async buscarPorCpf(cpf: string): Promise<Paciente | null> {
    return this.prisma.paciente.findUnique({ where: { cpf } });
  }

  async buscarPorId(id: string): Promise<Paciente | null> {
    return this.prisma.paciente.findUnique({ where: { id } });
  }

  async atualizarPaciente(
    id: string,
    dadosAtualizados: Partial<PacienteParaCriar>,
  ): Promise<Paciente> {
    return this.prisma.paciente.update({
      where: { id },
      data: dadosAtualizados,
    });
  }

  async listarPacientesPorHospital(hospitalId: string): Promise<Paciente[]> {
    return this.prisma.paciente.findMany({ where: { hospitalId } });
  }

  async listarPacientesPorMedico(medicoId: string): Promise<Paciente[]> {
    return this.prisma.paciente.findMany({
      where: {
        consultas: {
          some: { medicoId },
        },
      },
    });
  }
}
