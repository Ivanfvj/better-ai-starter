# Security Policy

## Supported Versions

We release patches for security vulnerabilities for the following versions:

| Version | Supported          |
| ------- | ------------------ |
| 1.x.x   | :white_check_mark: |
| < 1.0   | :x:                |

## Reporting a Vulnerability

We take the security of Better AI Starter seriously. If you believe you have found a security vulnerability, please report it to us as described below.

### Please Do Not

- **Do not** open a public GitHub issue for security vulnerabilities
- **Do not** publicly disclose the vulnerability until it has been addressed

### Please Do

1. **Email us** at [ivan.orgv+github@gmail.com] with:
   - A description of the vulnerability
   - Steps to reproduce the issue
   - Potential impact of the vulnerability
   - Any suggested fixes (if available)

2. **Allow time** for us to respond (we aim to respond within 48 hours)

3. **Work with us** to ensure the vulnerability is addressed

## What to Expect

1. **Acknowledgment**: We'll acknowledge receipt of your vulnerability report within 48 hours

2. **Updates**: We'll keep you informed about our progress in addressing the vulnerability

3. **Fix Timeline**: We aim to release fixes for confirmed vulnerabilities within:
   - **Critical**: 1-7 days
   - **High**: 7-14 days
   - **Medium**: 14-30 days
   - **Low**: 30-90 days

4. **Credit**: We'll credit you in the release notes (unless you prefer to remain anonymous)

## Security Best Practices for Users

### Environment Variables

- **Never commit** `.env` files to version control
- **Use strong secrets** for `BETTER_AUTH_SECRET`
- **Rotate secrets** regularly
- **Use different secrets** for development and production

### Database

- **Use strong passwords** for database access
- **Enable SSL** for database connections in production
- **Regularly backup** your database
- **Keep PostgreSQL updated** to the latest stable version

### Dependencies

- **Regularly update** dependencies with `pnpm update`
- **Review** Dependabot alerts
- **Audit** dependencies with `pnpm audit`

### Authentication

- **Enable** email verification for production
- **Configure** rate limiting appropriately
- **Use** strong session secrets
- **Implement** 2FA for admin accounts (if applicable)

### API Keys

- **Restrict** API key permissions to minimum required
- **Rotate** API keys periodically
- **Monitor** API key usage
- **Revoke** unused or compromised keys immediately

### Deployment

- **Use HTTPS** in production
- **Set** appropriate CORS origins
- **Enable** security headers
- **Monitor** for unusual activity
- **Keep** Next.js and other frameworks updated

## Known Security Considerations

### Prisma

- This project uses Prisma with PostgreSQL adapter
- Ensure your `DATABASE_URL` connection string is secure
- Use connection pooling for production workloads

### Better Auth

- Follow Better Auth security recommendations
- Configure `trustedOrigins` appropriately
- Set up proper email sending for verification

### tRPC

- Protected procedures use session-based authentication
- Ensure context creation is secure
- Validate all inputs on the server side

## Security Updates

We will announce security updates through:

- GitHub Security Advisories
- Release notes
- Email (for critical issues)

## Bug Bounty

We currently do not offer a bug bounty program, but we deeply appreciate security researchers who responsibly disclose vulnerabilities.

## Compliance

This project aims to follow security best practices including:

- OWASP Top 10 guidelines
- Secure coding standards
- Regular dependency updates
- Security-first development approach

## Contact

For security-related questions or concerns:
- **Email**: [ivan.orgv+github@gmail.com]
- **GitHub**: [@ivanfvj](https://github.com/ivanfvj)

---

Thank you for helping keep Better AI Starter and our users safe!
