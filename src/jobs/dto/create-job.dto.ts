import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsArray,
  IsInt,
  IsEnum,
  IsNumber,
  IsDate,
  Min,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ProfessionalType, JobStatus } from '../../common/enums';
import { Type } from 'class-transformer';

export class CreateJobDto {
  @ApiProperty({ example: 'uuid-of-gym' })
  @IsString()
  @IsNotEmpty()
  gymId: string;

  @ApiProperty({ example: 'Personal Trainer Needed' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({ example: 'We are looking for an experienced personal trainer...' })
  @IsString()
  @IsNotEmpty()
  description: string;

  @ApiProperty({ enum: ProfessionalType, example: ProfessionalType.PERSONAL_TRAINER })
  @IsEnum(ProfessionalType)
  @IsNotEmpty()
  professionalType: ProfessionalType;

  @ApiPropertyOptional({ example: 'Must have ACE or NASM certification...' })
  @IsString()
  @IsOptional()
  requirements?: string;

  @ApiPropertyOptional({ example: 'Train clients, create workout plans...' })
  @IsString()
  @IsOptional()
  responsibilities?: string;

  @ApiPropertyOptional({ example: ['ACE CPT', 'NASM CPT'] })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  requiredCertifications?: string[];

  @ApiPropertyOptional({ example: 2 })
  @IsInt()
  @Min(0)
  @IsOptional()
  minExperienceYears?: number;

  @ApiPropertyOptional({ example: ['Weight Loss', 'Strength Training'] })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  preferredSkills?: string[];

  @ApiProperty({ example: 'Los Angeles, CA' })
  @IsString()
  @IsNotEmpty()
  location: string;

  @ApiPropertyOptional({ example: 'full_time' })
  @IsString()
  @IsOptional()
  employmentType?: string;

  @ApiPropertyOptional({ example: 20.00 })
  @IsNumber()
  @Min(0)
  @IsOptional()
  salaryMin?: number;

  @ApiPropertyOptional({ example: 35.00 })
  @IsNumber()
  @Min(0)
  @IsOptional()
  salaryMax?: number;

  @ApiPropertyOptional({ example: 'USD' })
  @IsString()
  @IsOptional()
  currency?: string;

  @ApiPropertyOptional({ example: 'hourly' })
  @IsString()
  @IsOptional()
  salaryPeriod?: string;

  @ApiPropertyOptional({ example: ['Health Insurance', 'Gym Membership'] })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  benefits?: string[];

  @ApiPropertyOptional({ enum: JobStatus, example: JobStatus.OPEN })
  @IsEnum(JobStatus)
  @IsOptional()
  status?: JobStatus;

  @ApiPropertyOptional({ example: '2024-12-31T23:59:59Z' })
  @IsDate()
  @Type(() => Date)
  @IsOptional()
  applicationDeadline?: Date;
}

