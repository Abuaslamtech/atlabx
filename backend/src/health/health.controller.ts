import { Controller, Get } from '@nestjs/common'

@Controller('health')
export class HealthController {
  @Get()
  check() {
    return {
      ok: true,
      service: 'atlabx-backend',
      timestamp: new Date().toISOString(),
    }
  }
}
