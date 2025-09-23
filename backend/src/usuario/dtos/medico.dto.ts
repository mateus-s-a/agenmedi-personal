import { IsEmail, IsOptional, IsString, MinLength, IsNumber, Min } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateMedicoDto {
  @ApiProperty({ description: 'Nome completo do médico' })
  @IsString()
  nome: string;

  @ApiProperty({ description: 'Email do médico' })
  @IsEmail()
  email: string;

  @ApiProperty({ description: 'Senha do médico', minLength: 5 })
  @IsString()
  @MinLength(5)
  senha: string;

  @ApiPropertyOptional({ description: 'Telefone do médico' })
  @IsString()
  @IsOptional()
  telefone?: string;

  @ApiProperty({ description: 'CPF do médico' })
  @IsString()
  cpf: string;

  @ApiPropertyOptional({ description: 'Gênero do médico' })
  @IsOptional()
  @IsString()
  genero?: string;

  @ApiPropertyOptional({ description: 'ID do hospital' })
  @IsOptional()
  @IsString()
  hospitalId?: string;

  @ApiProperty({ description: 'CRM do médico' })
  @IsString()
  crm: string;

  @ApiPropertyOptional({ description: 'Valor da consulta em reais', minimum: 0 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  valorConsulta?: number;

  @ApiPropertyOptional({ description: 'Duração da consulta em minutos', minimum: 1 })
  @IsOptional()
  @IsNumber()
  @Min(1)
  duracaoConsulta?: number;

  @ApiPropertyOptional({ description: 'ID da especialidade' })
  @IsOptional()
  @IsString()
  especialidadeId?: string;
}