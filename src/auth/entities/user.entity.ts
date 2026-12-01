import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { HotelEntity } from '../../hotels/entities/hotel.entity';

@Entity('users')
export class UserEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  full_name!: string;

  @Column({ unique: true })
  email!: string;

  @Column()
  password!: string;

  @OneToMany(() => HotelEntity, (hotel) => hotel.owner)
  hotels!: HotelEntity[];

  @CreateDateColumn()
  created_at!: Date;
}