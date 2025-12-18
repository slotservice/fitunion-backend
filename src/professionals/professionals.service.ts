import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ILike, In } from 'typeorm';
import { Professional } from './entities/professional.entity';
import { User } from '../users/entities/user.entity';
import { CreateProfessionalDto } from './dto/create-professional.dto';
import { UpdateProfessionalDto } from './dto/update-professional.dto';
import { FilterProfessionalDto } from './dto/filter-professional.dto';

@Injectable()
export class ProfessionalsService {
  constructor(
    @InjectRepository(Professional)
    private professionalsRepository: Repository<Professional>,
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  async create(
    userId: string,
    createProfessionalDto: CreateProfessionalDto,
  ): Promise<Professional> {
    const user = await this.usersRepository.findOne({
      where: { id: userId },
      relations: ['professional'],
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    if (user.professional) {
      throw new BadRequestException('User already has a professional profile');
    }

    const professional = this.professionalsRepository.create({
      ...createProfessionalDto,
      user,
    });

    return this.professionalsRepository.save(professional);
  }

  async findAll(filterDto?: FilterProfessionalDto): Promise<Professional[]> {
    const where: any = {};

    if (filterDto?.city) {
      where.city = ILike(`%${filterDto.city}%`);
    }

    if (filterDto?.state) {
      where.state = ILike(`%${filterDto.state}%`);
    }

    if (filterDto?.country) {
      where.country = ILike(`%${filterDto.country}%`);
    }

    if (filterDto?.professionalTypes && filterDto.professionalTypes.length > 0) {
      where.professionalTypes = In(filterDto.professionalTypes);
    }

    if (filterDto?.isAvailable !== undefined) {
      where.isAvailable = filterDto.isAvailable;
    }

    if (filterDto?.minExperience !== undefined) {
      // TypeORM doesn't have a direct MoreThanOrEqual for this use case
      // We'll filter this in JavaScript after the query
    }

    const professionals = await this.professionalsRepository.find({
      where,
      relations: ['user', 'applications'],
      order: { createdAt: 'DESC' },
    });

    // Apply experience filter if specified
    if (filterDto?.minExperience !== undefined) {
      return professionals.filter(
        (p) => p.yearsOfExperience >= filterDto.minExperience,
      );
    }

    return professionals;
  }

  async findOne(id: string): Promise<Professional> {
    const professional = await this.professionalsRepository.findOne({
      where: { id },
      relations: ['user', 'applications'],
    });

    if (!professional) {
      throw new NotFoundException(`Professional with ID ${id} not found`);
    }

    return professional;
  }

  async findByUserId(userId: string): Promise<Professional | null> {
    return this.professionalsRepository.findOne({
      where: { user: { id: userId } },
      relations: ['user', 'applications'],
    });
  }

  async update(
    id: string,
    updateProfessionalDto: UpdateProfessionalDto,
  ): Promise<Professional> {
    const professional = await this.findOne(id);
    Object.assign(professional, updateProfessionalDto);
    return this.professionalsRepository.save(professional);
  }

  async remove(id: string): Promise<void> {
    const professional = await this.findOne(id);
    await this.professionalsRepository.remove(professional);
  }
}

