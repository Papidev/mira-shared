# mira-shared

Code shared by [mira-admin](https://github.com/Papidev/mira-admin) and [mira-explorer](https://github.com/Papidev/mira-explorer). This repository is public: never put secrets here.

Generic CI actions and agent skills used by every Papidev repository live in [Papidev/toolkit](https://github.com/Papidev/toolkit).

## Content API schemas

The `@mira/shared` package exports the zod schemas of the Mira Explorer content API (published content, Admin reads, write and baseline contracts) and the Story and Person content they embed. Explorer validates requests with them; the Admin builds and checks requests and responses with the same ones.

It ships TypeScript sources with `zod` as a peer dependency. Pin a commit:

```sh
pnpm add github:Papidev/mira-shared#<commit>
```

Internal imports use `.ts` extensions, so consumers enable `allowImportingTsExtensions` (with `noEmit`), and Next.js apps add `@mira/shared` to `transpilePackages`. Changing a schema changes the API contract: update Explorer before or together with the Admin.
