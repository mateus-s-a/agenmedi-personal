import { Paciente } from '@prisma/client';

export type PacienteParaCriar = {
  nome: string;
  email: string;
  cpf: string;
  telefone?: string;
  genero?: string;
  dataNascimento: string;
  cadastradoPorSecretarioId: string;
  hospitalId: string;
};

export abstract class PacienteRepository {
  abstract criarPaciente(pacienteData: PacienteParaCriar): Promise<Paciente>;

  abstract buscarPorCpf(cpf: string): Promise<Paciente | null>;

  abstract buscarPorId(id: string): Promise<Paciente | null>;

  abstract atualizarPaciente(
    id: string,
    dadosAtualizados: Partial<PacienteParaCriar>,
  ): Promise<Paciente>;

  abstract listarPacientesPorHospital(
    hospitalId: string,
  ): Promise<Paciente[] | null>;

  abstract listarPacientesPorMedico(
    medicoId: string,
  ): Promise<Paciente[] | null>;
}
