import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ILike } from 'typeorm';
import { Gym } from './entities/gym.entity';
import { User } from '../users/entities/user.entity';
import { CreateGymDto } from './dto/create-gym.dto';
import { UpdateGymDto } from './dto/update-gym.dto';
import { FilterGymDto } from './dto/filter-gym.dto';

@Injectable()
export class GymsService {
  constructor(
    @InjectRepository(Gym)
    private gymsRepository: Repository<Gym>,
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  async create(userId: string, createGymDto: CreateGymDto): Promise<Gym> {
    const user = await this.usersRepository.findOne({
      where: { id: userId },
      relations: ['gym'],
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    if (user.gym) {
      throw new BadRequestException('User already has a gym profile');
    }

    const gym = this.gymsRepository.create({
      ...createGymDto,
      user,
    });

    return this.gymsRepository.save(gym);
  }

  async findAll(filterDto?: FilterGymDto): Promise<Gym[]> {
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

    if (filterDto?.name) {
      where.name = ILike(`%${filterDto.name}%`);
    }

    return this.gymsRepository.find({
      where,
      relations: ['user', 'jobs'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string): Promise<Gym> {
    const gym = await this.gymsRepository.findOne({
      where: { id },
      relations: ['user', 'jobs'],
    });

    if (!gym) {
      throw new NotFoundException(`Gym with ID ${id} not found`);
    }

    return gym;
  }

  async findByUserId(userId: string): Promise<Gym | null> {
    return this.gymsRepository.findOne({
      where: { user: { id: userId } },
      relations: ['user', 'jobs'],
    });
  }

  async update(id: string, updateGymDto: UpdateGymDto): Promise<Gym> {
    const gym = await this.findOne(id);
    Object.assign(gym, updateGymDto);
    return this.gymsRepository.save(gym);
  }

  async remove(id: string): Promise<void> {
    const gym = await this.findOne(id);
    await this.gymsRepository.remove(gym);
  }
}

