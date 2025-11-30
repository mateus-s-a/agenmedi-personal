import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { UsuarioRepository } from 'src/usuario/repositories/usuario.repository';
import { LoginDto, LoginResponseDto } from './dto/auth.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly usuarioRepository: UsuarioRepository,
    private readonly jwtService: JwtService,
  ) {}

  async login(loginDto: LoginDto): Promise<LoginResponseDto> {
    const { email, senha } = loginDto;

    const usuario = await this.usuarioRepository.buscarPorEmail(email);
    if (!usuario) {
      throw new UnauthorizedException('Email ou senha inválidos.');
    }

    if (!usuario.ativo) {
      throw new UnauthorizedException(
        'Usuário inativo. Contate o administrador.',
      );
    }

    const senhaValida = await bcrypt.compare(senha, usuario.senha);
    if (!senhaValida) {
      throw new UnauthorizedException('Email ou senha inválidos.');
    }

    const perfil = await this.usuarioRepository.buscarPerfilId(
      usuario.id,
      usuario.cargo,
    );

    const perfilId = perfil?.id || null;

    const payload = {
      sub: usuario.id,
      email: usuario.email,
      cargo: usuario.cargo,
      hospitalId: usuario.hospitalId,
      perfilId: perfilId,
    };
    const access_token = this.jwtService.sign(payload);

    return {
      access_token,
      user: {
        id: usuario.id,
        nome: usuario.nome,
        email: usuario.email,
        cargo: usuario.cargo,
        hospitalId: usuario.hospitalId,
        perfilId: perfilId,
      },
    };
  }

  async validateUser(payload: any) {
    const usuario = await this.usuarioRepository.buscarPorEmail(payload.email);
    if (usuario && usuario.ativo) {
      const { senha: _senha, ...result } = usuario;
      return result;
    }
    return null;
  }
}
