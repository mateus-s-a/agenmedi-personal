import { Injectable } from '@nestjs/common';
import { UsuarioRepository } from './repositories/usuario.repository';
import { CreateDiretorDto } from './dtos/diretor.dto';
import { CreateMedicoDto } from './dtos/medico.dto';
import { UsuarioJaExisteError } from 'src/erros/usuario-ja-existe.error';
import { CrmJaExisteError } from 'src/erros/crm-ja-existe';
import * as bcrypt from 'bcryptjs';
import { Prisma } from '@prisma/client';

@Injectable()
export class UsuarioService {
  constructor(private readonly usuarioRepository: UsuarioRepository) {}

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

    // Remove senha do objeto retornado
    const { senha: _senha, ...usuarioCriado } = usuario; // TODO: resolver colisão de não retornar a senha com teste unitário `usuario.service.spec.ts`

    return { usuario: usuarioCriado };
  }

  // TODO: remover 'transaction - tx' posteriormente pois é irrelevante neste método
  async criarMedico(medico: CreateMedicoDto, tx?: Prisma.TransactionClient) {
    const usuarioExiste = await this.usuarioRepository.buscarPorEmail(
      medico.email,
    );
    if (usuarioExiste) {
      throw new UsuarioJaExisteError();
    }

    // Verifica se CRM do Médico já existe
    const crmExiste = await this.usuarioRepository.buscarPorCrm(medico.crm);
    if (crmExiste) {
      throw new CrmJaExisteError();
    }

    const senhaHash = await bcrypt.hash(medico.senha, 7);

    const { crm, valorConsulta, duracaoConsulta, especialidadeId, ...dadosUsuario } = medico;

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
        especialidadeId,
      },
      tx,
    );

    // Remove senha do objeto retornado
    const { senha: _senha, ...usuarioCriado } = usuario;

    return {usuario: usuarioCriado };
  }
}
