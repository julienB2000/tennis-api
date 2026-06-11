import { Injectable } from '@nestjs/common';
import { Player } from '../players/interfaces/player.interface';
import { PlayersService } from '../players/players.service';

export interface StatsResult {
  bestCountry: string;
  averageBMI: number;
  medianHeight: number;
}

@Injectable()
export class StatsService {
  constructor(private readonly playersService: PlayersService) {}

  getStats(): StatsResult {
    const players = this.playersService.findAll();
    return {
      bestCountry: this.getBestCountry(players),
      averageBMI: this.getAverageBMI(players),
      medianHeight: this.getMedianHeight(players),
    };
  }

  calculateWinRatio(player: Player): number {
    return (
      player.data.last.reduce((a, b) => a + b, 0) / player.data.last.length
    );
  }

  calculateBMI(player: Player): number {
    const weightKg = player.data.weight / 1000;
    const heightM = player.data.height / 100;
    return weightKg / (heightM * heightM);
  }

  private getBestCountry(players: Player[]): string {
    const countryStats: Record<string, number[]> = {};
    players.forEach((p) => {
      const code = p.country.code;
      if (!countryStats[code]) countryStats[code] = [];
      countryStats[code].push(this.calculateWinRatio(p));
    });
    const bestCountry = Object.entries(countryStats)
      .map(([code, ratios]) => {
        const avgRatio = ratios.reduce((a, b) => a + b, 0) / ratios.length;
        return { country: code, ratio: avgRatio };
      })
      .sort((a, b) => b.ratio - a.ratio)[0];

    return bestCountry.country;
  }

  private getAverageBMI(players: Player[]): number {
    const sumBMI = players
      .map((p) => this.calculateBMI(p))
      .reduce((a, b) => a + b, 0);
    return sumBMI / players.length;
  }

  private getMedianHeight(players: Player[]): number {
    const sortedHeight = players
      .map((p) => p.data.height)
      .sort((a, b) => a - b);
    const mid = Math.floor(sortedHeight.length / 2);
    return players.length % 2 === 0
      ? (sortedHeight[mid - 1] + sortedHeight[mid]) / 2
      : sortedHeight[Math.floor(mid)];
  }
}
