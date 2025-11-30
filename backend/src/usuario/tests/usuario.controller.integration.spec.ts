import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ExecutionContext } from '@nestjs/common';
import request from 'supertest';
import { UsuarioController } from '../usuario.controller';
import { UsuarioService } from '../usuario.service';
import { UsuarioRepository } from '../repositories/usuario.repository';
import { InMemoryUsuarioRepository } from '../repositories/in-memory-usuario.repository';
import { Cargo } from '@prisma/client';
import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from 'src/auth/guards/roles.guard';

describe('UsuarioController (Integration)', () => {
  let app: INestApplication;
  let repo: InMemoryUsuarioRepository;

  beforeAll(async () => {
    repo = new InMemoryUsuarioRepository();

    const moduleRef: TestingModule = await Test.createTestingModule({
      controllers: [UsuarioController],
      providers: [
        UsuarioService,
        {
          provide: UsuarioRepository,
          useValue: repo,
        },
      ],
    })
      .overrideGuard(AuthGuard('jwt' as any))
      .useValue({
        canActivate: (context: ExecutionContext) => {
          const req = context.switchToHttp().getRequest();
          req.user = {
            id: 'fake-user',
            email: 'diretor@example.com',
            cargo: Cargo.DIRETOR,
            hospitalId: 'hospital-1',
          };
          return true;
        },
      })
      .overrideGuard(RolesGuard)
      .useValue({
        canActivate: () => true,
      })
      .compile();

    app = moduleRef.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  // -------------------------------------------------------------
  // TESTE: Criar Diretor
  // -------------------------------------------------------------
  it('POST /usuarios/diretor → deve criar um diretor', async () => {
    const dto = {
      nome: 'Matheus',
      email: 'matheus@example.com',
      senha: '123456',
      cpf: '12345678900',
      genero: 'MASCULINO',
      hospitalId: 'hospital-1',
    };

    const response = await request(app.getHttpServer())
      .post('/usuarios/diretor')
      .send(dto)
      .expect(201);

    expect(response.body).toHaveProperty('usuario');
    expect(response.body.usuario.nome).toBe('Matheus');
    expect(response.body.usuario.email).toBe('matheus@example.com');
    expect(response.body.usuario.cargo).toBe(Cargo.DIRETOR);
  });

  // -------------------------------------------------------------
  // TESTE: E-mail duplicado
  // -------------------------------------------------------------
  it('POST /usuarios/diretor → deve falhar ao criar diretor com email duplicado', async () => {
    const dto = {
      nome: 'Diretor 2',
      email: 'matheus@example.com',
      senha: '123456',
      cpf: '99999999999',
      genero: 'MASCULINO',
      hospitalId: 'hospital-1',
    };

    const response = await request(app.getHttpServer())
      .post('/usuarios/diretor')
      .send(dto)
      .expect(409);

    expect(response.body.message).toBeDefined();
  });

  // -------------------------------------------------------------
  // TESTE: Listar usuários do hospital (rota exige auth + roles)
  // -------------------------------------------------------------
  it('GET /usuarios → deve listar usuários do hospital', async () => {
    // adiciona um usuário extra direto no repositório
    await repo.criarUsuario({
      nome: 'Outro',
      email: 'outro@example.com',
      senha: '123',
      cpf: '55555555555',
      cargo: Cargo.DIRETOR,
      ativo: true,
      hospitalId: 'hospital-1',
    });

    const response = await request(app.getHttpServer())
      .get('/usuarios')
      .set('Authorization', 'Bearer fake-jwt') // opcional, só pra ficar bonito
      .expect(200);

    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body.length).toBeGreaterThanOrEqual(1);
  });
});
