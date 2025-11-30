import {
  Controller,
  Post,
  Body,
  UseGuards,
  Req,
  HttpCode,
  HttpStatus,
  ForbiddenException,
  Get,
  Query,
  Patch,
  Param,
} from '@nestjs/common';
import { PacienteService } from './paciente.service';
import { CreatePacienteDto, PacienteResponseDto } from './dto/paciente.dto';
import { Roles } from 'src/auth/decorators/roles.decorator';
import { Cargo } from '@prisma/client';
import { RolesGuard } from 'src/auth/guards/roles.guard';
import { AuthGuard } from '@nestjs/passport';
import {
  ApiTags,
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiResponse,
} from '@nestjs/swagger';

@ApiTags('Pacientes')
@ApiBearerAuth()
@Controller('pacientes')
@UseGuards(AuthGuard('jwt'), RolesGuard)
@Roles(Cargo.SECRETARIO)
export class PacienteController {
  constructor(private readonly pacienteService: PacienteService) {}

  @HttpCode(HttpStatus.CREATED)
  @ApiCreatedResponse({
    description: 'Paciente criado com sucesso.',
  })
  @Post()
  async criar(@Body() createPacienteDto: CreatePacienteDto, @Req() req: any) {
    const secretarioId = req.user.perfilId;
    const hospitalId = req.user.hospitalId;

    if (!secretarioId) {
      throw new ForbiddenException(
        'Perfil de Secretário não encontrado ou não está vinculado ao seu usuário.',
      );
    }

    return this.pacienteService.criarPaciente(
      createPacienteDto,
      secretarioId,
      hospitalId,
    );
  }

  @HttpCode(HttpStatus.OK)
  @ApiResponse({
    description: 'Lista pacientes do hospital.',
    type: [PacienteResponseDto],
  })
  @Roles(Cargo.SECRETARIO, Cargo.MEDICO, Cargo.DIRETOR)
  @Get()
  async listarPacientes(@Req() req: any) {
    const cargo = req.user.cargo;
    const perfilId = req.user.perfilId;
    const hospitalId = req.user.hospitalId;
    return this.pacienteService.listarPacientes(hospitalId, cargo, perfilId);
  }

  @HttpCode(HttpStatus.OK)
  @ApiResponse({
    description: 'Busca paciente por CPF.',
    type: PacienteResponseDto,
  })
  @Get('buscar-por-cpf')
  async buscarPacientePorCpf(@Query('cpf') cpf: string, @Req() req: any) {
    const hospitalId = req.user.hospitalId;
    return this.pacienteService.buscarPacientePorCpf(cpf, hospitalId);
  }

  @HttpCode(HttpStatus.OK)
  @ApiResponse({
    description: 'Paciente atualizado com sucesso.',
    type: PacienteResponseDto,
  })
  @Patch(':id')
  async atualizarPaciente(
    @Param('id') id: string,
    @Body() dadosAtualizados: Partial<CreatePacienteDto>,
  ) {
    return this.pacienteService.atualizarPaciente(id, dadosAtualizados);
  }
}
