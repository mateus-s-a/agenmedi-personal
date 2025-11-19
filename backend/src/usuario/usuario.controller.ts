import {
  Controller,
  Post,
  Body,
  HttpCode,
  HttpStatus,
  UseGuards,
  Get,
  Delete,
  Param,
  Request,
} from '@nestjs/common';
import { UsuarioService } from './usuario.service';
import { CreateDiretorDto } from './dtos/diretor.dto';
import {
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiTags,
  ApiNotFoundResponse,
  ApiForbiddenResponse,
} from '@nestjs/swagger';
import { UsuarioResponseDto, UsuariosResponseDto } from './dtos/usuario.dto';
import { CreateSecretarioDto } from './dtos/secretario.dto';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from 'src/auth/guards/roles.guard';
import { Roles } from 'src/auth/decorators/roles.decorator';
import { Cargo } from '@prisma/client';
import { CreateMedicoDto } from './dtos/medico.dto';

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
  async obterUsuarios() {
    return this.usuarioService.obterUsuarios();
  }

  @ApiOkResponse({
    description: 'Lista todos os usuários com cargo de Diretor.',
    type: [UsuariosResponseDto],
  })
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Cargo.DIRETOR)
  @HttpCode(HttpStatus.OK)
  @Get('/diretores')
  async obterDiretores() {
    return this.usuarioService.obterDiretores();
  }

  @ApiOkResponse({
    description: 'Lista todos os usuários com cargo de Secretário.',
    type: [UsuariosResponseDto],
  })
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Cargo.DIRETOR, Cargo.SECRETARIO)
  @HttpCode(HttpStatus.OK)
  @Get('/secretarios')
  async obterSecretarios() {
    return this.usuarioService.obterSecretarios();
  }

  @ApiOkResponse({
    description: 'Lista todos os usuários com cargo de Médico.',
    type: [UsuariosResponseDto],
  })
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Cargo.DIRETOR, Cargo.SECRETARIO)
  @HttpCode(HttpStatus.OK)
  @Get('/medicos')
  async obterMedicos() {
    return this.usuarioService.obterMedicos();
  }

  @ApiOkResponse({
    description: 'Usuário deletado com sucesso.',
  })
  @ApiNotFoundResponse({ description: 'Usuário não encontrado.' })
  @ApiForbiddenResponse({ description: 'Operação não permitida.' })
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Cargo.DIRETOR, Cargo.SECRETARIO)
  @HttpCode(HttpStatus.OK)
  @Delete(':id')
  async deletarUsuario(
    @Param('id') usuarioId: string,
    @Request() req: any,
  ) {
    const cargoSolicitante = req.user.cargo;
    return this.usuarioService.deletarUsuario(usuarioId, cargoSolicitante);
  }
}
