import { Module } from '@nestjs/common';
import { PacienteController } from './paciente.controller';
import { PacienteService } from './paciente.service';
import { PrismaPacienteRepository } from './repositories/prisma-paciente-repository';
import { PacienteRepository } from './repositories/paciente.repository';

@Module({
  controllers: [PacienteController],
  providers: [
    PacienteService,
    { provide: PacienteRepository, useClass: PrismaPacienteRepository },
  ],
  exports: [PacienteService, PacienteRepository],
})
export class PacienteModule {}
