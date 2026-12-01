import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { UserEntity } from '../../auth/entities/user.entity';

@Entity('hotels')
export class HotelEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column()
  city!: string;

  @Column()
  address!: string;

  @Column({ type: 'integer' })
  price_per_night!: number;

  @Column({ type: 'integer', default: 10 })
  available_rooms!: number;

  @Column({ type: 'float', default: 4.5 })
  rating!: number;

  @Column({ nullable: true })
  owner_id?: number;

  @ManyToOne(() => UserEntity, (user) => user.hotels, {
    nullable: true,
    onDelete: 'SET NULL',
  })
  owner?: UserEntity;

  @CreateDateColumn()
  created_at!: Date;

  @UpdateDateColumn()
  updated_at!: Date;
}