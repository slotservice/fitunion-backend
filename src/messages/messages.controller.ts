import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  UseGuards,
  Patch,
  Delete,
} from '@nestjs/common';
import { MessagesService } from './messages.service';
import { CreateMessageDto } from './dto/create-message.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';

@ApiTags('messages')
@Controller('messages')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class MessagesController {
  constructor(private readonly messagesService: MessagesService) {}

  @Post()
  @ApiOperation({ summary: 'Send a message' })
  create(@CurrentUser() user: any, @Body() createMessageDto: CreateMessageDto) {
    return this.messagesService.create(user.userId, createMessageDto);
  }

  @Get('conversations')
  @ApiOperation({ summary: 'Get all conversations for current user' })
  getConversations(@CurrentUser() user: any) {
    return this.messagesService.findUserConversations(user.userId);
  }

  @Get('conversation/:partnerId')
  @ApiOperation({ summary: 'Get conversation with specific user' })
  getConversation(@CurrentUser() user: any, @Param('partnerId') partnerId: string) {
    return this.messagesService.findConversation(user.userId, partnerId);
  }

  @Patch(':id/read')
  @ApiOperation({ summary: 'Mark message as read' })
  markAsRead(@Param('id') id: string) {
    return this.messagesService.markAsRead(id);
  }

  @Patch('conversation/:partnerId/read')
  @ApiOperation({ summary: 'Mark all messages in conversation as read' })
  markConversationAsRead(
    @CurrentUser() user: any,
    @Param('partnerId') partnerId: string,
  ) {
    return this.messagesService.markConversationAsRead(user.userId, partnerId);
  }

  @Delete('conversation/:partnerId')
  @ApiOperation({ summary: 'Delete all messages in a conversation' })
  deleteConversation(
    @CurrentUser() user: any,
    @Param('partnerId') partnerId: string,
  ) {
    return this.messagesService.deleteConversation(user.userId, partnerId);
  }
}

