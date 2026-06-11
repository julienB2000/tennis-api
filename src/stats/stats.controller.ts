import { Controller, Get } from '@nestjs/common';
import type { StatsResult } from './stats.service';
import { StatsService } from './stats.service';

@Controller('stats')
export class StatsController {
  constructor(private readonly statsService: StatsService) {}

  @Get()
  getStats(): StatsResult {
    return this.statsService.getStats();
  }
}
