import { Injectable } from '@nestjs/common';
import { CreateHospitalInput, HospitalRepository } from './hospital.repository';
import { Hospital } from '@prisma/client';

@Injectable()
export class InMemoryHospitalRepository implements HospitalRepository {
  public items: Hospital[] = [];

  async criarHospital(data: CreateHospitalInput): Promise<Hospital> {
    const novoHospital: Hospital = {
      ...data,
      id: `hosp-${String(this.items.length + 1)}`,
      criadoEm: new Date(),
      atualizadoEm: new Date(),
    };

    this.items.push(novoHospital);
    return novoHospital;
  }

  async obterHospitalPorId(id: string): Promise<Hospital | null> {
    return this.items.find((h) => h.id === id) || null;
  }

  async buscarPorEmail(email: string): Promise<Hospital | null> {
    return this.items.find((h) => h.email === email) || null;
  }

  limpar(): void {
    this.items = [];
  }
}
