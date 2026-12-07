## Linting

The `lint` script runs ESLint, then Oxlint with the strict rule set in
`tools/oxlint/strict.ts`, which `oxlint.config.ts` loads. Run it after
changing code and fix each finding in the code: do not disable a rule, add an
ignore, or add a cast to make it pass. The set is stricter than a usual React
setup: no `as` casts, `any` or `console`; named imports, not `import * as`;
return types on exports; braces on every `if`; explicit conditions
(`value !== null`, not `value`). Some rules read types, so fix type errors
first. `oxlint.config.ts` turns off the rules the starter files and
`src/components/ui/` break as shipped: add nothing to those lists. The rules
belong to this project, so change one only when the user asks for a different
standard. Only Oxlint loads `tools/oxlint/`, `@cloudflare/oxlint-config`,
`@oxlint/plugins` and `oxlint-tsgolint`, so keep them even when a tool reports
them unused.

## Invitation architecture
- Keep all brand assets, catalog data and public contact settings in `src/config/bouchra.ts` so missing information stays centralized.
- The invitation is an explicitly requested single scrolling page; its navigation uses section anchors rather than separate content pages.
- Submit RSVP only through the server function; script URL and shared key are server-only secrets, and only an acknowledged Google Apps Script success confirms attendance.
- Store only the successful RSVP flag on the device, never the attendee’s personal information, to honor confirmation-button persistence without duplicating Google Forms data.
