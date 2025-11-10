import { Test, TestingModule } from '@nestjs/testing';
import { UsuarioService } from '../usuario.service';
import { UsuarioRepository } from '../repositories/usuario.repository';
import { MockUsuarioRepository } from '../repositories/mock-usuario.repository';
import { CreateMedicoDto } from '../dtos/medico.dto';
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

  /*** TESTES - Criar Médico ***/
  describe('criarMedico', () => {
    it('deve criar um médico com todos os dados', async () => {
      const medicoData: CreateMedicoDto = {
        nome: 'Dr. Joao Silva',
        email: 'joao.silva@medicos.com',
        senha: '123456',
        cpf: '44444444444',
        crm: 'CRM67890',
        valorConsulta: 200.5,
        duracaoConsulta: 60,
        telefone: '11888888888',
        genero: 'M',
      };

      const resultado = await service.criarMedico(medicoData);

      expect(resultado.usuario.nome).toBe('Dr. Joao Silva');
      expect(resultado.usuario.cargo).toBe('MEDICO');

      const medico = await repository.buscarPorCrm('CRM67890');
      expect(medico).toBeTruthy();
      expect(medico?.valorConsulta).toBe(200.5);
      expect(medico?.duracaoConsulta).toBe(60);
    });

    it('deve definir valores padrão para médico', async () => {
      const medicoMinimo: CreateMedicoDto = {
        nome: 'Dra. Maria Minimo',
        email: 'maria.minimo@medicos.com',
        senha: '123456',
        cpf: '55555555555',
        crm: 'CRM99999',
      };

      await service.criarMedico(medicoMinimo);

      const medico = await repository.buscarPorCrm('CRM99999');
      expect(medico?.valorConsulta).toBe(0.0);
      expect(medico?.duracaoConsulta).toBe(30);
    });

    it('deve lançar erro para email duplicado', async () => {
      const medicoExistente: CreateMedicoDto = {
        nome: 'Dra. Ana Existente',
        email: 'email.duplicado@medicos.com',
        senha: '123456',
        cpf: '88888888888',
        crm: 'CRM11111',
      };
      await service.criarMedico(medicoExistente);

      const novoMedicoComEmailDuplicado: CreateMedicoDto = {
        nome: 'Dra. Beatriz Copia',
        email: 'email.duplicado@medicos.com',
        senha: '123456',
        cpf: '77777777777',
        crm: 'CRM01010',
      };

      await expect(
        service.criarMedico(novoMedicoComEmailDuplicado),
      ).rejects.toThrow(UsuarioJaExisteError);
    });
  });
});
