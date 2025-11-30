import {
  Controller,
  Post,
  Body,
  HttpCode,
  HttpStatus,
  UseGuards,
  Get,
  Req,
  Delete,
  Param,
} from '@nestjs/common';
import { UsuarioService } from './usuario.service';
import { CreateDiretorDto } from './dtos/diretor.dto';
import {
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiTags,
} from '@nestjs/swagger';
import { UsuarioResponseDto, UsuariosResponseDto } from './dtos/usuario.dto';
import { CreateSecretarioDto } from './dtos/secretario.dto';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from 'src/auth/guards/roles.guard';
import { Roles } from 'src/auth/decorators/roles.decorator';
import { Cargo } from '@prisma/client';
import { CreateMedicoDto, MedicoResponseDto } from './dtos/medico.dto';

@ApiTags('Usuários')
@Controller('usuarios')
export class UsuarioController {
  constructor(private readonly usuarioService: UsuarioService) {}

  @ApiCreatedResponse({
    description: 'Diretor criado com sucesso.',
    type: UsuarioResponseDto,
  })
  @ApiConflictResponse({ description: 'E-mail ou CPF já em uso.' })
  @HttpCode(HttpStatus.CREATED)
  @Post('/diretor')
  async criarDiretor(@Body() diretorData: CreateDiretorDto) {
    return this.usuarioService.criarDiretor(diretorData);
  }

  @ApiCreatedResponse({
    description: 'Secretario criado com sucesso.',
    type: UsuarioResponseDto,
  })
  @ApiConflictResponse({ description: 'E-mail ou CPF já em uso.' })
  @HttpCode(HttpStatus.CREATED)
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Cargo.DIRETOR)
  @Post('/secretario')
  async criarSecretario(@Body() secretarioData: CreateSecretarioDto) {
    return this.usuarioService.criarSecretario(secretarioData);
  }

  @ApiCreatedResponse({
    description: 'Médico criado com sucesso.',
    type: UsuarioResponseDto,
  })
  @ApiConflictResponse({ description: 'E-mail, CPF ou CRM já em uso.' })
  @HttpCode(HttpStatus.CREATED)
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Cargo.DIRETOR)
  @Post('/medico')
  async criarMedico(@Body() medicoData: CreateMedicoDto) {
    return this.usuarioService.criarMedico(medicoData);
  }

  @ApiOkResponse({
    description: 'Lista todos os usuários.',
    type: [UsuariosResponseDto],
  })
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Cargo.DIRETOR)
  @HttpCode(HttpStatus.OK)
  @Get()
  async obterUsuarios(@Req() req: any) {
    const hospitalId = req.user.hospitalId;
    return this.usuarioService.obterUsuarios(hospitalId);
  }

  @ApiOkResponse({
    description: 'Lista todos os usuários com cargo de Diretor.',
    type: [UsuariosResponseDto],
  })
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Cargo.DIRETOR)
  @HttpCode(HttpStatus.OK)
  @Get('/diretores')
  async obterDiretores(@Req() req: any) {
    const hospitalId = req.user.hospitalId;
    return this.usuarioService.obterDiretores(hospitalId);
  }

  @ApiOkResponse({
    description: 'Lista todos os usuários com cargo de Secretário.',
    type: [UsuariosResponseDto],
  })
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Cargo.DIRETOR, Cargo.SECRETARIO)
  @HttpCode(HttpStatus.OK)
  @Get('/secretarios')
  async obterSecretarios(@Req() req: any) {
    const hospitalId = req.user.hospitalId;
    return this.usuarioService.obterSecretarios(hospitalId);
  }

  @ApiOkResponse({
    description: 'Lista todos os usuários com cargo de Médico.',
    type: [MedicoResponseDto],
  })
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Cargo.DIRETOR, Cargo.SECRETARIO)
  @HttpCode(HttpStatus.OK)
  @Get('/medicos')
  async obterMedicos(@Req() req: any) {
    const hospitalId = req.user.hospitalId;
    return this.usuarioService.obterMedicos(hospitalId);
  }

  @Delete(':id')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Cargo.DIRETOR)
  @HttpCode(HttpStatus.NO_CONTENT)
  async deletarUsuario(@Param('id') id: string) {
    await this.usuarioService.deletarUsuario(id);
  }
}
