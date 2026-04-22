# Agents Overview

## Definition
Agents use LLMs and tools to solve open-ended tasks. They reason about goals, decide which tools to use, retain conversation memory, and iterate until producing a final answer.

## Key Features
- Use tools dynamically
- Maintain conversation memory
- Iterate internally before responding
- Produce structured responses

## When to Use Agents
Use agents when tasks are open-ended and steps are not known in advance. Agents decide which tools to call and when to stop.

## When NOT to Use Agents
For predetermined, multi-step processes with fixed steps, use workflows instead.

## How to Use an Agent
- Retrieve using `mastra.getAgentById()`
- Use `.generate()` for full responses
- Use `.stream()` for real-time output

## Multi-Agent Systems
Multiple agents can collaborate on complex tasks by splitting responsibilities and coordinating results.