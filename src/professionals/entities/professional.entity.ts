import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { ProfessionalType } from '../../common/enums';
import { Application } from '../../applications/entities/application.entity';

@Entity('professionals')
export class Professional {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @OneToOne(() => User, (user) => user.professional, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column({ name: 'userId' })
  userId: string;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column({
    type: 'enum',
    enum: ProfessionalType,
    array: true,
  })
  professionalTypes: ProfessionalType[];

  @Column({ type: 'text', nullable: true })
  bio: string;

  @Column({ type: 'int', default: 0 })
  yearsOfExperience: number;

  @Column({ type: 'simple-array', nullable: true })
  certifications: string[];

  @Column({ type: 'simple-array', nullable: true })
  specializations: string[];

  @Column({ type: 'simple-array', nullable: true })
  languages: string[];

  @Column({ nullable: true })
  phone: string;

  @Column()
  city: string;

  @Column()
  state: string;

  @Column()
  country: string;

  @Column({ type: 'simple-array', nullable: true })
  portfolioImages: string[];

  @Column({ nullable: true })
  resumeUrl: string;

  @Column({ type: 'jsonb', nullable: true })
  education: {
    degree: string;
    institution: string;
    year: number;
  }[];

  @Column({ type: 'jsonb', nullable: true })
  workExperience: {
    title: string;
    company: string;
    startDate: string;
    endDate: string;
    description: string;
  }[];

  @Column({ default: true })
  isAvailable: boolean;

  @Column({ type: 'simple-array', nullable: true })
  availability: string[]; // e.g., ['monday_morning', 'tuesday_evening']

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  hourlyRate: number;

  @OneToMany(() => Application, (application) => application.professional)
  applications: Application[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

