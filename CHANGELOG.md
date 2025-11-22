# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

### Changed

### Deprecated

### Removed

### Fixed

### Security

---

## [1.0.0] - 2025-11-22

### Added

**Core Stack:**
- Initial release of Better AI Starter
- Complete monorepo setup with Turborepo
- Next.js 16 with React 19 and TypeScript 5.9
- Tailwind CSS 4 with modern styling
- Better Auth integration for authentication (email, social providers)
- tRPC for end-to-end type-safe APIs
- Prisma ORM with PostgreSQL support
- Vercel AI SDK integration for LLM features
- Docker Compose setup for local development
- shadcn/ui components for beautiful UI
- React Compiler for automatic optimizations
- Fumadocs for documentation site

**Open Source Setup:**
- Comprehensive documentation (README, CONTRIBUTING, CODE_OF_CONDUCT, SECURITY)
- GitHub issue templates (bug report, feature request)
- GitHub pull request template
- CI/CD workflows with GitHub Actions (lint, typecheck, format)
- Security scanning (CodeQL, Dependency Review)
- Automated dependency updates with Dependabot
- Community health files (CODEOWNERS, FUNDING)
- MIT License
- GitHub Sponsors + Ko-fi funding options

---

## How to Update This Changelog

When making changes to the project:

1. Add your changes under the `[Unreleased]` section
2. Use the appropriate subsection:
   - **Added** for new features
   - **Changed** for changes in existing functionality
   - **Deprecated** for soon-to-be removed features
   - **Removed** for now removed features
   - **Fixed** for any bug fixes
   - **Security** for vulnerability fixes

3. When releasing a new version, move the `[Unreleased]` changes to a new version section:
   ```markdown
   ## [1.0.0] - 2025-01-15

   ### Added
   - Feature description
   ```

4. Follow [Semantic Versioning](https://semver.org/):
   - MAJOR version for incompatible API changes
   - MINOR version for backwards-compatible functionality
   - PATCH version for backwards-compatible bug fixes
