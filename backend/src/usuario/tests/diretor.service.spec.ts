import { Test, TestingModule } from '@nestjs/testing';
import { UsuarioService } from '../usuario.service';
import { UsuarioRepository } from '../repositories/usuario.repository';
import { MockUsuarioRepository } from '../repositories/mock-usuario.repository';
import { CreateDiretorDto } from '../dtos/diretor.dto';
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

  /*** TESTES ***/
  describe('criarDiretor', () => {
    it('deve criar um diretor com sucesso', async () => {
      // Arrange
      const diretorData: CreateDiretorDto = {
        nome: 'Diretor',
        email: 'diretor@gmail.com',
        senha: '123456',
        cpf: '1234567891DT0',
        telefone: '11999999999',
        genero: 'M',
      };

      // Act
      const resultado = await service.criarDiretor(diretorData);

      // Assert
      expect(resultado.usuario.nome).toBe('Diretor');
      expect(resultado.usuario.email).toBe('diretor@gmail.com');
      expect(resultado.usuario.cargo).toBe('DIRETOR');
      expect(resultado.usuario.ativo).toBe(true);
      expect(resultado.usuario.senha).toBeUndefined();

      const usuarios = repository.obterUsuarios();
      expect(usuarios).toHaveLength(1);
      expect(usuarios[0].email).toBe('diretor@gmail.com');
    });

    it('deve criptografar a senha antes de salvar', async () => {
      const diretorData: CreateDiretorDto = {
        nome: 'Diretor',
        email: 'diretor@gmail.com',
        senha: '123456',
        cpf: '1234567891DT0',
      };

      await service.criarDiretor(diretorData);

      const usuarios = repository.obterUsuarios();
      expect(usuarios[0].senha).not.toBe('123456');
      expect(usuarios[0].senha).toBeTruthy();
    });

    it('deve lançar erro ao tentar criar diretor com email existente', async () => {
      const diretorData: CreateDiretorDto = {
        nome: 'Diretor',
        email: 'diretor@gmail.com',
        senha: '123456',
        cpf: '1234567891DT0',
      };

      await service.criarDiretor(diretorData);

      const diretorCopia: CreateDiretorDto = {
        nome: 'DiretorCópia',
        email: 'diretor@gmail.com',
        senha: '123456',
        cpf: '1234567891DT0',
      };

      await expect(service.criarDiretor(diretorCopia)).rejects.toThrow(
        UsuarioJaExisteError,
      );

      // Verifica que apenas um usuário foi criado
      expect(repository.obterUsuarios()).toHaveLength(1);
    });

    it('deve definir valores padrão corretos', async () => {
      const diretorMinimo: CreateDiretorDto = {
        nome: 'DiretorMinimo',
        email: 'diretorminimo@gmail.com',
        senha: '123456',
        cpf: '33333333333',
      };

      const resultado = await service.criarDiretor(diretorMinimo);

      expect(resultado.usuario.ativo).toBe(true);
      expect(resultado.usuario.cargo).toBe('DIRETOR');
    });
  });
});
