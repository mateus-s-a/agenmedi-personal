import { Injectable } from '@nestjs/common';
import { Cargo, Prisma, Usuario } from '@prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';
import {
  UsuarioRepository,
  CreateUsuarioInput,
  CreateMedicoInput,
  MedicoWithUser,
  PerfilId,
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

  async buscarPerfilId(
    usuarioId: string,
    cargo: Cargo,
  ): Promise<PerfilId | null> {
    const client = this.prisma;
    let perfil: { id: string } | null = null;

    if (cargo === Cargo.SECRETARIO) {
      perfil = await client.secretario.findUnique({
        where: { usuarioId },
        select: { id: true },
      });
    } else if (cargo === Cargo.MEDICO) {
      perfil = await client.medico.findUnique({
        where: { usuarioId },
        select: { id: true },
      });
    } else if (cargo === Cargo.DIRETOR) {
      perfil = await client.diretor.findUnique({
        where: { usuarioId },
        select: { id: true },
      });
    }

    if (perfil) {
      return { id: perfil.id };
    }
    return null;
  }

  async obterUsuarios(hospitalId: string): Promise<Usuario[]> {
    return this.prisma.usuario.findMany({
      where: { hospitalId },
    });
  }

  async obterUsuariosPorCargo(
    cargo: Cargo,
    hospitalId: string,
  ): Promise<Usuario[]> {
    return this.prisma.usuario.findMany({
      where: { cargo, hospitalId },
    });
  }

  async obterMedicosComDetalhes(hospitalId: string): Promise<MedicoWithUser[]> {
    return this.prisma.medico.findMany({
      include: { usuario: true },
      where: { usuario: { cargo: Cargo.MEDICO, hospitalId } },
    });
  }

  buscarMedicoPorIdComDetalhes(id: string): Promise<MedicoWithUser | null> {
    return this.prisma.medico.findUnique({
      where: { id },
      include: { usuario: true },
    });
  }

  async deletarUsuario(id: string): Promise<void> {
    await this.prisma.usuario.delete({
      where: { id },
    });
  }
}
