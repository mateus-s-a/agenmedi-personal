import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { envSchema } from './env';
import { PrismaModule } from './prisma/prisma.module';
import { UsuarioModule } from './usuario/usuario.module';
import { HospitalModule } from './hospital/hospital.module';
import { CadastroModule } from './cadastro/cadastro.module';
import { AuthModule } from './auth/auth.module';
import { PacienteModule } from './paciente/paciente.module';
import { AgendaModule } from './agenda/agenda.module';
import { ConsultaModule } from './consulta/consulta.module';
import { HealthModule } from './health/health.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      validate: (env) => envSchema.parse(env),
      isGlobal: true,
    }),
    PrismaModule,
    UsuarioModule,
    HospitalModule,
    CadastroModule,
    AuthModule,
    PacienteModule,
    AgendaModule,
    ConsultaModule,
    HealthModule,
  ],
})
export class AppModule {}
