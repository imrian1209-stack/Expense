# Architecture Decision Record

## Overview

This document explains key architectural decisions made for this monorepo project.

## Monorepo Structure

### Decision: pnpm Workspaces

**Why?**
- Fast and efficient package manager with excellent monorepo support
- Strict dependency resolution prevents phantom dependencies
- Space-efficient with content-addressable storage
- Better performance compared to npm/yarn for large monorepos

**Alternatives Considered:**
- npm workspaces: Less efficient, slower
- yarn workspaces: Slower than pnpm
- Lerna: Adds complexity, less maintained

## Mobile Stack

### Decision: Expo with Expo Router

**Why?**
- Rapid development and iteration
- Over-the-air updates capability
- Excellent developer experience
- File-based routing with Expo Router simplifies navigation
- Easy access to native APIs without ejecting
- Great for prototyping and MVPs

**Trade-offs:**
- Slightly larger app size
- Limited access to some native modules (though most are available)
- Best for apps that don't need extensive custom native code

## Backend Stack

### Decision: Express with TypeScript

**Why?**
- Mature and battle-tested framework
- Large ecosystem of middleware
- TypeScript provides type safety and better developer experience
- Simple and unopinionated, easy to extend
- Well-documented and widely adopted

**Alternatives Considered:**
- Fastify: Faster but smaller ecosystem
- NestJS: More opinionated, heavier framework
- Koa: Less mature ecosystem

## Code Quality Tools

### ESLint 9 with Flat Config

**Why?**
- Latest version with improved performance
- Flat config is the future of ESLint
- Better TypeScript integration
- Unified configuration across the monorepo

### Prettier

**Why?**
- Industry standard for code formatting
- Removes debates about code style
- Automatic formatting saves time

### Husky + lint-staged

**Why?**
- Prevents bad commits from entering the codebase
- Formats and lints only changed files (fast)
- Ensures code quality at the source

## Testing Strategy

### Jest with ts-jest

**Why?**
- Most popular testing framework in the JavaScript ecosystem
- Great TypeScript support with ts-jest
- Fast and reliable
- Rich assertion library and mocking capabilities

**Current Scope:**
- Unit tests for business logic
- Mobile tests use simplified setup (no React Native Testing Library yet)
- Server tests include API endpoint testing

## CI/CD

### GitHub Actions

**Why?**
- Free for public repositories
- Excellent integration with GitHub
- Large marketplace of actions
- Easy to set up and maintain

**Pipeline:**
1. Lint all code
2. Type check all packages
3. Run tests
4. Build all packages

## Environment Management

### dotenv

**Why?**
- Simple and straightforward
- Standard in Node.js ecosystem
- Works well with various deployment platforms

### Separate .env files per app

**Why?**
- Each app has different configuration needs
- Prevents accidentally using wrong environment variables
- Clear separation of concerns

## Future Considerations

### Potential Additions

1. **Shared Package** (`packages/shared`)
   - Shared types between mobile and server
   - Shared utilities and constants
   - API client library

2. **Database Layer**
   - Consider Prisma for type-safe database access
   - PostgreSQL for production
   - SQLite for development/testing

3. **Authentication**
   - JWT-based authentication
   - Refresh token rotation
   - Role-based access control

4. **API Documentation**
   - OpenAPI/Swagger for API documentation
   - Generated from TypeScript types

5. **Monitoring & Logging**
   - Sentry for error tracking
   - Structured logging with Winston or Pino
   - Performance monitoring

6. **Deployment**
   - Docker containerization for server
   - EAS Build for mobile apps
   - CI/CD for automated deployments

## Scalability Considerations

### Horizontal Scaling

The current Express server is stateless and can be scaled horizontally:
- Load balancer (nginx, AWS ALB, etc.)
- Multiple server instances
- Shared session store (Redis)

### Database Scaling

When database is added:
- Read replicas for read-heavy workloads
- Connection pooling
- Database indexing strategy
- Caching layer (Redis)

### Mobile App

- Code splitting with Expo Router
- Lazy loading of heavy components
- Image optimization
- API response caching

## Security Considerations

### Current Setup

- TypeScript strict mode enabled
- Dependency vulnerability scanning via pnpm audit
- CORS configured on server
- Environment variables for secrets

### Future Enhancements

- Rate limiting on API endpoints
- Request validation with Zod or Joi
- HTTPS enforcement
- Security headers (helmet.js)
- Input sanitization
- SQL injection prevention (when DB added)

## Development Workflow

1. Create feature branch
2. Develop locally with hot reload
3. Pre-commit hook runs linting and formatting
4. Pre-push hook runs type checking and linting
5. Create pull request
6. CI runs full test suite
7. Code review
8. Merge to main

This workflow ensures code quality and prevents bugs from reaching production.
