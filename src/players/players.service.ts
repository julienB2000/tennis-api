import { Injectable, NotFoundException } from '@nestjs/common';
import { CreatePlayerDto } from './dto/create-player.dto';
import { Player } from './interfaces/player.interface';
import { PlayersRepository } from './players.repository';

@Injectable()
export class PlayersService {
  constructor(private readonly playersRepository: PlayersRepository) {}

  findAll(): Player[] {
    return [...this.playersRepository.findAll()].sort(
      (a, b) => a.data.rank - b.data.rank,
    );
  }

  findById(id: number): Player {
    const player = this.playersRepository.findById(id);
    if (player) return player;
    throw new NotFoundException(`Player #${id} not found`);
  }

  create(dto: CreatePlayerDto): Player {
    const allPlayers = this.playersRepository.findAll();
    const maxId =
      allPlayers.length > 0 ? Math.max(...allPlayers.map((p) => p.id)) + 1 : 1;
    return this.playersRepository.save({ id: maxId, ...dto });
  }
}
