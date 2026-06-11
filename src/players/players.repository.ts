import { Injectable, OnModuleInit } from '@nestjs/common';
import { Player } from './interfaces/player.interface';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

@Injectable()
export class PlayersRepository implements OnModuleInit {
  private players: Player[] = [];

  onModuleInit() {
    const raw = readFileSync(
      join(process.cwd(), 'data', 'headtohead.json'),
      'utf-8',
    );
    this.players = JSON.parse(raw).players;
  }

  findAll(): Player[] {
    return this.players;
  }

  findById(id: number): Player | undefined {
    return this.players.find((p) => p.id === id);
  }

  save(player: Player): Player {
    this.players.push(player);
    return player;
  }
}
