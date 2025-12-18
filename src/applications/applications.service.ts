import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Application } from './entities/application.entity';
import { Job } from '../jobs/entities/job.entity';
import { Professional } from '../professionals/entities/professional.entity';
import { CreateApplicationDto } from './dto/create-application.dto';
import { UpdateApplicationDto } from './dto/update-application.dto';
import { ApplicationStatus } from '../common/enums';

@Injectable()
export class ApplicationsService {
  constructor(
    @InjectRepository(Application)
    private applicationsRepository: Repository<Application>,
    @InjectRepository(Job)
    private jobsRepository: Repository<Job>,
    @InjectRepository(Professional)
    private professionalsRepository: Repository<Professional>,
  ) {}

  async create(
    professionalId: string,
    createApplicationDto: CreateApplicationDto,
  ): Promise<Application> {
    const professional = await this.professionalsRepository.findOne({
      where: { id: professionalId },
    });

    if (!professional) {
      throw new NotFoundException('Professional profile not found');
    }

    const job = await this.jobsRepository.findOne({
      where: { id: createApplicationDto.jobId },
    });

    if (!job) {
      throw new NotFoundException('Job not found');
    }

    // Check if already applied
    const existingApplication = await this.applicationsRepository.findOne({
      where: {
        job: { id: job.id },
        professional: { id: professional.id },
      },
    });

    if (existingApplication) {
      throw new BadRequestException('Already applied to this job');
    }

    const application = this.applicationsRepository.create({
      job,
      professional,
      coverLetter: createApplicationDto.coverLetter,
    });

    return this.applicationsRepository.save(application);
  }

  // Create application by user ID (secure - from JWT token)
  async createByUserId(
    userId: string,
    createApplicationDto: CreateApplicationDto,
  ): Promise<Application> {
    // Find the professional profile for this user
    const professional = await this.professionalsRepository.findOne({
      where: { user: { id: userId } },
    });

    if (!professional) {
      throw new NotFoundException('Professional profile not found. Please complete your profile first.');
    }

    const job = await this.jobsRepository.findOne({
      where: { id: createApplicationDto.jobId },
    });

    if (!job) {
      throw new NotFoundException('Job not found');
    }

    // Check if already applied
    const existingApplication = await this.applicationsRepository.findOne({
      where: {
        job: { id: job.id },
        professional: { id: professional.id },
      },
    });

    if (existingApplication) {
      throw new BadRequestException('Already applied to this job');
    }

    const application = this.applicationsRepository.create({
      job,
      professional,
      coverLetter: createApplicationDto.coverLetter,
    });

    return this.applicationsRepository.save(application);
  }

  async findAll(): Promise<Application[]> {
    return this.applicationsRepository.find({
      relations: ['job', 'job.gym', 'professional', 'professional.user'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string): Promise<Application> {
    const application = await this.applicationsRepository.findOne({
      where: { id },
      relations: ['job', 'job.gym', 'professional', 'professional.user'],
    });

    if (!application) {
      throw new NotFoundException(`Application with ID ${id} not found`);
    }

    return application;
  }

  async findByProfessional(professionalId: string): Promise<Application[]> {
    return this.applicationsRepository.find({
      where: { professional: { id: professionalId } },
      relations: ['job', 'job.gym'],
      order: { createdAt: 'DESC' },
    });
  }

  // Find applications by user ID (secure - from JWT token)
  async findByUserId(userId: string): Promise<Application[]> {
    const professional = await this.professionalsRepository.findOne({
      where: { user: { id: userId } },
    });

    if (!professional) {
      return [];
    }

    return this.applicationsRepository.find({
      where: { professional: { id: professional.id } },
      relations: ['job', 'job.gym'],
      order: { createdAt: 'DESC' },
    });
  }

  async findByJob(jobId: string): Promise<Application[]> {
    return this.applicationsRepository.find({
      where: { job: { id: jobId } },
      relations: ['professional', 'professional.user'],
      order: { createdAt: 'DESC' },
    });
  }

  async update(
    id: string,
    updateApplicationDto: UpdateApplicationDto,
  ): Promise<Application> {
    const application = await this.findOne(id);
    
    if (updateApplicationDto.status && updateApplicationDto.status !== application.status) {
      application.reviewedAt = new Date();
    }

    Object.assign(application, updateApplicationDto);
    return this.applicationsRepository.save(application);
  }

  async remove(id: string): Promise<void> {
    const application = await this.findOne(id);
    await this.applicationsRepository.remove(application);
  }
}

