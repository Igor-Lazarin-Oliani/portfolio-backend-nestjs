import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Review } from './entities/review.entity';
import { CreateReviewDto } from './dto/create-review.dto';
import { GamesService } from '../games/games.service';
import { UsersService } from '../users/users.service';

@Injectable()
export class ReviewsService {
  constructor(
    @InjectRepository(Review)
    private readonly reviewsRepository: Repository<Review>,
    private readonly gamesService: GamesService,
    private readonly usersService: UsersService,
  ) {}

  async create(createReviewDto: CreateReviewDto): Promise<Review> {
    if (createReviewDto.score < 1 || createReviewDto.score > 100) {
      throw new BadRequestException('A nota deve ser entre 1 e 100');
    }

    await this.gamesService.findOne(createReviewDto.gameId);
    await this.usersService.findOne(createReviewDto.userId);

    const review = this.reviewsRepository.create(createReviewDto);
    await this.reviewsRepository.save(review);

    const allGameReviews = await this.reviewsRepository.find({
      where: { gameId: createReviewDto.gameId },
      select: ['score'],
    });

    const allGameScores = allGameReviews.map((r) => r.score);

    await this.gamesService.updateRating(createReviewDto.gameId, allGameScores);

    return review;
  }

  async findByGame(gameId: string): Promise<Review[]> {
    return this.reviewsRepository.find({ where: { gameId } });
  }
}
