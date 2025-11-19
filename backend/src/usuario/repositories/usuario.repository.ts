import { Cargo, Prisma, Usuario } from '@prisma/client';

export type CreateUsuarioInput = {
  nome: string;
  email: string;
  senha: string;
  cpf: string;
  telefone?: string;
  genero?: string;
  hospitalId?: string;
  cargo: Cargo;
  ativo: boolean;
};

export type CreateMedicoInput = {
  crm: string;
  valorConsulta?: number;
  duracaoConsulta?: number;
  especialidadeId?: string;
};

export type MedicoWithUser = {
  id: string;
  crm: string;
  valorConsulta: number | null;
  duracaoConsulta: number | null;
  especialidadeId?: string | null;
  usuarioId: string;
  usuario: Usuario;
};

export abstract class UsuarioRepository {
  abstract criarUsuario(
    data: CreateUsuarioInput,
    tx?: Prisma.TransactionClient,
  ): Promise<Usuario>;

  abstract criarDiretor(
    usuarioId: string,
    tx?: Prisma.TransactionClient,
  ): Promise<void>;

  abstract criarSecretario(
    usuarioId: string,
    tx?: Prisma.TransactionClient,
  ): Promise<void>;

  abstract criarMedico(
    usuarioId: string,
    dadosMedico: CreateMedicoInput,
    tx?: Prisma.TransactionClient,
  ): Promise<void>;

  abstract buscarPorEmail(email: string): Promise<Usuario | null>;
  abstract buscarPorCrm(crm: string): Promise<MedicoWithUser | null>;

  abstract obterUsuarios(): Promise<Usuario[]>;

  abstract obterUsuariosPorCargo(cargo: Cargo): Promise<Usuario[]>;

  abstract deletarUsuario(
    usuarioId: string,
    tx?: Prisma.TransactionClient
  ): Promise<void>;

  abstract buscarPorId(usuarioId: string): Promise<Usuario | null>;
}
