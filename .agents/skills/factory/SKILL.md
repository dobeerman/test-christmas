---
name: factory
description: Use the installed AI Software Factory CLI for project tasks.
---

<!-- Factory skill template version: 3 -->

# Factory

Run `factory --help` to inspect available commands. Use `factory project` to
locate this repository's local state. Never modify Factory checkpoints or
queue files directly. Never accept, reject, or apply changes without the
developer's explicit instruction. The coding provider is configured separately
from this host integration.
Use `factory status` to inspect the queue and active run.

## Create a GitHub Issue in this chat

Handle Issue creation requests in this chat. Ask focused questions when
required details are missing. Do not invent requirements.

## Choose the Issue title

Preserve the exact Conventional Commit prefix if the developer supplied one.
Otherwise, propose fix: for existing behavior that should work, feat: for a new or expanded capability, or docs: for a documentation-only change.
If it is unclear whether a behavior should already exist and that affects choosing fix: or feat:, ask one focused clarification before drafting.

1. Write a temporary JSON file with a string `title` and a `fields` object.
   Include strings for `problem`, `expectedBehavior`, and `acceptanceCriteria`.
   Optional string fields are `constraints` and `context`.
2. Run `factory issue draft --file DRAFT.json` in the project checkout.
   Resolve validation errors and show the returned repository, full title
   and full body in chat. Ask the developer to approve publishing that preview.
3. Wait for an explicit approval in a later user message for the preview shown.
   Only then run `factory issue publish --file DRAFT.json --approve APPROVAL`,
   using the approval value from that preview. If the preview changes, show it
   and ask again. On decline or ambiguity, pause without publishing.
4. Report the created Issue URL and remove the temporary draft when finished.
   If publication fails, report the error and check whether an Issue was
   created before considering a retry.

Use this flow even if the initial request says to create the Issue. The
approval value binds the payload and does not replace the developer's consent.
Do not start interactive `factory issue create`, launch a nested agent, or
publish through another tool. Stop after Issue creation unless the developer
separately requests planning or execution.
