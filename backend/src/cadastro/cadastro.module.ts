import { Module } from '@nestjs/common';
import { CadastroService } from './cadastro.service';
import { CadastroController } from './cadastro.controller';
import { UsuarioService } from 'src/usuario/usuario.service';
import { HospitalService } from 'src/hospital/hospital.service';
import { UsuarioRepository } from 'src/usuario/usuario.repository';
import { HospitalRepository } from 'src/hospital/hospital.repository';

@Module({
  controllers: [CadastroController],
  providers: [
    CadastroService,
    UsuarioService,
    UsuarioRepository,
    HospitalService,
    HospitalRepository,
  ],
})
export class CadastroModule {}
