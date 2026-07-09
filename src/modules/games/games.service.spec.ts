import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { GamesService } from './games.service';
import { Game } from './entities/game.entity';
import { NotFoundException } from '@nestjs/common';

const mockGame: Game = {
  id: 'game-123',
  title: 'The Witcher 3',
  genre: 'RPG',
  rating: 0,
  reviews: [],
};

const mockRepository = {
  create: jest.fn().mockReturnValue(mockGame),
  save: jest.fn().mockImplementation((game) => Promise.resolve(game)),
  find: jest.fn().mockResolvedValue([mockGame]),
  findOne: jest.fn(),
};

describe('GamesService', () => {
  let service: GamesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        GamesService,
        {
          provide: getRepositoryToken(Game),
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<GamesService>(GamesService);
    jest.clearAllMocks();
  });

  it('deve estar definido', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('deve criar um jogo com rating inicial zero', async () => {
      const dto = { title: 'The Witcher 3', genre: 'RPG' };
      const result = await service.create(dto);

      expect(mockRepository.create).toHaveBeenCalledWith({
        ...dto,
        rating: 0,
      });
      expect(result.rating).toBe(0);
    });
  });

  describe('findAll', () => {
    it('deve retornar todos os jogos', async () => {
      const result = await service.findAll();
      expect(result).toEqual([mockGame]);
    });
  });

  describe('findOne', () => {
    it('deve retornar um jogo se o ID existir', async () => {
      mockRepository.findOne.mockResolvedValue(mockGame);

      const found = await service.findOne('game-123');

      expect(found).toEqual(mockGame);
    });

    it('deve lançar NotFoundException se o jogo não existir', async () => {
      mockRepository.findOne.mockResolvedValue(null);

      await expect(service.findOne('id-inexistente')).rejects.toThrow(
        NotFoundException,
      );
    });
  });

  describe('updateRating', () => {
    it('deve calcular a média das notas corretamente com arredondamento', async () => {
      mockRepository.findOne.mockResolvedValue({ ...mockGame });

      const updatedGame = await service.updateRating('game-123', [80, 90, 75]);

      expect(updatedGame.rating).toBe(81.7);
    });

    it('deve definir rating como 0 se a lista de notas for vazia', async () => {
      mockRepository.findOne.mockResolvedValue({ ...mockGame });

      const updatedGame = await service.updateRating('game-123', []);

      expect(updatedGame.rating).toBe(0);
    });
  });
});
