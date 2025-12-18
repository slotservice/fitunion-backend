import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Query,
  BadRequestException,
} from '@nestjs/common';
import { JobsService } from './jobs.service';
import { CreateJobDto } from './dto/create-job.dto';
import { UpdateJobDto } from './dto/update-job.dto';
import { FilterJobDto } from './dto/filter-job.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { UserRole } from '../common/enums';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { GymsService } from '../gyms/gyms.service';

@ApiTags('jobs')
@Controller('jobs')
export class JobsController {
  constructor(
    private readonly jobsService: JobsService,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Create job posting (Gym users only)' })
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.GYM)
  @ApiBearerAuth()
  async create(@CurrentUser() user: any, @Body() createJobDto: CreateJobDto) {
    // We need to get the gym ID from the user's gym profile
    // This would require injecting GymsService
    // For now, we'll expect gymId in the DTO or get it from the user
    return this.jobsService.create(createJobDto.gymId, createJobDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all job postings with optional filters' })
  findAll(@Query() filterDto: FilterJobDto) {
    return this.jobsService.findAll(filterDto);
  }

  @Get('my-jobs')
  @ApiOperation({ summary: 'Get jobs posted by current gym' })
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.GYM)
  @ApiBearerAuth()
  async getMyJobs(@CurrentUser() user: any, @Query('gymId') gymId: string) {
    if (!gymId) {
      throw new BadRequestException('Gym ID is required');
    }
    return this.jobsService.findByGym(gymId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get job by ID' })
  findOne(@Param('id') id: string) {
    return this.jobsService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update job posting' })
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.GYM)
  @ApiBearerAuth()
  update(@Param('id') id: string, @Body() updateJobDto: UpdateJobDto) {
    return this.jobsService.update(id, updateJobDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete job posting' })
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.GYM)
  @ApiBearerAuth()
  remove(@Param('id') id: string) {
    return this.jobsService.remove(id);
  }
}

