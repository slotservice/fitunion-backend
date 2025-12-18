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
} from '@nestjs/common';
import { GymsService } from './gyms.service';
import { CreateGymDto } from './dto/create-gym.dto';
import { UpdateGymDto } from './dto/update-gym.dto';
import { FilterGymDto } from './dto/filter-gym.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { UserRole } from '../common/enums';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiQuery } from '@nestjs/swagger';

@ApiTags('gyms')
@Controller('gyms')
export class GymsController {
  constructor(private readonly gymsService: GymsService) {}

  @Post()
  @ApiOperation({ summary: 'Create gym profile (Gym users only)' })
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.GYM)
  @ApiBearerAuth()
  create(@CurrentUser() user: any, @Body() createGymDto: CreateGymDto) {
    return this.gymsService.create(user.userId, createGymDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all gyms with optional filters' })
  @ApiQuery({ name: 'city', required: false })
  @ApiQuery({ name: 'state', required: false })
  @ApiQuery({ name: 'country', required: false })
  @ApiQuery({ name: 'name', required: false })
  findAll(@Query() filterDto: FilterGymDto) {
    return this.gymsService.findAll(filterDto);
  }

  @Get('my-profile')
  @ApiOperation({ summary: 'Get current gym profile' })
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.GYM)
  @ApiBearerAuth()
  getMyProfile(@CurrentUser() user: any) {
    return this.gymsService.findByUserId(user.userId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get gym by ID' })
  findOne(@Param('id') id: string) {
    return this.gymsService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update gym profile' })
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.GYM)
  @ApiBearerAuth()
  update(@Param('id') id: string, @Body() updateGymDto: UpdateGymDto) {
    return this.gymsService.update(id, updateGymDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete gym profile' })
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.GYM)
  @ApiBearerAuth()
  remove(@Param('id') id: string) {
    return this.gymsService.remove(id);
  }
}

