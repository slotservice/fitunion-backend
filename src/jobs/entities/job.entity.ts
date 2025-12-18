import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { Gym } from '../../gyms/entities/gym.entity';
import { JobStatus, ProfessionalType } from '../../common/enums';
import { Application } from '../../applications/entities/application.entity';

@Entity('jobs')
export class Job {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Gym, (gym) => gym.jobs, { onDelete: 'CASCADE' })
  @JoinColumn()
  gym: Gym;

  @Column()
  title: string;

  @Column({ type: 'text' })
  description: string;

  @Column({
    type: 'enum',
    enum: ProfessionalType,
  })
  professionalType: ProfessionalType;

  @Column({ type: 'text', nullable: true })
  requirements: string;

  @Column({ type: 'text', nullable: true })
  responsibilities: string;

  @Column({ type: 'simple-array', nullable: true })
  requiredCertifications: string[];

  @Column({ type: 'int', nullable: true })
  minExperienceYears: number;

  @Column({ type: 'simple-array', nullable: true })
  preferredSkills: string[];

  @Column()
  location: string;

  @Column({ default: 'full_time' })
  employmentType: string; // full_time, part_time, contract, freelance

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  salaryMin: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  salaryMax: number;

  @Column({ default: 'USD' })
  currency: string;

  @Column({ default: 'hourly' })
  salaryPeriod: string; // hourly, monthly, yearly

  @Column({ type: 'simple-array', nullable: true })
  benefits: string[];

  @Column({
    type: 'enum',
    enum: JobStatus,
    default: JobStatus.OPEN,
  })
  status: JobStatus;

  @Column({ type: 'timestamp', nullable: true })
  applicationDeadline: Date;

  @Column({ type: 'int', default: 0 })
  viewCount: number;

  @OneToMany(() => Application, (application) => application.job)
  applications: Application[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

