import { Test, TestingModule } from '@nestjs/testing';
import { UsuarioService } from '../usuario.service';
import { UsuarioRepository } from '../repositories/usuario.repository';
import { MockUsuarioRepository } from '../repositories/mock-usuario.repository';
import { CreateSecretarioDto } from '../dtos/secretario.dto';
import { UsuarioJaExisteError } from 'src/erros/usuario-ja-existe.error';

describe('UsuarioService', () => {
  let service: UsuarioService;
  let repository: MockUsuarioRepository;

  beforeEach(async () => {
    repository = new MockUsuarioRepository();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsuarioService,
        {
          provide: UsuarioRepository,
          useValue: repository,
        },
      ],
    }).compile();

    service = module.get<UsuarioService>(UsuarioService);
  });

  afterEach(() => {
    repository.limpar();
  });

  /*** TESTES - Criar Secretário ***/
  describe('criarSecretario', () => {
    let secretarioData: CreateSecretarioDto;

    beforeEach(() => {
      // Arrange
      secretarioData = {
        nome: 'Secretária Ana Silva',
        email: 'ana.silva@secretarios.com',
        senha: '123456',
        cpf: '11122233344',
        telefone: '65988887777',
        genero: 'F',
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
      expect(resultado.usuario.senha).toBeUndefined();

      const usuarios = repository.obterUsuarios();
      const secretarios = repository.obterSecretarios();

      expect(usuarios).toHaveLength(1);
      expect(secretarios).toHaveLength(1);
      expect(usuarios[0].email).toBe('ana.silva@secretarios.com');
      expect(secretarios[0].usuarioId).toBe(usuarios[0].id);
    });

    it('deve criptografar a senha do secretário antes de salvar', async () => {
      await service.criarSecretario(secretarioData);

      const usuarios = repository.obterUsuarios();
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

      expect(repository.obterUsuarios()).toHaveLength(1);
      expect(repository.obterSecretarios()).toHaveLength(1);
    });
  });
});
