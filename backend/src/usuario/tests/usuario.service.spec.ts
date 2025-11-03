import { Test, TestingModule } from '@nestjs/testing';
import { UsuarioService } from '../usuario.service';
import { UsuarioRepository } from '../repositories/usuario.repository';
import { MockUsuarioRepository } from '../repositories/mock-usuario.repository';
import { CreateDiretorDto } from '../dtos/diretor.dto';
import { CreateMedicoDto } from '../dtos/medico.dto';
import { UsuarioJaExisteError } from 'src/erros/usuario-ja-existe.error';
import { CrmJaExisteError } from 'src/erros/crm-ja-existe';

describe('UsuarioService', () => {
  let service: UsuarioService;
  let repository: MockUsuarioRepository;

  beforeEach(async () => {
    // Cria uma nova instância do mock para cada teste
    repository = new MockUsuarioRepository();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsuarioService,
        {
          provide: UsuarioRepository,
          useValue: repository, // Usa o mock ao invés da implementação real
        },
      ],
    }).compile();

    service = module.get<UsuarioService>(UsuarioService);

    afterEach(() => {
      // Limpa os dados do mock após cada teste
      repository.limpar();
    });

    

  });


  /*** TESTES ***/
  // Diretor
  describe('criarDiretor', () => {
    it('deve criar um diretor com sucesso', async () => {
      // Arrange
      const diretorData: CreateDiretorDto = {
        nome: 'Diretor6',
        email: 'diretor6@gmail.com',
        senha: '123456',
        cpf: '1234567891DT0',
        telefone: '11999999999',
        genero: 'M',
      };

      // Act
      const resultado = await service.criarDiretor(diretorData);

      // Assert
      expect(resultado.usuario.nome).toBe('Diretor6');
      expect(resultado.usuario.email).toBe('diretor6@gmail.com');
      expect(resultado.usuario.cargo).toBe('DIRETOR');
      expect(resultado.usuario.ativo).toBe(true);
      expect(resultado.usuario.senha).toBeUndefined();  // Senha não será retornada

      // Verifica se o usuário foi salvo no mock
      const usuarios = repository.obterUsuarios();
      expect(usuarios).toHaveLength(1);
      expect(usuarios[0].email).toBe('diretor6@gmail.com');
    });

    
    it('deve criptografar a senha antes de salvar', async () => {
      const diretorData: CreateDiretorDto = {
        nome: 'Diretor6',
        email: 'diretor6@gmail.com',
        senha: '123456',
        cpf: '1234567891DT0',
      };

      await service.criarDiretor(diretorData);

      const usuarios = repository.obterUsuarios();
      expect(usuarios[0].senha).not.toBe('123456');
      expect(usuarios[0].senha).toBeTruthy();       // Senha deve ser diferente (criptografada)
    });


    it('deve lançar erro ao tentar criar diretor com email existente', async () => {
      // Arrange
      const diretorData: CreateDiretorDto = {
        nome: 'Diretor6',
        email: 'diretor6@gmail.com',
        senha: '123456',
        cpf: '1234567891DT0',
      };

      await service.criarDiretor(diretorData);

      // Duplicado
      const diretorCopia: CreateDiretorDto = {
        nome: 'DiretorCópia',
        email: 'diretor6@gmail.com',
        senha: '123456',
        cpf: '1234567891DT0',
      };

      // Act & Assert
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


  
  /**
   * Nota para Equipe:
   * Aproveitei para fazer os mesmos testes para o Médico e em eventos mistos por igual
   */
  // Médico
  describe('criarMedico', () => {
    it('deve criar um médico com todos os dados', async () => {
      const medicoData: CreateMedicoDto = {
        nome: 'Medico02',
        email: 'medico02@gmail.com',
        senha: '123456',
        cpf: '44444444444',
        crm: 'CRM67890',
        valorConsulta: 200.50,
        duracaoConsulta: 60,
        telefone: '11888888888',
        genero: 'M',
      };

      const resultado = await service.criarMedico(medicoData);

      expect(resultado.usuario.nome).toBe('Medico02');
      expect(resultado.usuario.cargo).toBe('MEDICO');

      // Verifica se o médico foi criado corretamente
      const medico = await repository.buscarPorCrm('CRM67890');
      expect(medico).toBeTruthy();
      expect(medico?.valorConsulta).toBe(200.50);
      expect(medico?.duracaoConsulta).toBe(60);
    });


    it('deve definir valores padrão para médico', async () => {
      const medicoMinimo: CreateMedicoDto = {
        nome: 'MedicoMinimo',
        email: 'medicominimo@gmail.com',
        senha: '123456',
        cpf: '55555555555',
        crm: 'CRM99999',
      };

      await service.criarMedico(medicoMinimo);

      const medico = await repository.buscarPorCrm('CRM99999');
      expect(medico?.valorConsulta).toBe(0.0);  // Valor Padrão
      expect(medico?.duracaoConsulta).toBe(30); // Duração Padrão
    });


    it('deve lançar erro para CRM duplicado', async () => {
      // Cria primeiro médico original
      const medicoOriginal: CreateMedicoDto = {
        nome: 'MedicoOriginal01',
        email: 'medicooriginalCRM@gmail.com',
        senha: '123456',
        cpf: '66666666666',
        crm: 'CRM00000',
      };

      await service.criarMedico(medicoOriginal);

      // Tenta criar médico com CRM duplicado
      const medicoCopia: CreateMedicoDto = {
        nome: 'MedicoCopia01',
        email: 'medicocopiaCRM@gmail.com',
        senha: '123456',
        cpf: '77777777777',
        crm: 'CRM00000',    // CRM duplicado
      };

      await expect(service.criarMedico(medicoCopia)).rejects.toThrow(
        CrmJaExisteError,
      );
    });


    it('deve lançar erro para email duplicado', async () => {
      // Cria primeiro médico original
      const medicoOriginal: CreateMedicoDto = {
        nome: 'MedicoOriginal02',
        email: 'email@duplicado.com',
        senha: '123456',
        cpf: '88888888888',
        crm: 'CRM11111',
      };

      await service.criarMedico(medicoOriginal);

      // Tenta criar médico com CRM duplicado
      const medicoCopia: CreateMedicoDto = {
        nome: 'MedicoCopia02',
        email: 'email@duplicado.com',   // Email duplicado
        senha: '123456',
        cpf: '77777777777',
        crm: 'CRM01010',
      };

      await expect(service.criarMedico(medicoCopia)).rejects.toThrow(
        UsuarioJaExisteError,
      );
    });
  });



  // Cenários Mistos
  describe('cenários mistos', () => {
    it('deve permitir criar diretor e médico com emails diferentes', async () => {
      const diretor: CreateDiretorDto = {
        nome: 'Diretor Teste',
        email: 'diretor@test.com',
        senha: '123456',
        cpf: '11111111111',
      };

      const medico: CreateMedicoDto = {
        nome: 'Dr. Teste',
        email: 'medico@test.com',
        senha: '123456',
        cpf: '22222222222',
        crm: 'CRMTESTE',
      };

      await service.criarDiretor(diretor);
      await service.criarMedico(medico);

      const usuarios = repository.obterUsuarios();
      expect(usuarios).toHaveLength(2);

      const diretorCriado = usuarios.find(u => u.cargo === 'DIRETOR');
      const medicoCriado = usuarios.find(u => u.cargo === 'MEDICO');

      expect(diretorCriado).toBeTruthy();
      expect(medicoCriado).toBeTruthy();
    });


    it('deve manter dados isolados entre testes', async () => {
      // Verifica se o afterEach está funcionando
      const usuarios = repository.obterUsuarios();
      expect(usuarios).toHaveLength(0); // Deve estar vázio
    });
  });

  

  /**
   * Simular transação?
   */
});