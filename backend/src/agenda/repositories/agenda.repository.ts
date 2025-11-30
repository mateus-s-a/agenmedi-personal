import { AgendaConfig, DiaSemana } from '@prisma/client';
import { CreateAgendaConfigDto } from '../dto/create-agenda-config.dto';

export type AgendaConfigData = CreateAgendaConfigDto;

export abstract class AgendaRepository {
  abstract criarConfig(data: AgendaConfigData): Promise<AgendaConfig>;
  abstract buscarConfigPorMedicoDia(
    medicoId: string,
    diaSemana: DiaSemana,
  ): Promise<AgendaConfig | null>;
  abstract buscarTodasConfigPorMedico(
    medicoId: string,
  ): Promise<AgendaConfig[]>;
  abstract atualizarConfig(
    id: string,
    data: Partial<AgendaConfigData>,
  ): Promise<AgendaConfig>;
  abstract removerConfig(id: string): Promise<void>;
}
