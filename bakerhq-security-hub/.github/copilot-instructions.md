# Copilot Instructions for BakerHQ Security Hub

This repository is focused on security monitoring, vulnerability management, and security operations. Follow these guidelines when contributing to or working with this codebase.

## General Coding Standards

- Write clean, readable, and maintainable code
- Use meaningful variable and function names that clearly describe their purpose
- Follow the DRY (Don't Repeat Yourself) principle
- Keep functions small and focused on a single responsibility
- Add comments only when necessary to explain complex logic or business rules
- Prefer self-documenting code over excessive comments

## Security Best Practices

### Sensitive Data Handling

- **NEVER** commit secrets, API keys, passwords, or credentials to the repository
- Use environment variables for all sensitive configuration
- Use secret management systems (e.g., AWS Secrets Manager, Azure Key Vault, HashiCorp Vault) for storing secrets
- Rotate credentials regularly and implement proper access controls
- Sanitize logs to ensure sensitive data is not logged
- Use secure random number generators for security-critical operations

### Authentication and Authorization

- Implement principle of least privilege for all access controls
- Use strong authentication mechanisms (e.g., OAuth 2.0, OpenID Connect)
- Implement proper session management with secure tokens
- Validate all user inputs and implement proper authorization checks
- Use multi-factor authentication (MFA) where applicable
- Log all authentication and authorization events for audit purposes

### Input Validation and Output Encoding

- Validate and sanitize all user inputs
- Use parameterized queries to prevent SQL injection
- Implement proper output encoding to prevent XSS attacks
- Validate file uploads (type, size, content)
- Use allowlists rather than denylists for input validation
- Implement rate limiting to prevent abuse

### Cryptography

- Use industry-standard cryptographic libraries (do not implement custom crypto)
- Use strong encryption algorithms (AES-256, RSA-2048 or higher)
- Implement proper key management practices
- Use secure hashing algorithms (SHA-256 or better, never MD5 or SHA-1)
- Use cryptographically secure random number generators
- Implement proper certificate validation for TLS/SSL

### Dependency Management

- Keep all dependencies up to date
- Review security advisories for dependencies regularly
- Use dependency scanning tools to identify vulnerabilities
- Pin dependency versions to ensure reproducible builds
- Review third-party code before including it in the project
- Remove unused dependencies

## Code Review Guidelines

- All code changes must go through pull request review
- At least one security-focused review is required for sensitive changes
- Check for common security vulnerabilities (OWASP Top 10)
- Verify that error messages do not leak sensitive information
- Ensure proper logging is implemented for security events
- Validate that tests cover security-critical paths

## Error Handling and Logging

- Implement proper error handling without exposing sensitive details
- Log security-relevant events (authentication, authorization, data access)
- Use structured logging for easier parsing and analysis
- Include correlation IDs for tracing requests across services
- Do not log sensitive data (passwords, tokens, PII)
- Implement log aggregation and monitoring
- Set up alerts for critical security events

## Testing Requirements

- Write unit tests for all business logic
- Include security test cases (e.g., testing access controls)
- Test error handling and edge cases
- Implement integration tests for critical flows
- Use security testing tools (SAST, DAST) in CI/CD pipeline
- Test input validation and sanitization thoroughly
- Verify that security controls cannot be bypassed

## API Design

- Use RESTful principles for API design
- Implement proper versioning strategy
- Use HTTPS/TLS for all API communications
- Implement rate limiting and throttling
- Use proper HTTP status codes
- Document APIs using OpenAPI/Swagger
- Implement proper CORS policies
- Validate Content-Type headers

## Monitoring and Observability

- Implement comprehensive monitoring and alerting
- Use distributed tracing for complex workflows
- Monitor for suspicious activities and security anomalies
- Set up dashboards for key security metrics
- Implement health checks for all services
- Monitor resource usage and performance
- Set up automated alerts for critical issues

## Incident Response

- Document security incidents and response procedures
- Implement automated alerting for security events
- Maintain audit logs for forensic analysis
- Have rollback procedures ready for emergencies
- Document root cause analysis for incidents
- Implement lessons learned process

## Compliance and Privacy

- Follow relevant security standards (e.g., OWASP, NIST)
- Implement data privacy controls (GDPR, CCPA compliance)
- Document data retention and deletion policies
- Implement audit trails for compliance requirements
- Review and update security policies regularly
- Conduct regular security assessments

## Documentation

- Keep security documentation up to date
- Document security architecture and design decisions
- Maintain runbooks for security operations
- Document incident response procedures
- Keep API documentation current
- Document configuration and deployment procedures

## Pull Request Best Practices

- Keep pull requests small and focused
- Include clear descriptions of changes and rationale
- Reference related issues or tickets
- Ensure all tests pass before requesting review
- Update documentation as needed
- Address all review comments before merging
- Squash commits if appropriate to maintain clean history
