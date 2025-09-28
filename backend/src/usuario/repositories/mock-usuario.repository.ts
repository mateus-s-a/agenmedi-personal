/**
 * Repository Mock para testes unitários
 */

import { Usuario, Cargo } from '@prisma/client';
import {
  UsuarioRepository,
  CreateUsuarioInput,
  CreateMedicoInput,
  MedicoWithUser
} from './usuario.repository';

export class MockUsuarioRepository extends UsuarioRepository {
  private usuarios: Usuario[] = [];
  private diretores: { id: string; usuarioId: string }[] = [];
  private medicos: (MedicoWithUser & { usuarioId: string })[] = [];

  async criarUsuario(data: CreateUsuarioInput): Promise<Usuario> {
    const usuario: Usuario = {
      id: `user-${Date.now()}`,
      nome: data.nome,
      email: data.email,
      senha: data.senha,
      cpf: data.cpf,
      telefone: data.telefone || null,
      cargo: data.cargo,
      ativo: data.ativo,
      genero: data.genero || null,
      hospitalId: data.hospitalId || null,
      criadoEm: new Date(),
      atualizadoEm: new Date(),
    };

    this.usuarios.push(usuario);
    return usuario;
  }

  async criarDiretor(usuarioId: string): Promise<void> {
    this.diretores.push({
      id: `dir-${Date.now()}`,
      usuarioId,
    });
  }

  async criarMedico(usuarioId: string, dadosMedico: CreateMedicoInput): Promise<void> {
    const usuario = this.usuarios.find(u => u.id === usuarioId);
    if (!usuario) throw new Error('Usuário não encontrado');

    const medico: MedicoWithUser = {
      id: `med-${Date.now()}`,
      usuarioId,
      crm: dadosMedico.crm,
      valorConsulta: dadosMedico.valorConsulta || 0.0,
      duracaoConsulta: dadosMedico.duracaoConsulta || 30,
      especialidadeId: dadosMedico.especialidadeId || null,
      usuario,
    };

    this.medicos.push(medico);
  }

  
  
  async buscarPorEmail(email: string): Promise<Usuario | null> {
    return this.usuarios.find(u => u.email === email) || null;
  }

  async buscarPorCrm(crm: string): Promise<MedicoWithUser | null> {
    return this.medicos.find(m => m.crm === crm) || null;
  }

  
  
  // Métodos auxiliares para testes
  limpar(): void {
    this.usuarios = [];
    this.diretores = [];
    this.medicos = [];
  }

  obterUsuarios(): Usuario[] {
    return [...this.usuarios];
  }
}
