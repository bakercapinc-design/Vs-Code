# Security Policy

## Supported Versions

We take security seriously at BakerHQ. This section outlines which versions of our projects are currently supported with security updates.

| Version | Supported          |
| ------- | ------------------ |
| Latest  | :white_check_mark: |
| < Latest| :x:                |

## Reporting a Vulnerability

We appreciate your efforts to responsibly disclose security vulnerabilities. Please follow these guidelines:

### How to Report

1. **Do NOT** open a public GitHub issue for security vulnerabilities
2. Email security findings to: **security@bakercapinc.com** (or create a private security advisory on GitHub)
3. Include the following information:
   - Type of vulnerability
   - Full path to the source file(s) related to the vulnerability
   - Location of the affected source code (tag/branch/commit or direct URL)
   - Step-by-step instructions to reproduce the issue
   - Proof-of-concept or exploit code (if possible)
   - Impact of the vulnerability
   - Suggested remediation (if any)

### What to Expect

- **Acknowledgment**: We will acknowledge receipt of your vulnerability report within 48 hours
- **Initial Assessment**: We will provide an initial assessment within 5 business days
- **Updates**: You will receive updates on our progress at least every 7 days
- **Resolution**: We aim to resolve critical vulnerabilities within 30 days
- **Disclosure**: We follow coordinated disclosure practices and will work with you on disclosure timing

### Security Update Process

1. **Validation**: We validate and reproduce the reported vulnerability
2. **Severity Assessment**: We assess the severity using CVSS scoring
3. **Fix Development**: Our team develops and tests a fix
4. **Release**: We release the security patch
5. **Disclosure**: We publicly disclose the vulnerability after the fix is released

## Security Best Practices

When using BakerHQ projects, we recommend:

- Always use the latest stable version
- Enable automated security updates where possible
- Regularly review and update dependencies
- Follow secure coding practices outlined in our documentation
- Enable GitHub security features (Dependabot, Secret Scanning, Code Scanning)

## Scope

This security policy applies to:

- All repositories under the bakercapinc-design organization
- All production deployments of BakerHQ applications
- All officially supported integrations and APIs

### Out of Scope

- Vulnerabilities in third-party dependencies (please report to the respective project)
- Theoretical vulnerabilities without proof of exploitability
- Social engineering attacks
- Denial of service attacks requiring unusual or excessive resource consumption

## Recognition

We believe in recognizing the contributions of security researchers. With your permission, we will:

- Acknowledge your contribution in our release notes
- List your name in our security acknowledgments (unless you prefer to remain anonymous)

## Contact

For any questions about this security policy, please contact:
- Email: security@bakercapinc.com
- GitHub: Use the private security advisory feature

Thank you for helping keep BakerHQ and our users safe!
