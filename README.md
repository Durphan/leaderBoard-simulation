# Leaderboard Service

## Description

A NestJS-based leaderboard service API for managing leads and generating AI-powered summaries in a financial services context, specializing in retirement planning.

## Leaderboard Service

### Purpose

The Leaderboard Service is designed to streamline lead management and prioritization for financial services companies focused on retirement planning. It automates the collection of potential customer leads, generates intelligent summaries using AI, and provides actionable insights to help sales teams identify and engage high-potential prospects efficiently.

### Key Features

- **Automated Lead Import**: Scheduled cron jobs fetch leads from external APIs (e.g., Random User API) and populate the database.
- **AI-Powered Summaries**: Integration with Google Gemini AI to generate concise summaries and suggested actions for each lead based on their profile and age.
- **Lead Management**: Full CRUD operations for leads, including manual entry and bulk import capabilities.
- **Caching**: Redis-based caching for improved performance on frequently accessed data.
- **CQRS Pattern**: Command Query Responsibility Segregation for scalable and maintainable architecture.
- **Swagger Documentation**: Auto-generated API documentation for easy integration and testing.

### Enabling and Configuring the Service

1. **Environment Setup**:
   - Ensure Node.js (v18+) and npm are installed.
   - Set up PostgreSQL database and Redis instance.
   - Obtain a Google Gemini API key.

2. **Configuration**:
   - Copy `.env.example` to `.env` and fill in the required values:
     ```
     GEMINI_API_KEY=your_gemini_api_key
     DATABASE_HOST=localhost
     DATABASE_PORT=8080
     DATABASE_USERNAME=postgres
     DATABASE_PASSWORD=postgres
     DATABASE_NAME=postgres
     REDIS_HOST=localhost
     REDIS_PORT=6379
     ```

3. **Database Initialization**:
   - Start PostgreSQL and Redis services.
   - Run `npm run start:dev` to initialize the database with TypeORM synchronization.

4. **Enable Cron Jobs**:
   - Cron jobs are configured to run automatically when the application starts.
   - To modify the schedule, update `CronExpression.EVERY_MINUTE` in `src/cron/cron.service.ts`.

5. **Access the API**:
   - The service runs on `http://localhost:3000` by default.
   - Swagger documentation available at `http://localhost:3000/api`.

### Docker Compose Setup

For a complete development environment with PostgreSQL and Redis, use Docker Compose:

#### Prerequisites

- Docker and Docker Compose installed
- Node.js v18+ and npm (for running the application)

#### Setup Steps

1. **Start Database and Cache Services**:

   ```bash
   docker-compose up -d
   ```

   This starts PostgreSQL on port 8080 and Redis on port 6379.

2. **Verify Services are Running**:

   ```bash
   docker-compose ps
   ```

   Ensure both `db-supabase` and `cache-supabase` containers are healthy.

3. **Install Dependencies**:

   ```bash
   npm install
   ```

4. **Environment Configuration**:
   Create a `.env` file in the project root:

   ```bash
   GEMINI_API_KEY=your_gemini_api_key_here
   DATABASE_HOST=localhost
   DATABASE_PORT=8080
   DATABASE_USERNAME=postgres
   DATABASE_PASSWORD=postgres
   DATABASE_NAME=postgres
   REDIS_HOST=localhost
   REDIS_PORT=6379
   REDIS_PASSWORD=localPassword
   PORT=3000
   ```

5. **Build and Run the Application**:

   ```bash
   # Development mode
   npm run start:dev

   # Or build and run in production
   npm run build
   npm run start:prod
   ```

6. **Access the Application**:
   - API: `http://localhost:3000`
   - Swagger Documentation: `http://localhost:3000/api`

#### Docker Compose Commands

```bash
# Start services in background
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down

# Rebuild and restart
docker-compose up --build
```

#### Service Configuration

The `docker-compose.yml` includes:

- **PostgreSQL 15**: Database service with health checks
- **Redis (Bitnami)**: Caching service with password authentication

Both services are connected via a custom network for secure communication.

### Technologies and Tools

