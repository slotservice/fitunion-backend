import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Message } from './entities/message.entity';
import { User } from '../users/entities/user.entity';
import { CreateMessageDto } from './dto/create-message.dto';

@Injectable()
export class MessagesService {
  constructor(
    @InjectRepository(Message)
    private messagesRepository: Repository<Message>,
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  async create(
    senderId: string,
    createMessageDto: CreateMessageDto,
  ): Promise<Message> {
    const sender = await this.usersRepository.findOne({
      where: { id: senderId },
    });

    if (!sender) {
      throw new NotFoundException('Sender not found');
    }

    const receiver = await this.usersRepository.findOne({
      where: { id: createMessageDto.receiverId },
    });

    if (!receiver) {
      throw new NotFoundException('Receiver not found');
    }

    const message = this.messagesRepository.create({
      sender,
      receiver,
      content: createMessageDto.content,
    });

    return this.messagesRepository.save(message);
  }

  async findConversation(
    user1Id: string,
    user2Id: string,
  ): Promise<any[]> {
    const messages = await this.messagesRepository
      .createQueryBuilder('message')
      .leftJoinAndSelect('message.sender', 'sender')
      .leftJoinAndSelect('message.receiver', 'receiver')
      .where(
        '(message.senderId = :user1Id AND message.receiverId = :user2Id) OR (message.senderId = :user2Id AND message.receiverId = :user1Id)',
        { user1Id, user2Id },
      )
      .orderBy('message.createdAt', 'ASC')
      .getMany();

    // Transform to include senderId and receiverId for frontend
    return messages.map((message) => ({
      id: message.id,
      senderId: message.sender.id,
      receiverId: message.receiver.id,
      content: message.content,
      isRead: message.isRead,
      createdAt: message.createdAt,
      updatedAt: message.updatedAt,
    }));
  }

  async findUserConversations(userId: string): Promise<any[]> {
    // Get all unique users the current user has conversations with
    // Include gym and professional relations to get names
    const messages = await this.messagesRepository
      .createQueryBuilder('message')
      .leftJoinAndSelect('message.sender', 'sender')
      .leftJoinAndSelect('sender.gym', 'senderGym')
      .leftJoinAndSelect('sender.professional', 'senderProfessional')
      .leftJoinAndSelect('message.receiver', 'receiver')
      .leftJoinAndSelect('receiver.gym', 'receiverGym')
      .leftJoinAndSelect('receiver.professional', 'receiverProfessional')
      .where('message.senderId = :userId OR message.receiverId = :userId', {
        userId,
      })
      .orderBy('message.createdAt', 'DESC')
      .getMany();

    // Group by conversation partner
    const conversationsMap = new Map();

    messages.forEach((message) => {
      const partnerId =
        message.sender.id === userId
          ? message.receiver.id
          : message.sender.id;
      const partner =
        message.sender.id === userId ? message.receiver : message.sender;

      if (!conversationsMap.has(partnerId)) {
        // Get partner name from gym or professional profile
        let partnerName = '';
        if (partner.gym) {
          partnerName = partner.gym.name;
        } else if (partner.professional) {
          partnerName = `${partner.professional.firstName} ${partner.professional.lastName}`.trim();
        }

        conversationsMap.set(partnerId, {
          partnerId: partner.id,
          partnerEmail: partner.email,
          partnerName: partnerName || partner.email,
          partnerAvatarUrl: partner.avatarUrl,
          partnerRole: partner.role,
          lastMessage: {
            id: message.id,
            content: message.content,
            isRead: message.isRead,
            createdAt: message.createdAt,
          },
          unreadCount: 0,
        });
      }

      // Count unread messages
      if (message.receiver.id === userId && !message.isRead) {
        conversationsMap.get(partnerId).unreadCount += 1;
      }
    });

    return Array.from(conversationsMap.values());
  }

  async markAsRead(messageId: string): Promise<Message> {
    const message = await this.messagesRepository.findOne({
      where: { id: messageId },
    });

    if (!message) {
      throw new NotFoundException('Message not found');
    }

    message.isRead = true;
    message.readAt = new Date();

    return this.messagesRepository.save(message);
  }

  async markConversationAsRead(
    userId: string,
    partnerId: string,
  ): Promise<void> {
    await this.messagesRepository
      .createQueryBuilder()
      .update(Message)
      .set({ isRead: true, readAt: new Date() })
      .where('senderId = :partnerId AND receiverId = :userId AND isRead = false', {
        userId,
        partnerId,
      })
      .execute();
  }

  async deleteConversation(
    userId: string,
    partnerId: string,
  ): Promise<{ deleted: number }> {
    const result = await this.messagesRepository
      .createQueryBuilder()
      .delete()
      .from(Message)
      .where(
        '(senderId = :userId AND receiverId = :partnerId) OR (senderId = :partnerId AND receiverId = :userId)',
        { userId, partnerId },
      )
      .execute();

    return { deleted: result.affected || 0 };
  }
}

