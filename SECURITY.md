# Security

## Supported versions

ARES is pre-release. Only the latest published version receives fixes.

## Reporting

Please report vulnerabilities privately through GitHub's
[Security Advisories](https://github.com/instictop-cmd/areskills/security/advisories/new),
or contact the maintainer at [@instictop-cmd](https://github.com/instictop-cmd) if
the repository is not public yet. Do not open a public issue. Include what is affected, how to reproduce it, and
the impact you believe it has. You should get an acknowledgement within a few
days.

## Scope notes

- The CLI runs locally and does not phone home or upload project content.
- `ares check` reads files you point it at and prints findings; it never edits
  them.
- Specimens are static pages with no external requests or third-party scripts.
- Skills are instructions for an agent. Review any generated code before shipping
  it, especially code that handles credentials or untrusted input.
