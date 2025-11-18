import { Injectable } from '@nestjs/common';
import { UsuarioRepository } from './repositories/usuario.repository';
import { CreateDiretorDto } from './dtos/diretor.dto';
import { CreateMedicoDto } from './dtos/medico.dto';
import { UsuarioJaExisteError } from 'src/erros/usuario-ja-existe.error';
import * as bcrypt from 'bcryptjs';
import { Cargo, Prisma, Usuario } from '@prisma/client';
import { CreateSecretarioDto } from './dtos/secretario.dto';
import { CrmJaExisteError } from 'src/erros/crm-ja-existe.error';

@Injectable()
export class UsuarioService {
  constructor(private readonly usuarioRepository: UsuarioRepository) {}

  private stripSenha(usuario: Usuario) {
    const { senha: _senha, ...usuarioSemSenha } = usuario;
    return usuarioSemSenha;
  }

  async criarDiretor(diretor: CreateDiretorDto, tx?: Prisma.TransactionClient) {
    const usuarioExiste = await this.usuarioRepository.buscarPorEmail(
      diretor.email,
    );
    if (usuarioExiste) {
      throw new UsuarioJaExisteError();
    }

    const senhaHash = await bcrypt.hash(diretor.senha, 7);

    const usuario = await this.usuarioRepository.criarUsuario(
      {
        ...diretor,
        senha: senhaHash,
        cargo: 'DIRETOR',
        ativo: true,
      },
      tx,
    );

    await this.usuarioRepository.criarDiretor(usuario.id, tx);

    const { senha: _senha, ...usuarioCriado } = usuario;

    return { usuario: usuarioCriado };
  }

  async criarMedico(medico: CreateMedicoDto, tx?: Prisma.TransactionClient) {
    const usuarioExiste = await this.usuarioRepository.buscarPorEmail(
      medico.email,
    );
    if (usuarioExiste) {
      throw new UsuarioJaExisteError();
    }

    const crmExiste = await this.usuarioRepository.buscarPorCrm(
      medico.crm
    );
    if (crmExiste) {
      throw new CrmJaExisteError();
    }

    const senhaHash = await bcrypt.hash(medico.senha, 7);

    const {
      crm,
      valorConsulta,
      duracaoConsulta,
      especialidadeId,
      ...dadosUsuario
    } = medico;

    const usuario = await this.usuarioRepository.criarUsuario(
      {
        ...dadosUsuario,
        senha: senhaHash,
        cargo: 'MEDICO',
        ativo: true,
      },
      tx
    );

    await this.usuarioRepository.criarMedico(usuario.id,
      {
        crm,
        valorConsulta: valorConsulta || 0.0,
        duracaoConsulta: duracaoConsulta || 30,
        especialidadeId,
      },
      tx
    );

    const { senha: _senha, ...usuarioCriado } = usuario;

    return { usuario: usuarioCriado };
  }

  async criarSecretario(secretario: CreateSecretarioDto) {
    const usuarioExiste = await this.usuarioRepository.buscarPorEmail(
      secretario.email,
    );

    if (usuarioExiste) {
      throw new UsuarioJaExisteError();
    }

    const senhaHash = await bcrypt.hash(secretario.senha, 7);

    const usuario = await this.usuarioRepository.criarUsuario({
      ...secretario,
      senha: senhaHash,
      cargo: 'SECRETARIO',
      ativo: true,
    });

    await this.usuarioRepository.criarSecretario(usuario.id);

    const { senha: _senha, ...usuarioCriado } = usuario;

    return { usuario: usuarioCriado };
  }

  async obterUsuarios() {
    const usuarios = await this.usuarioRepository.obterUsuarios();
    return usuarios.map((usuario) => this.stripSenha(usuario));
  }

  async obterSecretarios() {
    const usuarios = await this.usuarioRepository.obterUsuariosPorCargo(
      Cargo.SECRETARIO,
    );
    return usuarios.map((usuario) => this.stripSenha(usuario));
  }

  async obterDiretores() {
    const usuarios = await this.usuarioRepository.obterUsuariosPorCargo(
      Cargo.DIRETOR,
    );
    return usuarios.map((usuario) => this.stripSenha(usuario));
  }

  async obterMedicos() {
    const usuarios = await this.usuarioRepository.obterUsuariosPorCargo(
      Cargo.MEDICO,
    );
    return usuarios.map((usuario) => this.stripSenha(usuario));
  }
}
