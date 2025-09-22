import { Injectable } from '@nestjs/common';
import { Hospital, Prisma } from '@prisma/client';
import { PrismaService } from 'src/prisma/prisma.service';

type CreateHospitalInput = {
  nome: string;
  rua: string;
  bairro: string;
  cidade: string;
  uf: string;
  telefone: string;
  email: string;
  cnpj: string;
};

@Injectable()
export class HospitalRepository {
  constructor(private readonly prisma: PrismaService) {}

  async criarHospital(
    data: CreateHospitalInput,
    tx?: Prisma.TransactionClient,
  ): Promise<Hospital> {
    const client = tx ?? this.prisma;
    return client.hospital.create({ data });
  }

  async buscarPorEmail(email: string): Promise<Hospital | null> {
    return this.prisma.hospital.findUnique({
      where: { email },
    });
  }
}
