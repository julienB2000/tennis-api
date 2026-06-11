import { Module } from '@nestjs/common';
import { PlayersModule } from '../players/players.module';
import { StatsController } from './stats.controller';
import { StatsService } from './stats.service';

@Module({
  imports: [PlayersModule],
  controllers: [StatsController],
  providers: [StatsService],
})
export class StatsModule {}
