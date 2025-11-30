import { UsuarioService } from '../usuario.service';
import { InMemoryUsuarioRepository } from '../repositories/in-memory-usuario.repository';
import { CreateDiretorDto } from '../dtos/diretor.dto';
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
        hospitalId: 'hospital-123',
      };

      // Act
      const resultado = await service.criarDiretor(diretorData);

      // Assert
      expect(resultado.usuario.nome).toBe('Diretor');
      expect(resultado.usuario.email).toBe('diretor@gmail.com');
      expect(resultado.usuario.cargo).toBe('DIRETOR');
      expect(resultado.usuario.ativo).toBe(true);

      const usuarios = await repository.obterUsuarios(
        resultado.usuario.hospitalId,
      );
      expect(usuarios).toHaveLength(1);
      expect(usuarios[0].email).toBe('diretor@gmail.com');
    });

    it('deve criptografar a senha antes de salvar', async () => {
      const diretorData: CreateDiretorDto = {
        nome: 'Diretor',
        email: 'diretor@gmail.com',
        senha: '123456',
        cpf: '1234567891DT0',
        hospitalId: 'hospital-123',
      };

      await service.criarDiretor(diretorData);

      const usuarios = await repository.obterUsuarios('hospital-123');
      expect(usuarios[0].senha).not.toBe('123456');
      expect(usuarios[0].senha).toBeTruthy();
    });

    it('deve lançar erro ao tentar criar diretor com email existente', async () => {
      const diretorData: CreateDiretorDto = {
        nome: 'Diretor',
        email: 'diretor@gmail.com',
        senha: '123456',
        cpf: '1234567891DT0',
        hospitalId: 'hospital-123',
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
      expect(await repository.obterUsuarios('hospital-123')).toHaveLength(1);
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
