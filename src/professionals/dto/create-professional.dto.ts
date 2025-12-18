import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsArray,
  IsInt,
  IsBoolean,
  IsEnum,
  IsNumber,
  Min,
  IsObject,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ProfessionalType } from '../../common/enums';

export class CreateProfessionalDto {
  @ApiProperty({ example: 'John' })
  @IsString()
  @IsNotEmpty()
  firstName: string;

  @ApiProperty({ example: 'Doe' })
  @IsString()
  @IsNotEmpty()
  lastName: string;

  @ApiProperty({
    enum: ProfessionalType,
    isArray: true,
    example: [ProfessionalType.PERSONAL_TRAINER],
  })
  @IsArray()
  @IsEnum(ProfessionalType, { each: true })
  @IsNotEmpty()
  professionalTypes: ProfessionalType[];

  @ApiPropertyOptional({ example: 'Experienced fitness professional...' })
  @IsString()
  @IsOptional()
  bio?: string;

  @ApiPropertyOptional({ example: 5 })
  @IsInt()
  @Min(0)
  @IsOptional()
  yearsOfExperience?: number;

  @ApiPropertyOptional({ example: ['ACE CPT', 'NASM CPT'] })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  certifications?: string[];

  @ApiPropertyOptional({ example: ['Weight Loss', 'Strength Training'] })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  specializations?: string[];

  @ApiPropertyOptional({ example: ['English', 'Spanish'] })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  languages?: string[];

  @ApiPropertyOptional({ example: '+1234567890' })
  @IsString()
  @IsOptional()
  phone?: string;

  @ApiProperty({ example: 'Los Angeles' })
  @IsString()
  @IsNotEmpty()
  city: string;

  @ApiProperty({ example: 'California' })
  @IsString()
  @IsNotEmpty()
  state: string;

  @ApiProperty({ example: 'USA' })
  @IsString()
  @IsNotEmpty()
  country: string;

  @ApiPropertyOptional({ example: ['https://example.com/portfolio1.jpg'] })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  portfolioImages?: string[];

  @ApiPropertyOptional({ example: 'https://example.com/resume.pdf' })
  @IsString()
  @IsOptional()
  resumeUrl?: string;

  @ApiPropertyOptional({
    example: [
      {
        degree: 'Bachelor of Sports Science',
        institution: 'UCLA',
        year: 2015,
      },
    ],
  })
  @IsArray()
  @IsObject({ each: true })
  @IsOptional()
  education?: {
    degree: string;
    institution: string;
    year: number;
  }[];

  @ApiPropertyOptional({
    example: [
      {
        title: 'Personal Trainer',
        company: 'FitZone',
        startDate: '2018-01',
        endDate: '2023-12',
        description: 'Trained clients...',
      },
    ],
  })
  @IsArray()
  @IsObject({ each: true })
  @IsOptional()
  workExperience?: {
    title: string;
    company: string;
    startDate: string;
    endDate: string;
    description: string;
  }[];

  @ApiPropertyOptional({ example: true })
  @IsBoolean()
  @IsOptional()
  isAvailable?: boolean;

  @ApiPropertyOptional({ example: ['monday_morning', 'tuesday_evening'] })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  availability?: string[];

  @ApiPropertyOptional({ example: 50.00 })
  @IsNumber()
  @Min(0)
  @IsOptional()
  hourlyRate?: number;
}

