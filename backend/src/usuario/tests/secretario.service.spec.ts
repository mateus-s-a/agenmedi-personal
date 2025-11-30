import { UsuarioService } from '../usuario.service';
import { InMemoryUsuarioRepository } from '../repositories/in-memory-usuario.repository';
import { CreateSecretarioDto } from '../dtos/secretario.dto';
import { UsuarioJaExisteError } from 'src/erros/usuario-ja-existe.error';

describe('UsuarioService', () => {
  let service: UsuarioService;
  let repository: InMemoryUsuarioRepository;

  beforeEach(async () => {
    repository = new InMemoryUsuarioRepository();
    service = new UsuarioService(repository);
  });

  afterEach(() => {
    repository.limpar();
  });

  /*** TESTES - Criar Secretário ***/
  describe('criarSecretario', () => {
    let secretarioData: CreateSecretarioDto;

    beforeEach(() => {
      secretarioData = {
        nome: 'Secretária Ana Silva',
        email: 'ana.silva@secretarios.com',
        senha: '123456',
        cpf: '11122233344',
        telefone: '65988887777',
        genero: 'F',
        hospitalId: 'hospital-123',
      };
    });

    it('deve criar um secretário com sucesso', async () => {
      // Act
      const resultado = await service.criarSecretario(secretarioData);

      // Assert
      expect(resultado.usuario.nome).toBe('Secretária Ana Silva');
      expect(resultado.usuario.email).toBe('ana.silva@secretarios.com');
      expect(resultado.usuario.cargo).toBe('SECRETARIO');
      expect(resultado.usuario.ativo).toBe(true);

      const usuarios = await repository.obterUsuarios(
        resultado.usuario.hospitalId,
      );
      const secretarios = repository.obterSecretarios();

      expect(usuarios).toHaveLength(1);
      expect(secretarios).toHaveLength(1);
      expect(usuarios[0].email).toBe('ana.silva@secretarios.com');
      expect(secretarios[0].usuarioId).toBe(usuarios[0].id);
    });

    it('deve criptografar a senha do secretário antes de salvar', async () => {
      await service.criarSecretario(secretarioData);

      const usuarios = await repository.obterUsuarios('hospital-123');
      expect(usuarios[0].senha).not.toBe('123456');
      expect(usuarios[0].senha).toBeTruthy();
    });

    it('deve lançar erro ao tentar criar secretário com email existente', async () => {
      await service.criarSecretario(secretarioData);

      const secretarioCopia: CreateSecretarioDto = {
        nome: 'Copia Ana',
        email: 'ana.silva@secretarios.com',
        senha: 'outrasenha',
        cpf: '99988877766',
      };

      await expect(service.criarSecretario(secretarioCopia)).rejects.toThrow(
        UsuarioJaExisteError,
      );

      expect(await repository.obterUsuarios('hospital-123')).toHaveLength(1);
      expect(repository.obterSecretarios()).toHaveLength(1);
    });
  });
});
