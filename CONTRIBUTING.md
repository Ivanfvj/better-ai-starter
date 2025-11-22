# Contributing to Better AI Starter

First off, thank you for considering contributing to Better AI Starter! It's people like you that make Better AI Starter such a great tool.

## Code of Conduct

This project and everyone participating in it is governed by our [Code of Conduct](CODE_OF_CONDUCT.md). By participating, you are expected to uphold this code.

## How Can I Contribute?

### Reporting Bugs

Before creating bug reports, please check the existing issues list as you might find out that you don't need to create one. When you are creating a bug report, please include as many details as possible:

* **Use a clear and descriptive title** for the issue
* **Describe the exact steps to reproduce the problem**
* **Provide specific examples** to demonstrate the steps
* **Describe the behavior you observed** and what behavior you expected to see
* **Include screenshots or GIFs** if applicable
* **Include your environment details** (OS, Node version, pnpm version)

### Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. When creating an enhancement suggestion, please include:

* **Use a clear and descriptive title**
* **Provide a detailed description of the suggested enhancement**
* **Provide specific examples** to demonstrate how the enhancement would be used
* **Explain why this enhancement would be useful** to most users

### Pull Requests

1. **Fork the repository** and create your branch from `main`
2. **Install dependencies**: `pnpm install`
3. **Make your changes** following our coding standards
4. **Test your changes**: Run `pnpm lint` and `pnpm typecheck`
5. **Update documentation** if needed
6. **Write good commit messages** following conventional commits
7. **Push to your fork** and submit a pull request

#### Pull Request Process

1. Ensure your code follows the existing style and passes all checks
2. Update the README.md with details of changes if applicable
3. The PR will be merged once you have the sign-off of a maintainer

## Development Setup

### Prerequisites

- Node.js >= 18.0.0
- pnpm >= 10.15.0
- PostgreSQL >= 14

### Setting Up Your Development Environment

1. **Clone your fork**:
   ```bash
   git clone https://github.com/ivanfvj/better-ai-starter.git
   cd better-ai-starter
   ```

2. **Install dependencies**:
   ```bash
   pnpm install
   ```

3. **Set up environment variables**:
   ```bash
   cp apps/web/.env.example apps/web/.env.local
   # Edit .env.local with your database credentials
   ```

4. **Set up the database**:
   ```bash
   pnpm db:push
   ```

5. **Start development server**:
   ```bash
   pnpm dev
   ```

### Project Structure

```
better-ai-starter/
├── apps/
│   ├── web/              # Main Next.js application
│   └── docs/             # Documentation site
├── packages/
│   ├── api/              # tRPC API layer
│   └── db/               # Prisma database layer
└── tooling/              # Shared tooling configuration
```

## Coding Standards

### TypeScript

- Use TypeScript for all new files
- Enable strict mode
- Prefer interfaces over types where appropriate
- Use meaningful variable and function names

### Code Style

We use ESLint and Biome for code style:

```bash
# Check for linting errors
pnpm lint

# Check for type errors
pnpm typecheck

# Format code
pnpm format:fix

# Fix Biome issues
pnpm fix:biome
```

### Commit Messages

We follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:

```
type(scope): subject

body

footer
```

Types:
- `feat`: A new feature
- `fix`: A bug fix
- `docs`: Documentation only changes
- `style`: Changes that don't affect code meaning
- `refactor`: Code change that neither fixes a bug nor adds a feature
- `perf`: Performance improvements
- `test`: Adding missing tests
- `chore`: Changes to build process or auxiliary tools

Examples:
```
feat(auth): add Google OAuth support

fix(api): resolve tRPC context type error

docs(readme): update installation instructions
```

### Testing

- Write tests for new features
- Ensure all tests pass before submitting PR
- Aim for high test coverage

## Branch Naming

Use descriptive branch names:
- `feature/add-email-verification`
- `fix/auth-redirect-loop`
- `docs/update-contributing-guide`
- `refactor/simplify-trpc-setup`

## Documentation

- Update relevant documentation for any changes
- Add JSDoc comments for public APIs
- Update README.md if adding new features
- Keep docs/ up to date

## Community

- Be respectful and inclusive
- Help others in discussions and issues
- Share your experience and learnings
- Provide constructive feedback

## Questions?

Feel free to open an issue with your question or reach out to the maintainers.

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing to Better AI Starter! 🚀
