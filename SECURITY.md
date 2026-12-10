# Security Policy

## Reporting
Do not publish vulnerabilities with personal data or health records. Establish a private reporting contact before public release.

## Engineering requirements
- Never commit secrets, signing keys, or user data.
- Use OS-backed secure storage for cryptographic keys.
- Define encryption at rest and backup behavior before storing sensitive records in production.
- Validate and sanitize imported/exported data.
- Keep dependencies updated and review advisories.
- Minimize logs; never log raw camera frames, health notes, or identifiable health records.
- Provide user-visible data export and deletion.
