# @holmok/create-bhrr

Scaffolds a new [bhrr](https://github.com/holmok/bhrr) project — Bun + Hono + React Router 7 SSR template.

## Usage

```bash
bun create @holmok/bhrr my-app
# or
npm create @holmok/bhrr@latest my-app
# or
npx @holmok/create-bhrr my-app
```

Each form creates `./my-app/` from the latest `holmok/bhrr` GitHub template, runs `bun install`, and inits a fresh git repo.

> `npm create @holmok/bhrr` and `bun create @holmok/bhrr` resolve to the `@holmok/create-bhrr` package, per the npm initializer convention. The unscoped `bun create bhrr` / `npm create bhrr` will 404 — the `@holmok/` scope is required.

```bash
cd my-app
bun run dev
```

## How it works

This package is a thin wrapper. The CLI delegates to:

```bash
bun create holmok/bhrr <target-dir>
```

That keeps the template source-of-truth in [holmok/bhrr](https://github.com/holmok/bhrr) and avoids shipping a duplicate copy in the npm tarball.

**Requirement:** [Bun](https://bun.com) `>=1.3.0` must be installed and on `PATH`.

## Publishing

```bash
npm version patch    # or minor/major
npm publish
```

`publishConfig.access` is set to `public` in `package.json`, so the `--access public` flag isn't needed (it would otherwise be required for a scoped package's first publish).

The package only ships `bin/` and `package.json` (see the `files` field). No build step.

## License

MIT
