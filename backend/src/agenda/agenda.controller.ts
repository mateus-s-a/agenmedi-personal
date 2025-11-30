import {
  Controller,
  Post,
  Body,
  Get,
  Param,
  Patch,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { AgendaService } from './agenda.service';
import { CreateAgendaConfigDto } from './dto/create-agenda-config.dto';
import { UpdateAgendaConfigDto } from './dto/update-agenda-config.dto';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from 'src/auth/guards/roles.guard';
import { Roles } from 'src/auth/decorators/roles.decorator';
import { Cargo } from '@prisma/client';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';

@ApiTags('Agenda')
@ApiBearerAuth()
@Controller('agendas')
@UseGuards(AuthGuard('jwt'), RolesGuard)
export class AgendaController {
  constructor(private readonly agendaService: AgendaService) {}

  @Post()
  @Roles(Cargo.DIRETOR, Cargo.MEDICO)
  create(@Body() createAgendaDto: CreateAgendaConfigDto) {
    return this.agendaService.create(createAgendaDto);
  }

  @Get(':medicoId')
  @Roles(Cargo.DIRETOR, Cargo.SECRETARIO, Cargo.MEDICO)
  findAllByMedico(@Param('medicoId') medicoId: string) {
    return this.agendaService.findAllByMedico(medicoId);
  }

  @Patch(':id')
  @Roles(Cargo.DIRETOR, Cargo.MEDICO)
  update(
    @Param('id') id: string,
    @Body() updateAgendaDto: UpdateAgendaConfigDto,
  ) {
    return this.agendaService.update(id, updateAgendaDto);
  }

  @Delete(':id')
  @Roles(Cargo.DIRETOR, Cargo.MEDICO)
  remove(@Param('id') id: string) {
    return this.agendaService.remove(id);
  }
}
