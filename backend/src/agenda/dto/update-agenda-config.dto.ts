import { PartialType } from '@nestjs/mapped-types';
import { CreateAgendaConfigDto } from './create-agenda-config.dto';

export class UpdateAgendaConfigDto extends PartialType(CreateAgendaConfigDto) {}
