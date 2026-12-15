# Agent Guidelines

Force is Artsy's public-facing web application.

Our best practices are documented in detail in @docs/best_practices.md

Shared Artsy frontend conventions live in @.claude/rules/artsy-frontend-conventions.md (synced from [artsy/agent-tooling](https://github.com/artsy/agent-tooling)). This file wins where the two conflict.

## Tech Stack

- **React** - Component framework
- **TypeScript** - Strict type checking (no migration flags)
- **Relay** - GraphQL client for Metaphysics API
- **Palette** - Artsy's design system ([docs](https://palette.artsy.net/))
- **Found** - Routing framework (SSR-enabled)
- **Jest + @testing-library/react** - Testing

## Common commands

Use the following commands to verify the quality of uncommitted code:

- **Type-checking**
  - `yarn type-check`
- **Relay compiler**
  - `yarn relay`
- **Linting** (on changed files)
  - `yarn lint $(git ls-files --modified --others --exclude-standard)`
- **Running tests** (on changed files)
  - `yarn jest $(git ls-files --modified --others --exclude-standard)`

## Git worktrees

In a git worktree, run `scripts/start.sh` instead of `yarn start` (Yarn can't run before `node_modules` exists). It runs `scripts/worktree-setup.sh`, which links `.env`, `.env.shared` and `node_modules` from the main checkout (or runs `yarn install` if `yarn.lock` differs or main's install is stale), and then `scripts/dev-ports.sh` picks a free `PORT` (saved in `tmp/dev-port-offset`, printed on start) with its own `SESSION_COOKIE_KEY`. The main checkout keeps 4000. Playwright follows the worktree's port, so run `scripts/start.sh` once before `yarn playwright test`. Social login callbacks may not work off port 4000 (untested).

## Code Style

- Write tests for any new functionality; ensure tests pass
- Write correctly typed code; avoid adding `@ts-expect-error`
- Prefer named exports; avoid default exports
- Prefer explicit returns; avoid implicit returns
- When you read two or more fields from the same object, destructure them in one line instead of writing one `const` per field. If the object can be null or undefined, add `?? {}`, and rename fields inside the pattern when needed:

  ```tsx
  // avoid
  const name = artwork.partner?.name
  const href = artwork.partner?.href
  const saleName = artwork.sale?.name
  const saleHref = artwork.sale?.href

  // good
  const { name, href } = artwork.partner ?? {}
  const { name: saleName, href: saleHref } = artwork.sale ?? {}
  ```

- Force follows conventional typographical style and prefers curly typographic single quotes(`‘` and `’`) and double quotes (`“` and `”`) in user-facing texts. Consider this when generating or updating code, including tests

## Commit Style

**CRITICAL: Before every commit, you MUST verify code quality:**

Ensure the following commands produce no warnings or errors for pending files:

```sh
yarn type-check
yarn jest $(git ls-files --modified --others --exclude-standard)
yarn lint $(git ls-files --modified --others --exclude-standard)
```

**Only after all checks pass** should you create the commit:

- Use Conventional Commits style when writing commit messages
- Add yourself as co-author

**Never commit code that fails type-checking or linting, or has failing tests.**

## Common Patterns

- **UI**: Use Artsy's design system `@artsy/palette` for UI components
- **Data**: Use Relay hooks for data fetching
- **Analytics**: Use react-tracking with Artsy's event schema `@artsy/cohesion`
- **Tests**
  - Use Jest, but avoid snapshot tests
  - Use React Testing Library to test user-facing behavior rather than implementation details
  - Use Playwright for high-level smoke tests in `playwright/e2e`

## File Organization

- Apps go in `src/Apps/`
- Shared components in top-level `/Components`
- Avoid index files (breaks VSCode auto-import)
- Routes mounted in [src/routes.tsx](src/routes.tsx)

```
src/
├── Apps/                    # Sub-applications
│   └── MyApp/
│       ├── routes.tsx       # Route definitions
│       ├── Components/      # Shared within app
│       └── Routes/          # Route-specific code
│           └── Home/
│               ├── HomeApp.tsx
│               ├── Components/
│               └── Utils/
├── Components/              # Shared across apps
└── System/                  # Framework code
```

## Skills

If you have a matching skill for a user request, be sure to use it.

The documentation below may augment your knowledge, but the skill should be your first resort.

## Further documentation

- [Best Practices (Full)](docs/best_practices.md)
- [Adding New Apps](docs/adding_new_app.md)
- [Architecture](docs/architecture.md)
- [Caching](docs/architecture-caching.md)
- And more in @docs
