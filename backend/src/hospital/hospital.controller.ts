import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { HospitalService } from './hospital.service';
import { ApiCreatedResponse, ApiResponse, ApiTags } from '@nestjs/swagger';
import { CreateHospitalDto, HospitalResponseDto } from './dtos/hospital.dto';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from 'src/auth/guards/roles.guard';
import { Roles } from 'src/auth/decorators/roles.decorator';
import { Cargo } from '@prisma/client';

@ApiTags('Hospitais')
@Controller('hospitais')
export class HospitalController {
  constructor(private readonly hospitalService: HospitalService) {}

  @ApiCreatedResponse({
    description: 'Hospital criado com sucesso.',
    type: HospitalResponseDto,
  })
  @HttpCode(HttpStatus.CREATED)
  @Post()
  async criarHospital(@Body() hospitalData: CreateHospitalDto) {
    return this.hospitalService.criarHospital(hospitalData);
  }

  @ApiResponse({
    description: 'Hospital obtido com sucesso.',
    type: HospitalResponseDto,
  })
  @HttpCode(HttpStatus.OK)
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Cargo.DIRETOR, Cargo.MEDICO, Cargo.SECRETARIO)
  @Get('/meu-hospital')
  async obterHospitalPorEmail(@Req() req: any) {
    const hospitalId = req.user.hospitalId;
    return this.hospitalService.obterHospitalPorId(hospitalId);
  }
}
