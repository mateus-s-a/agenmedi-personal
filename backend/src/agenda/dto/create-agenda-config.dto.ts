import {
  IsString,
  IsNotEmpty,
  IsEnum,
  Matches,
  IsOptional,
} from 'class-validator';
import { DiaSemana } from '@prisma/client'; // Importe o enum DiaSemana

// Regex simples para formato HH:mm
const HH_MM_REGEX = /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/;

export class CreateAgendaConfigDto {
  @IsNotEmpty({ message: 'O ID do médico é obrigatório.' })
  @IsString({ message: 'O ID do médico deve ser uma string (UUID).' })
  medicoId: string;

  @IsEnum(DiaSemana, {
    message: 'O dia da semana deve ser um valor válido (SEGUNDA, TERCA, etc.).',
  })
  diaSemana: DiaSemana;

  @IsNotEmpty({ message: 'O horário de início é obrigatório.' })
  @Matches(HH_MM_REGEX, {
    message: 'O horário de início deve estar no formato HH:mm.',
  })
  horarioInicio: string;

  @IsNotEmpty({ message: 'O horário de fim é obrigatório.' })
  @Matches(HH_MM_REGEX, {
    message: 'O horário de fim deve estar no formato HH:mm.',
  })
  horarioFim: string;

  @IsOptional()
  @Matches(HH_MM_REGEX, {
    message: 'O horário de almoço de início deve estar no formato HH:mm.',
  })
  almocoInicio?: string;

  @IsOptional()
  @Matches(HH_MM_REGEX, {
    message: 'O horário de almoço de fim deve estar no formato HH:mm.',
  })
  almocoFim?: string;
}
