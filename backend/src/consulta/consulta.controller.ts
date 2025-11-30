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
  Param,
  Patch,
  Delete,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import {
  ApiTags,
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiResponse,
} from '@nestjs/swagger';
import { Cargo } from '@prisma/client';

import { ConsultaService } from './consulta.service';
import {
  ConsultaResponseDto,
  CreateConsultaDto,
  CreateConsultaResponseDto,
} from './dto/consulta.dto';
import { RolesGuard } from 'src/auth/guards/roles.guard';
import { Roles } from 'src/auth/decorators/roles.decorator';
import { ConsultaDados } from './repositories/consulta.repository';

@ApiTags('Consultas')
@ApiBearerAuth()
@Controller('consultas')
@UseGuards(AuthGuard('jwt'), RolesGuard)
export class ConsultaController {
  constructor(private readonly consultaService: ConsultaService) {}

  @ApiCreatedResponse({
    description: 'Consulta criada com sucesso.',
    type: CreateConsultaResponseDto,
  })
  @HttpCode(HttpStatus.CREATED)
  @Roles(Cargo.SECRETARIO)
  @Post()
  async criarConsulta(
    @Body() createConsultaDto: CreateConsultaDto,
    @Req() req: any,
  ) {
    const secretarioId = req.user.perfilId;
    const hospitalId = req.user.hospitalId;

    if (!secretarioId) {
      throw new ForbiddenException(
        'Perfil de Secretário não encontrado ou inativo.',
      );
    }
    return this.consultaService.criarConsulta(
      createConsultaDto,
      secretarioId,
      hospitalId,
    );
  }

  @ApiResponse({
    description: 'Consulta atualizada com sucesso.',
    type: ConsultaResponseDto,
  })
  @HttpCode(HttpStatus.OK)
  @Roles(Cargo.SECRETARIO)
  @Patch(':id')
  async atualizarConsulta(
    @Param('id') id: string,
    @Body() dadosAtualizados: Partial<ConsultaDados>,
    @Req() req: any,
  ) {
    const hospitalId = req.user.hospitalId;

    return this.consultaService.atualizarConsulta(
      id,
      hospitalId,
      dadosAtualizados,
    );
  }

  @ApiResponse({
    description: 'Lista de consultas retornada com sucesso.',
    type: [ConsultaResponseDto],
  })
  @HttpCode(HttpStatus.OK)
  @Roles(Cargo.DIRETOR, Cargo.SECRETARIO)
  @Get()
  async obterTodasConsultas(@Req() req: any) {
    const hospitalId = req.user.hospitalId;
    return this.consultaService.obterConsultasPorHospitalId(hospitalId);
  }

  @ApiResponse({
    description: 'Consulta retornada com sucesso.',
    type: [ConsultaResponseDto],
  })
  @HttpCode(HttpStatus.OK)
  @Roles(Cargo.DIRETOR, Cargo.SECRETARIO, Cargo.MEDICO)
  @Get(':id')
  async obterConsultaPorId(@Param('id') id: string) {
    return this.consultaService.obterConsultaPorId(id);
  }

  @ApiResponse({
    description: 'Lista de consultas do médico retornada com sucesso.',
    type: [ConsultaResponseDto],
  })
  @HttpCode(HttpStatus.OK)
  @Roles(Cargo.DIRETOR, Cargo.SECRETARIO, Cargo.MEDICO)
  @Get('/por-medico/:medicoId')
  async obterConsultasPorMedico(@Param('medicoId') medicoId: string) {
    return this.consultaService.obterConsultasPorMedicoId(medicoId);
  }

  @ApiResponse({
    description: 'Lista de consultas do paciente retornada com sucesso.',
    type: [ConsultaResponseDto],
  })
  @HttpCode(HttpStatus.OK)
  @Roles(Cargo.SECRETARIO, Cargo.MEDICO)
  @Get('/por-paciente/:pacienteId')
  async obterConsultasPorPaciente(@Param('pacienteId') pacienteId: string) {
    return this.consultaService.obterConsultasPorPacienteId(pacienteId);
  }

  @ApiResponse({
    description: 'Consulta deletada com sucesso.',
  })
  @HttpCode(HttpStatus.OK)
  @Roles(Cargo.SECRETARIO)
  @Delete(':id')
  async deletarConsulta(@Param('id') id: string) {
    return this.consultaService.deletarConsulta(id);
  }
}
