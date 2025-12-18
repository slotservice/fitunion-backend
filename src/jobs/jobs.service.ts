import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ILike, MoreThanOrEqual, LessThanOrEqual } from 'typeorm';
import { Job } from './entities/job.entity';
import { Gym } from '../gyms/entities/gym.entity';
import { CreateJobDto } from './dto/create-job.dto';
import { UpdateJobDto } from './dto/update-job.dto';
import { FilterJobDto } from './dto/filter-job.dto';
import { JobStatus } from '../common/enums';

@Injectable()
export class JobsService {
  constructor(
    @InjectRepository(Job)
    private jobsRepository: Repository<Job>,
    @InjectRepository(Gym)
    private gymsRepository: Repository<Gym>,
  ) {}

  async create(gymId: string, createJobDto: CreateJobDto): Promise<Job> {
    const gym = await this.gymsRepository.findOne({
      where: { id: gymId },
    });

    if (!gym) {
      throw new NotFoundException('Gym not found');
    }

    const job = this.jobsRepository.create({
      ...createJobDto,
      gym,
    });

    return this.jobsRepository.save(job);
  }

  async findAll(filterDto?: FilterJobDto): Promise<Job[]> {
    const where: any = { status: JobStatus.OPEN };

    if (filterDto?.location) {
      where.location = ILike(`%${filterDto.location}%`);
    }

    if (filterDto?.professionalType) {
      where.professionalType = filterDto.professionalType;
    }

    if (filterDto?.employmentType) {
      where.employmentType = filterDto.employmentType;
    }

    if (filterDto?.status) {
      where.status = filterDto.status;
    }

    if (filterDto?.gymId) {
      where.gym = { id: filterDto.gymId };
    }

    const jobs = await this.jobsRepository.find({
      where,
      relations: ['gym', 'gym.user', 'applications'],
      order: { createdAt: 'DESC' },
    });

    // Apply salary filters if specified
    let filteredJobs = jobs;

    if (filterDto?.minSalary !== undefined) {
      filteredJobs = filteredJobs.filter(
        (job) => job.salaryMin >= filterDto.minSalary,
      );
    }

    if (filterDto?.maxSalary !== undefined) {
      filteredJobs = filteredJobs.filter(
        (job) => job.salaryMax <= filterDto.maxSalary,
      );
    }

    return filteredJobs;
  }

  async findOne(id: string): Promise<Job> {
    const job = await this.jobsRepository.findOne({
      where: { id },
      relations: ['gym', 'gym.user', 'applications', 'applications.professional'],
    });

    if (!job) {
      throw new NotFoundException(`Job with ID ${id} not found`);
    }

    // Increment view count
    job.viewCount += 1;
    await this.jobsRepository.save(job);

    return job;
  }

  async findByGym(gymId: string): Promise<Job[]> {
    return this.jobsRepository.find({
      where: { gym: { id: gymId } },
      relations: ['gym', 'applications'],
      order: { createdAt: 'DESC' },
    });
  }

  async update(id: string, updateJobDto: UpdateJobDto): Promise<Job> {
    const job = await this.findOne(id);
    Object.assign(job, updateJobDto);
    return this.jobsRepository.save(job);
  }

  async remove(id: string): Promise<void> {
    const job = await this.findOne(id);
    await this.jobsRepository.remove(job);
  }
}

