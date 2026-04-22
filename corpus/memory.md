# Memory Overview

## Definition
Memory enables your agent to remember user messages, agent replies, and tool results across interactions, giving it the context it needs to stay consistent, maintain conversation flow, and produce better answers over time.

Mastra agents can be configured to store message history. Additionally, you can enable:
- Observational Memory (Recommended): Uses background agents to maintain a dense observation log that replaces raw message history as it grows. This keeps the context window small while preserving long-term memory.
- Working memory: Stores persistent, structured user data such as names, preferences, and goals.
Semantic recall: Retrieves relevant past messages based on semantic meaning rather than exact keywords.
- If the combined memory exceeds the model's context limit, memory processors can filter, trim, or prioritize content so the most relevant information is preserved.

Memory results will be stored in one or more of your configured storage providers.

## When to use memory
Use memory when your agent needs to maintain multi-turn conversations that reference prior exchanges, recall user preferences or facts from earlier in a session, or build context over time within a conversation thread. Skip memory for single-turn requests where each interaction is independent.

## Memory in multi-agent systems
When a supervisor agent delegates to a subagent, Mastra isolates subagent memory automatically. No flag enables this as it happens on every delegation. Understanding how this scoping works lets you decide what stays private and what to share intentionally.

## How delegation scopes memory
Each delegation creates a fresh threadId and a deterministic resourceId for the subagent:

- Thread ID: Unique per delegation. The subagent starts with a clean message history every time it's called.
- Resource ID: Derived as {parentResourceId}-{agentName}. Because the resource ID is stable across delegations, resource-scoped memory persists between calls. A subagent remembers facts from previous delegations by the same user.
- Memory instance: If a subagent has no memory configured, it inherits the supervisor's Memory instance. If the subagent defines its own, that takes precedence.

The supervisor forwards its conversation context to the subagent so it has enough background to complete the task. Only the delegation prompt and the subagent's response are saved — the full parent conversation isn't stored. You can control which messages reach the subagent with the messageFilter callback.