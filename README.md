# Full-Stack Monorepo

A modern full-stack application featuring a React Native (Expo) mobile client and Node.js/Express backend, with support for AI and OCR services.

## 🏗️ Architecture

This is a monorepo managed with **pnpm workspaces**, containing:

- **`apps/mobile`** - React Native mobile app built with Expo and TypeScript
- **`apps/server`** - Node.js/Express API server with TypeScript

### Technology Stack

#### Mobile (`apps/mobile`)
- **Framework**: React Native with Expo SDK
- **Routing**: Expo Router (file-based routing)
- **Language**: TypeScript
- **UI**: React Native components

#### Backend (`apps/server`)
- **Runtime**: Node.js v20+
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: PostgreSQL (configured via DATABASE_URL)

#### Shared Tooling
- **Package Manager**: pnpm (workspaces)
- **Linting**: ESLint 9 with TypeScript support
- **Formatting**: Prettier
- **Git Hooks**: Husky + lint-staged
- **Type Checking**: TypeScript 5.7+

## 🚀 Getting Started

### Prerequisites

- **Node.js**: v20.0.0 or higher
- **pnpm**: v9.0.0 or higher
- **Git**: Latest version

Install pnpm globally if not already installed:
```bash
npm install -g pnpm
```

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd <project-directory>
   ```

2. Install dependencies:
   ```bash
   pnpm install
   ```

3. Set up environment variables:
   ```bash
   # For mobile app
   cd apps/mobile
   cp .env.example .env
   # Edit .env with your configuration

   # For backend server
   cd ../server
   cp .env.example .env
   # Edit .env with your configuration
   ```

### Development

#### Run both apps concurrently

Mobile app:
```bash
pnpm dev:mobile
```

Backend server:
```bash
pnpm dev:server
```

#### Run commands across all workspaces

```bash
# Lint all packages
pnpm lint

# Type check all packages
pnpm typecheck

# Run tests (when implemented)
pnpm test

# Format all code
pnpm format
```

## 📁 Project Structure

```
.
├── apps/
│   ├── mobile/              # Expo React Native app
│   │   ├── app/             # Expo Router pages
│   │   ├── assets/          # Images, fonts, etc.
│   │   ├── .env.example     # Environment variables template
│   │   ├── app.json         # Expo configuration
│   │   ├── package.json
│   │   └── tsconfig.json
│   └── server/              # Express API server
│       ├── src/
│       │   └── index.ts     # Server entry point
│       ├── .env.example     # Environment variables template
│       ├── package.json
│       └── tsconfig.json
├── .github/
│   └── workflows/
│       └── ci.yml           # CI/CD pipeline
├── .husky/                  # Git hooks
├── eslint.config.mjs        # Shared ESLint config
├── .prettierrc              # Shared Prettier config
├── tsconfig.base.json       # Base TypeScript config
├── pnpm-workspace.yaml      # Workspace configuration
└── package.json             # Root package.json
```

## 🔧 Environment Variables

### Mobile App (`apps/mobile/.env`)

```env
API_BASE_URL=http://localhost:3000/api
OPENAI_API_KEY=your_openai_api_key_here
OCR_PROVIDER=google
OCR_API_KEY=your_ocr_api_key_here
OCR_PROJECT_ID=your_ocr_project_id_here
NODE_ENV=development
```

### Backend Server (`apps/server/.env`)

```env
PORT=3000
NODE_ENV=development
DATABASE_URL=postgresql://user:password@localhost:5432/dbname
OPENAI_API_KEY=your_openai_api_key_here
OCR_PROVIDER=google
OCR_API_KEY=your_ocr_api_key_here
OCR_PROJECT_ID=your_ocr_project_id_here
CORS_ORIGIN=http://localhost:8081
JWT_SECRET=your_jwt_secret_here
```

## 🧪 Code Quality

### Pre-commit Hooks

Husky and lint-staged are configured to run automatically before commits:
- Format code with Prettier
- Lint with ESLint
- Type check with TypeScript

### Manual Commands

```bash
# Check formatting
pnpm format:check

# Fix formatting
pnpm format

# Lint all packages
pnpm lint

# Type check
pnpm typecheck
```

## 🔌 AI and OCR Integration

This project is prepared for integration with AI and OCR services:

### Supported AI Services
- **OpenAI** - For GPT models and embeddings
- Configure via `OPENAI_API_KEY`

### Supported OCR Providers
- **Google Cloud Vision** - `OCR_PROVIDER=google`
- **AWS Textract** - `OCR_PROVIDER=aws`
- **Azure Computer Vision** - `OCR_PROVIDER=azure`

Configure the provider and credentials in your `.env` files.

## 📦 Building for Production

### Mobile App

```bash
cd apps/mobile
pnpm build  # Type check only
# For actual builds, use Expo EAS:
# eas build --platform ios
# eas build --platform android
```

### Backend Server

```bash
cd apps/server
pnpm build  # Compiles TypeScript to dist/
pnpm start  # Runs production server
```

## 🧩 Adding New Packages

To add a dependency to a specific workspace:

```bash
# Add to mobile app
pnpm --filter mobile add <package-name>

# Add to server
pnpm --filter server add <package-name>

# Add to root (shared dev dependencies)
pnpm add -D -w <package-name>
```

## 📝 Scripts Reference

| Command | Description |
|---------|-------------|
| `pnpm install` | Install all dependencies |
| `pnpm dev:mobile` | Start mobile development server |
| `pnpm dev:server` | Start backend development server |
| `pnpm build` | Build all packages |
| `pnpm lint` | Lint all packages |
| `pnpm format` | Format all code |
| `pnpm format:check` | Check code formatting |
| `pnpm test` | Run all tests |
| `pnpm typecheck` | Type check all packages |

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Ensure all tests pass and code is formatted
4. Submit a pull request

Pre-commit hooks will automatically check your code before committing.

## 📄 License

[Add your license here]

## 🔗 Links

- [Expo Documentation](https://docs.expo.dev/)
- [Express Documentation](https://expressjs.com/)
- [TypeScript Documentation](https://www.typescriptlang.org/)
- [pnpm Documentation](https://pnpm.io/)
