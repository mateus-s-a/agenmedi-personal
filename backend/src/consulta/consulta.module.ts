import { Module } from '@nestjs/common';
import { ConsultaController } from './consulta.controller';
import { ConsultaService } from './consulta.service';
import { ConsultaRepository } from './repositories/consulta.repository';
import { PrismaConsultaRepository } from './repositories/prisma-consulta.repository';
import { AgendaModule } from 'src/agenda/agenda.module';
import { UsuarioModule } from 'src/usuario/usuario.module';
import { PacienteModule } from 'src/paciente/paciente.module';

@Module({
  imports: [AgendaModule, UsuarioModule, PacienteModule],
  controllers: [ConsultaController],
  providers: [
    ConsultaService,
    { provide: ConsultaRepository, useClass: PrismaConsultaRepository },
  ],
  exports: [ConsultaService, ConsultaRepository],
})
export class ConsultaModule {}
