import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { Review } from '../../reviews/entities/review.entity';

@Entity('games')
export class Game {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  title!: string;

  @Column()
  genre!: string;

  @Column({ type: 'float', default: 0 })
  rating!: number;

  @OneToMany(() => Review, (review) => review.game)
  reviews!: Review[];
}
