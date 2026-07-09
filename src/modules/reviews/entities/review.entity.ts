import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Game } from '../../games/entities/game.entity';
import { User } from '../../users/entities/user.entity';

@Entity('reviews')
export class Review {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  content!: string;

  @Column({ type: 'int' })
  score!: number;

  @Column()
  gameId!: string;

  @Column()
  userId!: string;

  @ManyToOne(() => Game, (game) => game.reviews)
  @JoinColumn({ name: 'gameId' })
  game!: Game;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'userId' })
  user!: User;
}