- **Framework**: [NestJS](https://nestjs.com/) - A progressive Node.js framework for building efficient and scalable server-side applications.
- **Database**: [PostgreSQL](https://www.postgresql.org/) - Advanced open-source relational database.
- **ORM**: [TypeORM](https://typeorm.io/) - Object-relational mapping for TypeScript.
- **Caching**: [Redis](https://redis.io/) - In-memory data structure store used as a database, cache, and message broker.
- **AI Integration**: [Google Gemini AI](https://ai.google.dev/) - For generating intelligent summaries and recommendations.
- **Scheduling**: [@nestjs/schedule](https://docs.nestjs.com/techniques/task-scheduling) - Cron job scheduling for automated lead imports.
- **HTTP Client**: [Axios](https://axios-http.com/) - Promise-based HTTP client for external API calls.
- **Validation**: [class-validator](https://github.com/typestack/class-validator) - Decorator-based property validation.
- **Documentation**: [Swagger](https://swagger.io/) - API documentation and testing interface.
- **Architecture Pattern**: [CQRS](https://docs.nestjs.com/recipes/cqrs) - Command Query Responsibility Segregation for better separation of concerns.

### Prerequisites and Dependencies

**System Requirements**:

- Node.js v18 or higher
- npm or yarn package manager
- PostgreSQL 12+
- Redis 6+

**API Keys**:

- Google Gemini API key (obtain from [Google AI Studio](https://aistudio.google.com/))

**Dependencies** (automatically installed via npm):

- See `package.json` for the complete list of runtime and development dependencies.

### Configuration Options

The service supports various configuration options via environment variables:

| Variable            | Description                  | Default   | Required |
| ------------------- | ---------------------------- | --------- | -------- |
| `GEMINI_API_KEY`    | API key for Google Gemini AI | -         | Yes      |
| `DATABASE_HOST`     | PostgreSQL host              | localhost | No       |
| `DATABASE_PORT`     | PostgreSQL port              | 8080      | No       |
| `DATABASE_USERNAME` | PostgreSQL username          | postgres  | No       |
| `DATABASE_PASSWORD` | PostgreSQL password          | postgres  | No       |
| `DATABASE_NAME`     | PostgreSQL database name     | postgres  | No       |
| `REDIS_HOST`        | Redis host                   | localhost | No       |
| `REDIS_PORT`        | Redis port                   | 6379      | No       |
| `PORT`              | Application port             | 3000      | No       |

### Troubleshooting

**Common Issues**:

- **Database Connection Failed**: Ensure PostgreSQL is running and credentials in `.env` are correct. Check logs for detailed error messages.
- **Redis Connection Error**: Verify Redis service is running on the specified host and port.
- **Gemini API Errors**: Confirm the `GEMINI_API_KEY` is valid and has sufficient quota. Check API response for rate limits.
- **Cron Jobs Not Running**: Ensure the application is started with sufficient permissions. Check application logs for cron-related messages.
- **Port Already in Use**: Change the `PORT` environment variable or free up port 3000.

**Debugging Tips**:

- Enable debug logging by setting `NODE_ENV=development`.
- Use Swagger UI at `http://localhost:3000/api` to test endpoints manually.
- Check application logs for detailed error information.

### Usage Examples and Integration

**API Endpoints**:

- `GET /leads` - Retrieve paginated list of leads
- `GET /leads/:id` - Get specific lead by ID
- `POST /leads` - Create a new lead manually
- `POST /leads/:id/summary` - Generate AI summary for a lead

**Example API Usage**:

```bash
# Get leads with pagination
curl -X GET "http://localhost:3000/leads?page=1&limit=10"

# Create a new lead
curl -X POST "http://localhost:3000/leads" \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@example.com",
    "phone": "+1234567890",
    "age": 45
  }'

# Generate summary for lead ID 1
curl -X POST "http://localhost:3000/leads/1/summary"
```

**Integration with Other Systems**:

The service can be integrated with CRM systems, marketing automation tools, or other lead management platforms via REST API calls. The CQRS architecture allows for easy extension with event sourcing for advanced analytics and reporting.

## Project setup

```bash
$ npm install
```

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## License

This project is [UNLICENSED](LICENSE).
