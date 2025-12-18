import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ApplicationsService } from './applications.service';
import { ApplicationsController } from './applications.controller';
import { Application } from './entities/application.entity';
import { Job } from '../jobs/entities/job.entity';
import { Professional } from '../professionals/entities/professional.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Application, Job, Professional])],
  controllers: [ApplicationsController],
  providers: [ApplicationsService],
  exports: [ApplicationsService],
})
export class ApplicationsModule {}

