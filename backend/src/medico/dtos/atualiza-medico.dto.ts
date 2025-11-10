import { IsString, IsOptional, IsNumber, Min, IsUUID, Matches } from 'class-validator';

export class AtualizaMedicoDto {
  @IsOptional()
  @IsString()
  @Matches(/^[0-9]{4,6}[-\/]?[A-Z]{2}$/, {
    message: 'CRM deve estar no formato: 123456-UF ou 123456/UF'
  })
  crm?: string;

  @IsOptional()
  @IsNumber()
  @Min(0)
  valorConsulta?: number;

  @IsOptional()
  @IsNumber()
  @Min(1)
  duracaoConsulta?: number;

  @IsOptional()
  @IsUUID('4')
  especialidadeId?: string;
}
