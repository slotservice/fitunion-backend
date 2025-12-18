# FitUnion Backend API

NestJS-based REST API for the FitUnion platform.

## Features

- User authentication and authorization (JWT)
- Gym profile management
- Fitness professional profile management
- Job posting and application system
- Real-time messaging
- Advanced search and filtering
- Local image upload and storage
- Comprehensive API documentation (Swagger)

## Technology Stack

- **Framework**: NestJS
- **Database**: PostgreSQL with TypeORM
- **Authentication**: Passport JWT
- **File Upload**: Multer (local storage)
- **Real-time**: Socket.IO
- **Validation**: class-validator
- **API Docs**: Swagger/OpenAPI

## Prerequisites

- Node.js (v18+)
- PostgreSQL (v14+)
- npm or yarn

## Installation

```bash
npm install
```

## Configuration

1. Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

2. Update the environment variables in `.env`:
   - Database connection details
   - JWT secret
   - Port and other configurations

## Database Setup

```bash
# Run migrations
npm run migration:run

# Generate new migration (after entity changes)
npm run migration:generate -- src/migrations/MigrationName

# Revert last migration
npm run migration:revert
```

## Running the Application

```bash
# Development mode
npm run start:dev

# Production mode
npm run build
npm run start:prod

# Debug mode
npm run start:debug
```

The API will be available at `http://localhost:3000/api/v1`

## API Documentation

Once the application is running, visit:
- Swagger UI: `http://localhost:3000/api/docs`

## API Endpoints

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user
- `GET /auth/profile` - Get current user profile

### Gyms
- `GET /gyms` - List all gyms (with filters)
- `GET /gyms/:id` - Get gym details
- `POST /gyms` - Create gym profile
- `PUT /gyms/:id` - Update gym profile
- `DELETE /gyms/:id` - Delete gym profile

### Professionals
- `GET /professionals` - List all professionals (with filters)
- `GET /professionals/:id` - Get professional details
- `POST /professionals` - Create professional profile
- `PUT /professionals/:id` - Update professional profile
- `DELETE /professionals/:id` - Delete professional profile

### Jobs
- `GET /jobs` - List all job postings
- `GET /jobs/:id` - Get job details
- `POST /jobs` - Create job posting
- `PUT /jobs/:id` - Update job posting
- `DELETE /jobs/:id` - Delete job posting
- `POST /jobs/:id/apply` - Apply for a job
- `GET /jobs/:id/applications` - Get applications for a job

### Messages
- `GET /messages` - Get user messages
- `POST /messages` - Send message
- `GET /messages/conversations` - Get conversations list
- WebSocket connection for real-time messaging

### Uploads
- `POST /uploads/image` - Upload image

## Project Structure

```
backend/
├── src/
│   ├── auth/              # Authentication module
│   ├── users/             # User management
│   ├── gyms/              # Gym profiles
│   ├── professionals/     # Professional profiles
│   ├── jobs/              # Job postings
│   ├── applications/      # Job applications
│   ├── messages/          # Messaging system
│   ├── uploads/           # File upload handling
│   ├── config/            # Configuration files
│   ├── common/            # Shared utilities
│   ├── database/          # Database entities & migrations
│   └── main.ts            # Application entry point
├── uploads/               # Uploaded files directory
├── test/                  # E2E tests
└── package.json
```

## Testing

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov
```

## License

Proprietary

