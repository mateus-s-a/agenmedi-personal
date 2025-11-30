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

    const crmExiste = await this.usuarioRepository.buscarPorCrm(medico.crm);
    if (crmExiste) {
      throw new CrmJaExisteError();
    }

    const senhaHash = await bcrypt.hash(medico.senha, 7);

    const {
      crm,
      valorConsulta,
      duracaoConsulta,
      especialidade,
      ...dadosUsuario
    } = medico;

    const usuario = await this.usuarioRepository.criarUsuario(
      {
        ...dadosUsuario,
        senha: senhaHash,
        cargo: 'MEDICO',
        ativo: true,
      },
      tx,
    );

    await this.usuarioRepository.criarMedico(
      usuario.id,
      {
        crm,
        valorConsulta: valorConsulta || 0.0,
        duracaoConsulta: duracaoConsulta || 30,
        especialidade,
      },
      tx,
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

  async obterUsuarios(hospitalId: string) {
    const usuarios = await this.usuarioRepository.obterUsuarios(hospitalId);
    return usuarios.map((usuario) => this.stripSenha(usuario));
  }

  async obterSecretarios(hospitalId: string) {
    const usuarios = await this.usuarioRepository.obterUsuariosPorCargo(
      Cargo.SECRETARIO,
      hospitalId,
    );
    return usuarios.map((usuario) => this.stripSenha(usuario));
  }

  async obterDiretores(hospitalId: string) {
    const usuarios = await this.usuarioRepository.obterUsuariosPorCargo(
      Cargo.DIRETOR,
      hospitalId,
    );
    return usuarios.map((usuario) => this.stripSenha(usuario));
  }

  async obterMedicos(hospitalId: string) {
    const medicosComUsuario =
      await this.usuarioRepository.obterMedicosComDetalhes(hospitalId);

    return medicosComUsuario.map((medico) => {
      const usuarioLimpo = this.stripSenha(medico.usuario);

      return {
        ...medico,
        usuario: usuarioLimpo,
      };
    });
  }

  async deletarUsuario(id: string) {
    await this.usuarioRepository.deletarUsuario(id);
  }
}
