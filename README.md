# Better AI Starter

<div align="center">

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue.svg)](https://www.typescriptlang.org/)
[![Next.js](https://img.shields.io/badge/Next.js-16-black.svg)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB.svg)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38B2AC.svg)](https://tailwindcss.com/)
[![pnpm](https://img.shields.io/badge/pnpm-10.15-F69220.svg)](https://pnpm.io/)

**A production-ready AI starter template with modern best practices**

Built for AI-assisted development with Claude Code, Cursor, and other LLM tools

[Features](#-features) • [Quick Start](#-quick-start) • [Documentation](#-documentation) • [Contributing](#-contributing) • [License](#-license)

</div>

---

## 🌟 Features

### Core Technologies
- **Next.js 16** - Latest App Router with React 19
- **TypeScript** - End-to-end type safety
- **Tailwind CSS 4** - Modern utility-first CSS
- **tRPC** - Type-safe API routes
- **Prisma** - Next-generation ORM
- **PostgreSQL** - Reliable database
- **Better Auth** - Modern authentication
- **Vercel AI SDK** - AI/LLM integration
- **Turborepo** - High-performance monorepo

### Developer Experience
- **shadcn/ui** - Beautiful, accessible components
- **ESLint & Biome** - Code quality tools
- **TypeScript strict mode** - Maximum type safety
- **React Compiler** - Automatic optimization
- **Fumadocs** - Beautiful documentation site
- **Hot reload** - Instant feedback

### Production Ready
- Type-safe from database to UI
- Authentication with email & social providers
- Database migrations & schema management
- Environment variable validation
- Monorepo architecture for scalability
- Optimized for AI-assisted development

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** >= 18.0.0
- **pnpm** >= 10.15.0
- **PostgreSQL** >= 14

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/ivanfvj/better-ai-starter.git
   cd better-ai-starter
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Set up environment variables**
   ```bash
   cp apps/web/.env.example apps/web/.env.local
   ```

   Update the `.env.local` file with your configuration:
   ```env
   DATABASE_URL="postgresql://user:password@localhost:5432/dbname"
   BETTER_AUTH_SECRET="your-secret-key"
   BETTER_AUTH_URL="http://localhost:3001"
   # Add your API keys...
   ```

4. **Set up the database**
   ```bash
   pnpm db:push
   ```

5. **Start the development server**
   ```bash
   pnpm dev
   ```

6. **Open your browser**

   Navigate to [http://localhost:3001](http://localhost:3001)

---

## 📁 Project Structure

```
better-ai-starter/
├── apps/
│   ├── web/              # Main Next.js application
│   │   ├── app/          # App router pages
│   │   ├── components/   # React components
│   │   ├── lib/          # Utilities and configurations
│   │   └── ...
│   └── docs/             # Documentation site (Fumadocs)
├── packages/
│   ├── api/              # tRPC API layer
│   ├── db/               # Prisma database layer
│   └── ...
├── tooling/              # Shared configuration
│   ├── eslint/
│   ├── prettier/
│   └── typescript/
└── ...
```

---

## 📖 Documentation

### Available Scripts

**Development**
- `pnpm dev` - Start all apps in development mode
- `pnpm dev:web` - Start only the web app
- `pnpm build` - Build all applications
- `pnpm start` - Start production server

**Database**
- `pnpm db:push` - Push schema changes to database
- `pnpm db:studio` - Open Prisma Studio
- `pnpm db:generate` - Generate Prisma Client
- `pnpm db:migrate` - Run database migrations

**Code Quality**
- `pnpm lint` - Lint all packages
- `pnpm typecheck` - Check TypeScript types
- `pnpm format` - Format code with Prettier
- `pnpm fix:biome` - Fix issues with Biome

### Tech Stack Details

**Frontend**
- Next.js 16 with App Router
- React 19 with React Compiler
- Tailwind CSS 4
- shadcn/ui components
- Lucide icons

**Backend**
- tRPC for type-safe APIs
- Prisma ORM with PostgreSQL
- Better Auth for authentication
- Vercel AI SDK for LLM integration

**DevOps**
- Turborepo for monorepo management
- Docker support
- Environment variable validation
- TypeScript path aliases

---

## 🎨 Features in Detail

### Authentication

Better Auth provides:
- Email/password authentication
- Social providers (Google, GitHub)
- Password reset functionality
- Email verification
- Session management
- Rate limiting

### Database

Prisma setup includes:
- PostgreSQL adapter
- Type-safe queries
- Schema migrations
- Prisma Studio for database GUI
- Connection pooling

### AI Integration

Built-in AI SDK support for:
- Streaming responses
- Multiple AI providers
- Type-safe AI routes
- React hooks for AI chat

---

## 📚 Open Source & Community

This project embraces open source best practices:

- **[Code of Conduct](CODE_OF_CONDUCT.md)** - Community guidelines
- **[Contributing Guide](CONTRIBUTING.md)** - How to contribute
- **[Security Policy](SECURITY.md)** - Reporting vulnerabilities
- **[License](LICENSE)** - MIT License

### Support This Project

If you find this project helpful, consider sponsoring:
- 💜 [GitHub Sponsors](https://github.com/sponsors/ivanfvj)
- ☕ [Ko-fi](https://ko-fi.com/ivanfvj)

### Community

- **Report bugs**: [GitHub Issues](https://github.com/ivanfvj/better-ai-starter/issues)
- **Request features**: [GitHub Issues](https://github.com/ivanfvj/better-ai-starter/issues)
- **Discussions**: [GitHub Discussions](https://github.com/ivanfvj/better-ai-starter/discussions)

---

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

### Development Workflow

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Run tests and linting (`pnpm lint && pnpm typecheck`)
5. Commit your changes (`git commit -m 'Add amazing feature'`)
6. Push to your fork (`git push origin feature/amazing-feature`)
7. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

This project builds upon the work of many amazing open-source projects:

- [Next.js](https://nextjs.org/) by Vercel
- [tRPC](https://trpc.io/) by Alex Johansson
- [Prisma](https://www.prisma.io/) by Prisma
- [Better Auth](https://www.better-auth.com/) by BetterAuth team
- [shadcn/ui](https://ui.shadcn.com/) by shadcn
- [Tailwind CSS](https://tailwindcss.com/) by Tailwind Labs
- [Turborepo](https://turbo.build/) by Vercel

---

## 🔗 Links

- **Documentation**: Coming soon
- **GitHub**: [github.com/ivanfvj/better-ai-starter](https://github.com/ivanfvj/better-ai-starter)
- **Issues**: [Report a bug](https://github.com/ivanfvj/better-ai-starter/issues)
- **Discussions**: [Join the discussion](https://github.com/ivanfvj/better-ai-starter/discussions)

---

<div align="center">

**[⬆ back to top](#better-ai-starter)**

Made with ❤️ by [Ivan Velastegui](https://github.com/ivanfvj)

</div>
