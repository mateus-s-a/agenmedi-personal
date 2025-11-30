import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class LoginDto {
  @IsEmail({}, { message: 'Email deve  ter um formato válido.' })
  @IsNotEmpty({ message: 'Email é obrigatório.' })
  email: string;

  @IsString()
  @IsNotEmpty({ message: 'Senha é obrigatória.' })
  senha: string;
}

export class LoginResponseDto {
  access_token: string;
  user: {
    id: string;
    nome: string;
    email: string;
    cargo: string;
    hospitalId?: string;
    perfilId?: string | null;
  };
}
