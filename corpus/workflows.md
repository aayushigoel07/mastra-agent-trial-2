# Workflows overview

## Definition
Workflows let you define complex sequences of tasks using clear, structured steps rather than relying on the reasoning of a single agent. They give you full control over how tasks are broken down, how data moves between them, and what gets executed when. Workflows run using the built-in execution engine by default, or can be deployed to workflow runners like Inngest for managed infrastructure.

## When to use workflows
Use workflows for tasks that are clearly defined upfront and involve multiple steps with a specific execution order. They give you fine-grained control over how data flows and transforms between steps, and which primitives are called at each stage.

## Core principles
Mastra workflows operate using these principles:

- Defining steps with createStep, specifying input/output schemas and business logic.
- Composing steps with createWorkflow to define the execution flow.
- Running workflows to execute the entire sequence, with built-in support for suspension, resumption, and streaming results.