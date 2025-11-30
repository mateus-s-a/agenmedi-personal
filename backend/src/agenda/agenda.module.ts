import { Module } from '@nestjs/common';
import { AgendaController } from './agenda.controller';
import { AgendaService } from './agenda.service';
import { PrismaAgendaRepository } from './repositories/prisma-agenda.repository';
import { AgendaRepository } from './repositories/agenda.repository';

@Module({
  controllers: [AgendaController],
  providers: [
    AgendaService,
    { provide: AgendaRepository, useClass: PrismaAgendaRepository },
  ],
  exports: [AgendaService, AgendaRepository],
})

export class AgendaModule {}
