import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { Player } from '../players/interfaces/player.interface';
import { PlayersService } from '../players/players.service';
import { StatsService } from './stats.service';

const makePlayer = (
  weight: number,
  height: number,
  last: number[],
  countryCode: string,
): Player =>
  ({
    id: 1,
    firstname: 'Test',
    lastname: 'Player',
    shortname: 'T.P.',
    sex: 'M',
    country: { code: countryCode, picture: '' },
    picture: '',
    data: { rank: 1, points: 0, weight, height, age: 25, last },
  }) as Player;

describe('StatsService', () => {
  let service: StatsService;
  let playersService: PlayersService;

  beforeEach(() => {
    playersService = { findAll: vi.fn() } as unknown as PlayersService;
    service = new StatsService(playersService);
  });

  describe('calculateWinRatio', () => {
    it('should return 0.6 for 3 wins out of 5 games', () => {
      const player = makePlayer(80000, 180, [1, 1, 1, 0, 0], 'SRB');
      expect(service.calculateWinRatio(player)).toBe(0.6);
    });
  });

  describe('calculateBMI', () => {
    it('should correctly convert grams and cm — 80kg / 1.80m²', () => {
      const player = makePlayer(80000, 180, [], 'SRB');
      expect(service.calculateBMI(player)).toBeCloseTo(24.69, 2);
    });
  });

  describe('getStats — medianHeight', () => {
    it('should return the middle value for an odd number of players', () => {
      const players = [
        makePlayer(70000, 190, [1], 'SRB'),
        makePlayer(70000, 170, [1], 'SRB'),
        makePlayer(70000, 180, [1], 'SRB'),
      ];
      vi.mocked(playersService.findAll).mockReturnValue(players);
      expect(service.getStats().medianHeight).toBe(180);
    });

    it('should return the average of the two middle values for an even number of players', () => {
      const players = [
        makePlayer(70000, 190, [1], 'SRB'),
        makePlayer(70000, 185, [1], 'SRB'),
        makePlayer(70000, 170, [1], 'SRB'),
        makePlayer(70000, 180, [1], 'SRB'),
      ];
      vi.mocked(playersService.findAll).mockReturnValue(players);
      expect(service.getStats().medianHeight).toBe(182.5);
    });
  });

  describe('getStats — bestCountry', () => {
    it('should return the country with the highest average win ratio', () => {
      const players = [
        makePlayer(70000, 180, [1, 1, 1, 1, 0], 'SRB'),
        makePlayer(70000, 180, [1, 0, 0, 0, 0], 'ESP'),
      ];
      vi.mocked(playersService.findAll).mockReturnValue(players);
      expect(service.getStats().bestCountry).toBe('SRB');
    });
  });
});
