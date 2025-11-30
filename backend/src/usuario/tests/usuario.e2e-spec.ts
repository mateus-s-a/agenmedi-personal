import { Test } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from '../../app.module';
import { UsuarioModule } from '../usuario.module';

describe('App E2E', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule, UsuarioModule],
    }).compile();

    app = moduleRef.createNestApplication();

    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('/auth/login (POST) → deve gerar JWT', async () => {
    const body = {
      email: 'diretor@gmail.com',
      senha: '123456',
    };

    const response = await request(app.getHttpServer())
      .post('/auth/login')
      .send(body)
      .expect(200);

    expect(response.body).toHaveProperty('access_token');
  });

  it('/usuarios (GET) → deve retornar 401 se não enviar token', async () => {
    await request(app.getHttpServer()).get('/usuarios').expect(401);
  });

  it('/usuarios (GET) → deve retornar lista quando enviar token válido', async () => {
    const { body: login } = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ email: 'admin@example.com', senha: '123456' })
      .expect(200);

    const response = await request(app.getHttpServer())
      .get('/usuarios')
      .set('Authorization', `Bearer ${login.access_token}`)
      .expect(200);

    expect(Array.isArray(response.body)).toBe(true);
  });
});
