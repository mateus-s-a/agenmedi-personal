import { Controller, Get } from '@nestjs/common';
import { ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('Health')
@Controller('health')
export class HealthController {
  @ApiResponse({
    status: 200,
    description: 'Health check endpoint',
  })
  @Get()
  health() {
    return {
      status: 'Ok',
      timestamp: new Date().toISOString(),
    };
  }
}
