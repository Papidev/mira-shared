# Mira shared work

This repository is public: never add secrets.

- Start new work with the toolkit's [new-task-branch](https://github.com/Papidev/toolkit/blob/main/skills/new-task-branch/SKILL.md) skill.
- Prepare pull requests with the toolkit's [pr-generation](https://github.com/Papidev/toolkit/blob/main/skills/pr-generation/SKILL.md) skill, including its body format; link issues as `Part of Papidev/mira-explorer#<issue>`.
- Keep only code shared between Mira Admin and Mira Explorer here; generic tools belong in [Papidev/toolkit](https://github.com/Papidev/toolkit).
- Track work in the [Mira Project](https://github.com/users/Papidev/projects/2); cross-repository issues live in `Papidev/mira-explorer`.
- Authenticate GitHub operations as `Papidev`; verify the identity before creating or changing PRs.
- Changing a schema in `src/` changes the content API contract: update Explorer before or together with the Admin.
