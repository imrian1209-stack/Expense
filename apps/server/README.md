# Server (Node.js + Express)

Backend API server built with Node.js, Express, and TypeScript.

## Setup

1. Install dependencies from the root directory:
   ```bash
   pnpm install
   ```

2. Copy `.env.example` to `.env` and configure:
   ```bash
   cp .env.example .env
   ```

3. Start the development server:
   ```bash
   pnpm dev:server
   ```

## Development

- **Dev mode**: `pnpm dev` (with hot reload)
- **Build**: `pnpm build`
- **Start production**: `pnpm start`

## API Endpoints

- `GET /` - Server info
- `GET /api/health` - Health check endpoint

## Building

Run type checking and linting:
```bash
pnpm typecheck
pnpm lint
```

## Environment Variables

See `.env.example` for required configuration.
