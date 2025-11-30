import {
  IsString,
  IsEmail,
  IsOptional,
  IsDateString,
  IsNotEmpty,
} from 'class-validator';

export class CreatePacienteDto {
  @IsNotEmpty({ message: 'O nome é obrigatório.' })
  @IsString({ message: 'O nome deve ser uma string.' })
  nome: string;

  @IsNotEmpty({ message: 'O email é obrigatório.' })
  @IsEmail({}, { message: 'O e-mail deve ser um endereço de e-mail válido.' })
  email: string;

  @IsNotEmpty({ message: 'O CPF é obrigatório.' })
  @IsString({ message: 'O CPF deve ser uma string.' })
  cpf: string;

  @IsOptional()
  @IsString({ message: 'O telefone deve ser uma string.' })
  telefone?: string;

  @IsOptional()
  @IsString({ message: 'O gênero deve ser uma string.' })
  genero?: string;

  @IsDateString(
    {},
    { message: 'A data de nascimento deve ser uma data válida.' },
  )
  dataNascimento: string;
}

export class PacienteResponseDto {
  id: string;
  nome: string;
  email: string;
  cpf: string;
  telefone: string | null;
  genero: string | null;
  cadastradoPorSecretarioId: string | null;
  dataNascimento: Date | null;
  dataCadastro: Date;
  hospitalId: string | null;
}
