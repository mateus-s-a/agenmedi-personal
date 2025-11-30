import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PacienteRepository } from './repositories/paciente.repository';
import { CreatePacienteDto } from './dto/paciente.dto';
import { Cargo } from '@prisma/client';

@Injectable()
export class PacienteService {
  constructor(private readonly pacienteRepository: PacienteRepository) {}

  async criarPaciente(
    pacienteData: CreatePacienteDto,
    cadastradoPorSecretarioId: string,
    hospitalId: string,
  ) {
    const pacienteExiste = await this.pacienteRepository.buscarPorCpf(
      pacienteData.cpf,
    );

    if (pacienteExiste) {
      throw new ConflictException('Paciente com este email já existe.');
    }

    return {
      paciente: await this.pacienteRepository.criarPaciente({
        ...pacienteData,
        cadastradoPorSecretarioId,
        hospitalId,
      }),
    };
  }

  async atualizarPaciente(
    id: string,
    dadosAtualizados: Partial<CreatePacienteDto>,
  ) {
    const paciente = await this.pacienteRepository.buscarPorId(id);

    if (!paciente) {
      throw new NotFoundException('Paciente não encontrado.');
    }

    return this.pacienteRepository.atualizarPaciente(id, dadosAtualizados);
  }

  async listarPacientes(hospitalId: string, cargo: Cargo, perfilId: string) {
    if (cargo === Cargo.SECRETARIO || cargo === Cargo.DIRETOR) {
      return this.pacienteRepository.listarPacientesPorHospital(hospitalId);
    }

    if (cargo === Cargo.MEDICO) {
      if (!perfilId) return [];
      return this.pacienteRepository.listarPacientesPorMedico(perfilId);
    }

    return [];
  }

  async buscarPacientePorCpf(cpf: string, hospitalId: string) {
    const paciente = await this.pacienteRepository.buscarPorCpf(cpf);

    if (!paciente) {
      throw new NotFoundException('Paciente não encontrado.');
    }

    if (paciente.hospitalId !== hospitalId) {
      throw new NotFoundException('Paciente não encontrado.');
    }

    return paciente;
  }
}
