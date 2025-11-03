import { Module } from '@nestjs/common';
import { CadastroService } from './cadastro.service';
import { CadastroController } from './cadastro.controller';
import { UsuarioService } from 'src/usuario/usuario.service';
import { UsuarioRepository } from 'src/usuario/repositories/usuario.repository';
import { PrismaUsuarioRepository } from 'src/usuario/repositories/prisma-usuario.repository';
import { HospitalModule } from 'src/hospital/hospital.module';
import { UsuarioModule } from 'src/usuario/usuario.module';

@Module({
  imports: [HospitalModule, UsuarioModule],
  controllers: [CadastroController],
  providers: [
    CadastroService,
    UsuarioService,
    {
      provide: UsuarioRepository,
      useClass: PrismaUsuarioRepository,
    },
  ]
})
export class CadastroModule {}
