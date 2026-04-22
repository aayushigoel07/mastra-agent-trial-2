# Editor overview

## Definition
The editor is a CMS-style system that separates agent configuration from code. Subject-matter experts, prompt engineers, and product teams can iterate on agents directly while developers keep the codebase stable.

The editor manages two types of resources alongside agents:

- Prompts: Reusable, versioned instruction templates with template variables and display conditions.
- Tools: Add tools from integration providers, MCP servers, and override tool descriptions at runtime.

## When to use the editor
Use the editor when you want to:

- Let non-developers iterate: Give subject-matter experts and prompt engineers a way to tune agent behavior without touching code or waiting for deploys.
- Version everything: Every save creates a snapshot so you can compare changes, roll back instantly, and audit what changed and when.
- Run experiments: Route different users or requests to different agent versions for A/B testing, canary rollouts, or prompt experimentation.
- Target specific versions: Pin a version per request, per user, or per environment so production stays stable while new versions are tested.
- Manage tools at runtime: Add integration tools from Composio or Arcade, or connect MCP servers, without updating code.
- Override code agents: Change the instructions, tools, or variables of a code-defined agent while keeping the original code as the baseline.

## Automated experimentation
Because stored agents are just data, you can build automation loops that tune agents without human involvement. A common pattern is to pair the editor API with datasets and experiments:

- Run a dataset through the current version of an agent and score the results.
- Have another agent read the failing cases and propose changes to the instructions or tools.
- Apply those changes with editor.agent.update() to create a new draft.
- Re-run the experiment against the draft and compare scores to the baseline.
- Promote the draft to the published version when the scores improve.

This turns agent tuning into a closed feedback loop. One agent owns the production configuration, another agent iterates on it, and every change is versioned so you can roll back if a round of automated edits makes things worse. Combine this with version targeting to keep production traffic on the published version while the draft is being tested.