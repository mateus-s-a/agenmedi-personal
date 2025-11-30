import {
  IsEmail,
  IsOptional,
  IsString,
  MinLength,
  IsNumber,
  Min,
} from 'class-validator';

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
  especialidade?: string;
}

export class MedicoResponseDto {
  usuario: {
    nome: string;
    email: string;
    telefone: string;
    cpf: string;
    genero: string;
    hospitalId: string;
    id: string;
    cargo: string;
    ativo: boolean;
    criadoEm: Date;
    atualizadoEm: Date;
  };
  id: string;
  crm: string;
  valorConsulta: number | null;
  duracaoConsulta: number | null;
  especialidade: string | null;
  usuarioId: string;
}
