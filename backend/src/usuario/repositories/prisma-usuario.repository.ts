import { Injectable } from '@nestjs/common';
import { Cargo, Prisma, Usuario } from '@prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';
import {
  UsuarioRepository,
  CreateUsuarioInput,
  CreateMedicoInput,
  MedicoWithUser,
} from './usuario.repository';

@Injectable()
export class PrismaUsuarioRepository extends UsuarioRepository {
  constructor(private readonly prisma: PrismaService) {
    super();
  }

  async criarUsuario(
    data: CreateUsuarioInput,
    tx?: Prisma.TransactionClient,
  ): Promise<Usuario> {
    const client = tx ?? this.prisma;
    return client.usuario.create({ data });
  }

  async criarDiretor(
    usuarioId: string,
    tx?: Prisma.TransactionClient,
  ): Promise<void> {
    const client = tx ?? this.prisma;
    await client.diretor.create({ data: { usuarioId } });
  }

  async criarSecretario(
    usuarioId: string,
    tx?: Prisma.TransactionClient,
  ): Promise<void> {
    const client = tx ?? this.prisma;
    await client.secretario.create({ data: { usuarioId } });
  }

  async criarMedico(
    usuarioId: string,
    dadosMedico: CreateMedicoInput,
    tx?: Prisma.TransactionClient,
  ): Promise<void> {
    const client = tx ?? this.prisma;
    await client.medico.create({
      data: {
        usuarioId,
        ...dadosMedico,
      },
    });
  }

  async buscarPorEmail(email: string): Promise<Usuario | null> {
    return this.prisma.usuario.findUnique({
      where: { email },
    });
  }

  async buscarPorCrm(crm: string): Promise<MedicoWithUser | null> {
    return this.prisma.medico.findUnique({
      where: { crm },
      include: { usuario: true },
    });
  }

  async obterUsuarios(): Promise<Usuario[]> {
    return this.prisma.usuario.findMany();
  }

  async obterUsuariosPorCargo(cargo: Cargo): Promise<Usuario[]> {
    return this.prisma.usuario.findMany({
      where: { cargo },
    });
  }

  async buscarPorId(usuarioId: string): Promise<Usuario | null> {
    return this.prisma.usuario.findUnique({
      where: { id: usuarioId },
    });
  }

  async deletarUsuario(
    usuarioId: string,
    tx?: Prisma.TransactionClient,
  ): Promise<void> {
    const client = tx ?? this.prisma;

    await client.usuario.delete({
      where: { id: usuarioId },
    });
  }
}
