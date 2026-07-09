import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { ReviewsService } from './reviews.service';
import { GamesService } from '../games/games.service';
import { UsersService } from '../users/users.service';
import { Review } from './entities/review.entity';
import { BadRequestException, NotFoundException } from '@nestjs/common';

const mockReview: Review = {
  id: 'review-123',
  gameId: 'game-123',
  userId: 'user-123',
  content: 'Jogo sensacional!',
  score: 95,
  game: {} as never,
  user: {} as never,
};

const mockReviewsRepository = {
  create: jest.fn().mockReturnValue(mockReview),
  save: jest.fn().mockResolvedValue(mockReview),
  find: jest.fn().mockResolvedValue([mockReview]),
};

const mockGamesService = {
  findOne: jest.fn(),
  updateRating: jest.fn(),
};

const mockUsersService = {
  findOne: jest.fn(),
};

describe('ReviewsService', () => {
  let service: ReviewsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ReviewsService,
        {
          provide: getRepositoryToken(Review),
          useValue: mockReviewsRepository,
        },
        { provide: GamesService, useValue: mockGamesService },
        { provide: UsersService, useValue: mockUsersService },
      ],
    }).compile();

    service = module.get<ReviewsService>(ReviewsService);
    jest.clearAllMocks();
  });

  const validDto = {
    gameId: 'game-123',
    userId: 'user-123',
    content: 'Jogo sensacional!',
    score: 95,
  };

  it('deve criar uma avaliação com sucesso e chamar o recálculo de nota do jogo', async () => {
    mockGamesService.findOne.mockResolvedValue({ id: 'game-123' });
    mockUsersService.findOne.mockResolvedValue({ id: 'user-123' });

    const result = await service.create(validDto);

    expect(result.score).toBe(95);
    expect(mockGamesService.findOne).toHaveBeenCalledWith('game-123');
    expect(mockUsersService.findOne).toHaveBeenCalledWith('user-123');
    expect(mockGamesService.updateRating).toHaveBeenCalledWith(
      'game-123',
      [95],
    );
  });

  it('deve lançar BadRequestException se a nota for menor que 1', async () => {
    const invalidDto = { ...validDto, score: 0 };

    await expect(service.create(invalidDto)).rejects.toThrow(
      BadRequestException,
    );

    expect(mockGamesService.findOne).not.toHaveBeenCalled();
  });

  it('deve lançar BadRequestException se a nota for maior que 100', async () => {
    const invalidDto = { ...validDto, score: 101 };

    await expect(service.create(invalidDto)).rejects.toThrow(
      BadRequestException,
    );
  });

  it('deve repassar a exceção caso o GamesService jogue um NotFoundException', async () => {
    mockGamesService.findOne.mockRejectedValue(
      new NotFoundException('Jogo não encontrado'),
    );

    await expect(service.create(validDto)).rejects.toThrow(NotFoundException);
    expect(mockUsersService.findOne).not.toHaveBeenCalled();
  });

  it('deve retornar as reviews de um jogo', async () => {
    const result = await service.findByGame('game-123');

    expect(result).toEqual([mockReview]);
    expect(mockReviewsRepository.find).toHaveBeenCalledWith({
      where: { gameId: 'game-123' },
    });
  });
});
