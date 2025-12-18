import { IsString, IsNotEmpty, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateApplicationDto {
  @ApiProperty({ example: 'uuid-of-job' })
  @IsString()
  @IsNotEmpty()
  jobId: string;

  @ApiPropertyOptional({ example: 'I am excited to apply for this position...' })
  @IsString()
  @IsOptional()
  coverLetter?: string;
}

