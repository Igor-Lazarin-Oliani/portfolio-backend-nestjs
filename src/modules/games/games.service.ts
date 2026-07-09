import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Game } from './entities/game.entity';
import { CreateGameDto } from './dto/create-game.dto';

@Injectable()
export class GamesService {
  constructor(
    @InjectRepository(Game)
    private readonly gamesRepository: Repository<Game>,
  ) {}

  async create(createGameDto: CreateGameDto): Promise<Game> {
    const game = this.gamesRepository.create({
      ...createGameDto,
      rating: 0,
    });
    return this.gamesRepository.save(game);
  }

  async findAll(): Promise<Game[]> {
    return this.gamesRepository.find();
  }

  async findOne(id: string): Promise<Game> {
    const game = await this.gamesRepository.findOne({ where: { id } });
    if (!game) throw new NotFoundException('Jogo não encontrado');
    return game;
  }

  async updateRating(gameId: string, ratings: number[]): Promise<Game> {
    const game = await this.findOne(gameId);

    if (ratings.length === 0) {
      game.rating = 0;
    } else {
      const sum = ratings.reduce((acc, curr) => acc + curr, 0);
      game.rating = Math.round((sum / ratings.length) * 10) / 10;
    }

    return this.gamesRepository.save(game);
  }
}
