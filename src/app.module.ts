import { Module } from '@nestjs/common';
import { PlayersModule } from './players/players.module';
import { StatsModule } from './stats/stats.module';

@Module({
  imports: [PlayersModule, StatsModule],
})
export class AppModule {}
