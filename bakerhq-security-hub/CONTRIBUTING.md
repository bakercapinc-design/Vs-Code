# Contributing to BakerHQ Security Hub

Thank you for your interest in contributing to the BakerHQ Security Hub! This document provides guidelines and instructions for contributing.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [How Can I Contribute?](#how-can-i-contribute)
- [Getting Started](#getting-started)
- [Contribution Workflow](#contribution-workflow)
- [Style Guidelines](#style-guidelines)
- [Security Considerations](#security-considerations)

## Code of Conduct

This project adheres to a Code of Conduct that all contributors are expected to follow. Please read [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) before contributing.

## How Can I Contribute?

### Reporting Security Issues

Please follow our [Security Policy](SECURITY.md) for reporting security vulnerabilities. **Never** open public issues for security problems.

### Suggesting Enhancements

- Check if the enhancement has already been suggested in the issues
- Create a new issue using the "Feature Request" template
- Provide clear use cases and benefits
- Be open to discussion and feedback

### Improving Documentation

- Fix typos, clarify language, or add examples
- Ensure documentation is up-to-date with current practices
- Add missing documentation for new features
- Follow the documentation style guide

### Contributing Policies or Guidelines

- Ensure policies align with industry best practices
- Reference authoritative sources (OWASP, NIST, etc.)
- Make policies actionable and practical
- Consider different project types and contexts

## Getting Started

1. **Fork the Repository**
   ```bash
   # Fork via GitHub UI, then clone your fork
   git clone https://github.com/YOUR-USERNAME/bakerhq-security-hub.git
   cd bakerhq-security-hub
   ```

2. **Create a Branch**
   ```bash
   git checkout -b feature/your-feature-name
   # or
   git checkout -b docs/your-documentation-update
   ```

3. **Make Your Changes**
   - Follow the style guidelines below
   - Test your changes
   - Update documentation as needed

## Contribution Workflow

1. **Before You Start**
   - Search existing issues and PRs
   - Discuss major changes in an issue first
   - Ensure you understand the scope and impact

2. **Making Changes**
   - Keep changes focused and atomic
   - Write clear, descriptive commit messages
   - Follow existing code/documentation patterns
   - Add or update tests if applicable

3. **Commit Messages**
   ```
   type: Brief description (50 chars or less)
   
   More detailed explanation if needed. Wrap at 72 characters.
   Include motivation for the change and contrast with previous behavior.
   
   - Bullet points are okay
   - Use present tense: "Add feature" not "Added feature"
   - Reference issues: Fixes #123, Relates to #456
   ```

   Types: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`

4. **Submitting a Pull Request**
   - Push your branch to your fork
   - Create a pull request against the main repository
   - Fill out the PR template completely
   - Link related issues
   - Request review from maintainers

5. **Code Review Process**
   - Respond to feedback promptly
   - Make requested changes
   - Keep the PR updated with the main branch
   - Be patient and respectful

## Style Guidelines

### Documentation

- Use Markdown for all documentation
- Follow the [Markdown Style Guide](https://google.github.io/styleguide/docguide/style.html)
- Use clear, concise language
- Include examples where helpful
- Organize content with headers and lists

### File Organization

- Place policies in `policies/` directory
- Place general documentation in `docs/` directory
- Use descriptive filenames with hyphens: `secure-coding-practices.md`
- Include a README in each directory explaining its contents

### Security Policies

- Be specific and actionable
- Include examples and anti-patterns
- Reference industry standards
- Consider various project contexts
- Review for completeness and accuracy

## Security Considerations

When contributing to this repository:

- **Do not include sensitive information** (credentials, API keys, internal URLs)
- **Avoid overly specific security details** that could aid attackers
- **Focus on principles and practices** rather than specific vulnerabilities
- **Review all changes carefully** before submitting
- **Assume all content is public** and will be widely accessible

## Questions?

If you have questions about contributing:

1. Check existing documentation
2. Search closed issues and PRs
3. Open a new issue with the "Question" label
4. Reach out to maintainers

## Recognition

Contributors will be recognized in:
- The repository's contributor list
- Release notes (for significant contributions)
- The project README (for major contributions)

Thank you for contributing to BakerHQ Security Hub!
