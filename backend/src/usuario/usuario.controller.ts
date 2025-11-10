import {
  Controller,
  Post,
  Body,
  HttpCode,
  HttpStatus,
  UseGuards,
} from '@nestjs/common';
import { UsuarioService } from './usuario.service';
import { CreateDiretorDto } from './dtos/diretor.dto';
import {
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiTags,
} from '@nestjs/swagger';
import { UsuarioResponseDto } from './dtos/usuario.dto';
import { CreateSecretarioDto } from './dtos/secretario.dto';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from 'src/auth/guards/roles.guard';
import { Roles } from 'src/auth/decorators/roles.decorator';
import { Cargo } from '@prisma/client';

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
}
