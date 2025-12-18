import { Injectable, BadRequestException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as fs from 'fs';
import * as path from 'path';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class UploadsService {
  private uploadDirectory: string;

  constructor(private configService: ConfigService) {
    this.uploadDirectory =
      this.configService.get<string>('UPLOAD_DIRECTORY') || './uploads';
    this.ensureUploadDirectory();
  }

  private ensureUploadDirectory() {
    if (!fs.existsSync(this.uploadDirectory)) {
      fs.mkdirSync(this.uploadDirectory, { recursive: true });
    }

    // Create subdirectories for different file types
    const subdirs = ['images', 'documents', 'avatars', 'portfolios'];
    subdirs.forEach((subdir) => {
      const subdirPath = path.join(this.uploadDirectory, subdir);
      if (!fs.existsSync(subdirPath)) {
        fs.mkdirSync(subdirPath, { recursive: true });
      }
    });
  }

  async uploadImage(file: Express.Multer.File, subdir: string = 'images'): Promise<string> {
    if (!file) {
      throw new BadRequestException('No file provided');
    }

    // Validate file type
    const allowedMimeTypes = ['image/jpeg', 'image/png', 'image/jpg', 'image/webp'];
    if (!allowedMimeTypes.includes(file.mimetype)) {
      throw new BadRequestException(
        'Invalid file type. Only JPEG, PNG, and WebP images are allowed.',
      );
    }

    // Check file size (5MB limit)
    const maxSize = this.configService.get<number>('MAX_FILE_SIZE') || 5242880;
    if (file.size > maxSize) {
      throw new BadRequestException(`File size exceeds ${maxSize / 1024 / 1024}MB limit`);
    }

    // Generate unique filename
    const fileExtension = path.extname(file.originalname);
    const filename = `${uuidv4()}${fileExtension}`;
    const subdirPath = path.join(this.uploadDirectory, subdir);
    const filepath = path.join(subdirPath, filename);

    // Save file
    fs.writeFileSync(filepath, file.buffer);

    // Return URL path
    return `/uploads/${subdir}/${filename}`;
  }

  async uploadDocument(file: Express.Multer.File): Promise<string> {
    if (!file) {
      throw new BadRequestException('No file provided');
    }

    // Validate file type
    const allowedMimeTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!allowedMimeTypes.includes(file.mimetype)) {
      throw new BadRequestException(
        'Invalid file type. Only PDF and Word documents are allowed.',
      );
    }

    // Check file size (10MB limit)
    const maxSize = 10485760; // 10MB
    if (file.size > maxSize) {
      throw new BadRequestException(`File size exceeds ${maxSize / 1024 / 1024}MB limit`);
    }

    // Generate unique filename
    const fileExtension = path.extname(file.originalname);
    const filename = `${uuidv4()}${fileExtension}`;
    const subdirPath = path.join(this.uploadDirectory, 'documents');
    const filepath = path.join(subdirPath, filename);

    // Save file
    fs.writeFileSync(filepath, file.buffer);

    // Return URL path
    return `/uploads/documents/${filename}`;
  }

  async deleteFile(fileUrl: string): Promise<void> {
    try {
      // Extract filename from URL
      const urlPath = fileUrl.replace('/uploads/', '');
      const filepath = path.join(this.uploadDirectory, urlPath);

      if (fs.existsSync(filepath)) {
        fs.unlinkSync(filepath);
      }
    } catch (error) {
      console.error('Error deleting file:', error);
      throw new BadRequestException('Failed to delete file');
    }
  }
}

