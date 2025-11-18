import { IsEmail, IsOptional, IsString, MinLength, IsNumber, Min } from "class-validator";

export class CreateMedicoDto {
  @IsString()
  nome: string;

  @IsEmail()
  email: string;

  @IsString()
  @MinLength(4)
  senha: string;

  @IsString()
  @IsOptional()
  telefone?: string;

  @IsString()
  @MinLength(11)
  cpf: string;

  @IsOptional()
  @IsString()
  genero?: string;

  @IsOptional()
  @IsString()
  hospitalId?: string;

  @IsString()
  @MinLength(10)
  crm: string;

  @IsOptional()
  @IsNumber()
  @Min(0)
  valorConsulta?: number;

  @IsOptional()
  @IsNumber()
  @Min(1)
  duracaoConsulta?: number;

  @IsOptional()
  @IsString()
  especialidadeId?: string;
}