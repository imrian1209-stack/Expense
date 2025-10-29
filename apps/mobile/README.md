# Mobile App (Expo)

React Native mobile application built with Expo and TypeScript.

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
   pnpm dev:mobile
   ```

## Development

- **Start Metro**: `pnpm dev`
- **iOS**: `pnpm ios`
- **Android**: `pnpm android`
- **Web**: `pnpm web`

## Building

Run type checking and linting:
```bash
pnpm typecheck
pnpm lint
```

## Environment Variables

See `.env.example` for required configuration.
