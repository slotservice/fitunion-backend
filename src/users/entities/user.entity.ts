import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToOne,
} from 'typeorm';
import { UserRole } from '../../common/enums';
import { Exclude } from 'class-transformer';
import { Gym } from '../../gyms/entities/gym.entity';
import { Professional } from '../../professionals/entities/professional.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  email: string;

  @Column()
  @Exclude()
  password: string;

  @Column({
    type: 'enum',
    enum: UserRole,
  })
  role: UserRole;

  @Column({ default: true })
  isActive: boolean;

  @Column({ nullable: true })
  avatarUrl: string;

  @OneToOne(() => Gym, (gym) => gym.user, { nullable: true })
  gym: Gym;

  @OneToOne(() => Professional, (professional) => professional.user, {
    nullable: true,
  })
  professional: Professional;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

