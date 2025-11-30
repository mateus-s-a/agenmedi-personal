import { StatusConsulta } from '@prisma/client';
import {
  IsDateString,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
} from 'class-validator';

export class CreateConsultaDto {
  @IsNotEmpty()
  @IsUUID()
  medicoId: string;

  @IsNotEmpty()
  @IsUUID()
  pacienteId: string;

  @IsNotEmpty()
  @IsDateString()
  dataHoraInicio: string;

  @IsOptional()
  @IsString()
  observacoes?: string;
}

export class CreateConsultaResponseDto {
  consulta: {
    hospitalId: string | null;
    medicoId: string;
    pacienteId: string;
    dataHoraInicio: Date;
    observacoes: string | null;
    id: string;
    criadoEm: Date;
    atualizadoEm: Date;
    dataHoraFim: Date;
    status: StatusConsulta;
    agendadoPorId: string | null;
  };
}

export class ConsultaResponseDto {
  medicoId: string;
  pacienteId: string;
  dataHoraInicio: Date;
  observacoes: string | null;
  id: string;
  dataHoraFim: Date;
  status: StatusConsulta;
  agendadoPorId: string | null;
  criadoEm: Date;
  atualizadoEm: Date;
  hospitalId: string | null;
}
