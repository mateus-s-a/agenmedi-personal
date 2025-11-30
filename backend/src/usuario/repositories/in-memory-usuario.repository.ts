import { Cargo, Usuario } from '@prisma/client';
import {
  UsuarioRepository,
  CreateUsuarioInput,
  CreateMedicoInput,
  MedicoWithUser,
  PerfilId,
} from './usuario.repository';

export class InMemoryUsuarioRepository extends UsuarioRepository {
  private usuarios: Usuario[] = [];
  private diretores: { id: string; usuarioId: string }[] = [];
  private secretarios: { id: string; usuarioId: string }[] = [];
  private medicos: (MedicoWithUser & { usuarioId: string })[] = [];

  // --- MÉTODOS DE CRIAÇÃO E BUSCA SIMPLES ---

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
    this.diretores.push({ id: `dir-${Date.now()}`, usuarioId });
  }

  async criarSecretario(usuarioId: string): Promise<void> {
    this.secretarios.push({ id: `sec-${Date.now()}`, usuarioId });
  }

  async criarMedico(
    usuarioId: string,
    dadosMedico: CreateMedicoInput,
  ): Promise<void> {
    const usuario = this.usuarios.find((u) => u.id === usuarioId);
    if (!usuario) return;

    const medico: MedicoWithUser = {
      id: `med-${Date.now()}`,
      usuarioId,
      crm: dadosMedico.crm,
      valorConsulta: dadosMedico.valorConsulta || 0.0,
      duracaoConsulta: dadosMedico.duracaoConsulta || 30,
      especialidade: dadosMedico.especialidade || null,
      usuario,
    } as MedicoWithUser;

    this.medicos.push(medico as MedicoWithUser & { usuarioId: string });
  }

  async buscarPorEmail(email: string): Promise<Usuario | null> {
    return this.usuarios.find((u) => u.email === email) || null;
  }

  async buscarPorCrm(crm: string): Promise<MedicoWithUser | null> {
    return this.medicos.find((m) => m.crm === crm) || null;
  }

  // --- MÉTODOS DE BUSCA E FILTRAGEM (GETs) ---

  async obterUsuarios(hospitalId: string): Promise<Usuario[]> {
    return this.usuarios.filter((u) => u.hospitalId === hospitalId);
  }

  async obterUsuariosPorCargo(
    cargo: Cargo,
    hospitalId: string,
  ): Promise<Usuario[]> {
    return this.usuarios.filter(
      (u) => u.hospitalId === hospitalId && u.cargo === cargo,
    );
  }

  async obterMedicosComDetalhes(hospitalId: string): Promise<MedicoWithUser[]> {
    return this.medicos.filter(
      (m) => m.usuario.hospitalId === hospitalId,
    ) as MedicoWithUser[];
  }

  // --- MÉTODOS DE PERFIL E DELEÇÃO ---

  async buscarPerfilId(
    usuarioId: string,
    cargo: Cargo,
  ): Promise<PerfilId | null> {
    let perfil: { id: string; usuarioId: string } | undefined;

    if (cargo === Cargo.SECRETARIO) {
      perfil = this.secretarios.find((s) => s.usuarioId === usuarioId);
    } else if (cargo === Cargo.MEDICO) {
      perfil = this.medicos.find((m) => m.usuarioId === usuarioId);
    } else if (cargo === Cargo.DIRETOR) {
      perfil = this.diretores.find((d) => d.usuarioId === usuarioId);
    }

    return perfil ? { id: perfil.id } : null;
  }

  async buscarMedicoPorIdComDetalhes(id: string): Promise<MedicoWithUser | null> {
    const medico = this.medicos.find((m) => m.usuario.id === id);
    return medico || null;
  }

  async deletarUsuario(id: string): Promise<void> {
    // Simulação da exclusão do usuário
    this.usuarios = this.usuarios.filter((u) => u.id !== id);

    // Simulação da exclusão em cascata
    this.diretores = this.diretores.filter((d) => d.usuarioId !== id);
    this.secretarios = this.secretarios.filter((s) => s.usuarioId !== id);
    this.medicos = this.medicos.filter((m) => m.usuarioId !== id);
  }

  // --- MÉTODOS AUXILIARES (PARA TESTES) ---

  limpar(): void {
    this.usuarios = [];
    this.diretores = [];
    this.medicos = [];
    this.secretarios = [];
  }

  // Métodos de visualização (podem ser úteis para assertions nos testes)
  obterSecretarios(): { id: string; usuarioId: string }[] {
    return [...this.secretarios];
  }

  obterDiretores(): { id: string; usuarioId: string }[] {
    return [...this.diretores];
  }
}